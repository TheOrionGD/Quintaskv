import express from "express";
import { protect } from "../middleware/auth.js";
import Alert from "../models/Alert.js";
import WeatherSnapshot from "../models/WeatherSnapshot.js";
import { logger } from "../utils/logger.js";


const router = express.Router();

const getApiKey = () => process.env.WEATHER_API_KEY || process.env.VITE_WEATHER_API_KEY;

// Helper to calculate triggered alerts for a user
async function checkTriggeredAlerts(userId, cityName, weatherData, aqiData) {
  const alerts = await Alert.find({ userId, cityName, isActive: true });
  const triggered = [];
  
  const currentTemp = weatherData.main.temp;
  const currentHumidity = weatherData.main.humidity;
  const currentWind = weatherData.wind.speed * 3.6; // Convert m/s to km/h if needed, or keep same units
  const currentAqi = aqiData ? aqiData.list[0].main.aqi : null;

  for (const alert of alerts) {
    let currentValue;
    if (alert.metric === "temp") currentValue = currentTemp;
    else if (alert.metric === "humidity") currentValue = currentHumidity;
    else if (alert.metric === "wind_speed") currentValue = currentWind;
    else if (alert.metric === "aqi") currentValue = currentAqi;

    if (currentValue !== undefined && currentValue !== null) {
      const isTriggered = alert.condition === "greater_than" 
        ? currentValue > alert.value 
        : currentValue < alert.value;
      
      if (isTriggered) {
        triggered.push({
          alertId: alert._id,
          metric: alert.metric,
          value: alert.value,
          currentValue,
          condition: alert.condition,
          message: `Alert: ${alert.metric} is ${currentValue} which is ${alert.condition === "greater_than" ? "above" : "below"} threshold of ${alert.value}`
        });
      }
    }
  }
  return triggered;
}

// @desc    Geocode query to coordinates using OpenStreetMap Nominatim
// @route   GET /api/weather/search
router.get("/search", protect, async (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ success: false, error: "Query parameter is required" });
  }

  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1&addressdetails=1`;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "WeatherScope-Web/1.0.0 (contact@weatherscope.org)"
      }
    });
    if (!response.ok) {
      throw new Error("Geocoding via Nominatim failed");
    }
    const data = await response.json();
    if (!data || data.length === 0) {
      return res.json({ success: true, data: [] });
    }

    const first = data[0];
    const lat = parseFloat(first.lat);
    const lon = parseFloat(first.lon);

    const address = first.address || {};
    // Extract a concise city name or default to first segment of display_name
    const name = address.city || address.town || address.village || address.municipality || address.county || first.display_name.split(",")[0] || query;
    const country = (address.country_code || "").toUpperCase();
    const state = address.state || "";

    const mappedData = [{
      name,
      country,
      state,
      lat,
      lon
    }];

    res.json({ success: true, data: mappedData });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Get current weather & air quality by coordinates
// @route   GET /api/weather/current
router.get("/current", protect, async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) {
    return res.status(400).json({ success: false, error: "Latitude and Longitude are required" });
  }

  const apiKey = getApiKey();
  const units = req.user.settings?.units || "metric";

  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`;
  const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

  try {
    // Current weather fetch
    const wResponse = await fetch(weatherUrl);
    if (!wResponse.ok) {
      throw new Error(`Weather fetch failed: ${wResponse.statusText}`);
    }
    const weatherData = await wResponse.json();

    // Air quality fetch (optional fail-safe)
    let aqiData = null;
    try {
      const aResponse = await fetch(aqiUrl);
      if (aResponse.ok) {
        aqiData = await aResponse.json();
      }
    } catch (e) {
      logger.error("weather", "AQI fetch failed", e);
    }

    // Check user's alerts triggers
    const activeAlertsTriggered = await checkTriggeredAlerts(
      req.user._id,
      weatherData.name,
      weatherData,
      aqiData
    );

    res.json({
      success: true,
      data: {
        weather: weatherData,
        aqi: aqiData,
        triggeredAlerts: activeAlertsTriggered
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Get forecast by coordinates
// @route   GET /api/weather/forecast
router.get("/forecast", protect, async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) {
    return res.status(400).json({ success: false, error: "Latitude and Longitude are required" });
  }

  const apiKey = getApiKey();
  const units = req.user.settings?.units || "metric";
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Forecast fetch failed: ${response.statusText}`);
    }
    const data = await response.json();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Get stored data snapshots
// @route   GET /api/weather/snapshots
router.get("/snapshots", protect, async (req, res) => {
  try {
    const snapshots = await WeatherSnapshot.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: snapshots });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Create a new data snapshot
// @route   POST /api/weather/snapshots
router.post("/snapshots", protect, async (req, res) => {
  const { cityName, lat, lon, weatherData } = req.body;
  
  if (!cityName || lat === undefined || lon === undefined || !weatherData) {
    return res.status(400).json({ success: false, error: "Please provide cityName, lat, lon and weatherData" });
  }

  try {
    const snap = await WeatherSnapshot.create({
      userId: req.user._id,
      cityName,
      lat,
      lon,
      weatherData,
    });
    res.status(201).json({ success: true, data: snap });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

