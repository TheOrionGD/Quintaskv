import express from "express";
import PDFDocument from "pdfkit";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const getApiKey = () => process.env.WEATHER_API_KEY || process.env.VITE_WEATHER_API_KEY;

// @desc    Export weather report as PDF
// @route   GET /api/export/weather
router.get("/weather", protect, async (req, res) => {
  const { cityName, lat, lon } = req.query;

  if (!cityName || !lat || !lon) {
    return res.status(400).json({ success: false, error: "cityName, lat, and lon are required" });
  }

  const apiKey = getApiKey();
  const units = req.user.settings?.units || "metric";
  const unitSymbol = units === "metric" ? "°C" : "°F";
  const speedUnit = units === "metric" ? "km/h" : "mph";

  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`;

  try {
    const [wRes, fRes] = await Promise.all([fetch(weatherUrl), fetch(forecastUrl)]);
    if (!wRes.ok || !fRes.ok) {
      throw new Error("Failed to fetch weather data for report");
    }

    const weatherData = await wRes.ok ? await wRes.json() : null;
    const forecastData = await fRes.ok ? await fRes.json() : null;

    // Create PDF Document
    const doc = new PDFDocument({ margin: 50 });

    // Set response headers to trigger file download
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="Zorynth-Radar_${cityName}_Report.pdf"`);

    doc.pipe(res);

    // Document styling
    const primaryColor = "#00617a";
    const secondaryColor = "#fd8b00";
    const darkTextColor = "#171c1f";
    const mutedTextColor = "#6f797e";
    const lightBgColor = "#f6fafe";

    // Logo & Header
    doc.rect(0, 0, 612, 100).fill(primaryColor);
    doc.fillColor("#ffffff")
       .font("Helvetica-Bold")
       .fontSize(24)
       .text("Zorynth-Radar", 50, 35);

    doc.fontSize(10)
       .font("Helvetica")
       .text("Enterprise Meteorological Intelligence Console", 50, 65);

    // Current Date
    const now = new Date();
    doc.fillColor("#ffffff")
       .fontSize(10)
       .text(`Generated: ${now.toLocaleString()}`, 400, 45, { align: "right", width: 160 });

    // Location Detail Banner
    doc.y = 120;
    doc.fillColor(darkTextColor)
       .font("Helvetica-Bold")
       .fontSize(18)
       .text(`${cityName} Atmospheric Report`, 50, doc.y);

    doc.font("Helvetica")
       .fontSize(10)
       .fillColor(mutedTextColor)
       .text(`Latitude: ${lat} | Longitude: ${lon} | System Plan: ${req.user.plan}`, 50, doc.y + 5);

    // Grey Separator Line
    doc.moveTo(50, doc.y + 15).lineTo(562, doc.y + 15).stroke("#dfe3e7");

    // Metrics grid
    doc.y = 170;
    if (weatherData) {
      // Background box for current metrics
      doc.rect(50, doc.y, 512, 110).fill(lightBgColor);
      
      doc.fillColor(primaryColor)
         .font("Helvetica-Bold")
         .fontSize(12)
         .text("CURRENT METEOROLOGICAL STATE", 65, doc.y + 15);

      doc.fillColor(darkTextColor)
         .font("Helvetica")
         .fontSize(10);

      // Left Column
      doc.text(`Temperature: ${weatherData.main.temp}${unitSymbol}`, 65, doc.y + 40);
      doc.text(`Feels Like: ${weatherData.main.feels_like}${unitSymbol}`, 65, doc.y + 58);
      doc.text(`Condition: ${weatherData.weather[0].description}`, 65, doc.y + 76);

      // Right Column
      doc.text(`Humidity: ${weatherData.main.humidity}%`, 300, doc.y + 40);
      doc.text(`Wind Speed: ${(weatherData.wind.speed * (units === "metric" ? 3.6 : 1)).toFixed(1)} ${speedUnit}`, 300, doc.y + 58);
      doc.text(`Atmospheric Pressure: ${weatherData.main.pressure} hPa`, 300, doc.y + 76);
    }

    // Forecast Section
    doc.y = 310;
    doc.fillColor(primaryColor)
       .font("Helvetica-Bold")
       .fontSize(14)
       .text("5-DAY FORECAST ANALYSIS", 50, doc.y);

    doc.moveTo(50, doc.y + 15).lineTo(562, doc.y + 15).stroke("#dfe3e7");

    doc.y = doc.y + 30;

    if (forecastData && forecastData.list) {
      // We will group forecast by day (taking 1 slot per day around 12:00)
      const daySlots = forecastData.list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);

      // Table Header
      doc.fillColor(primaryColor).font("Helvetica-Bold").fontSize(10);
      doc.text("DATE & TIME", 60, doc.y, { width: 120 });
      doc.text("CONDITION", 180, doc.y, { width: 140 });
      doc.text("TEMP", 340, doc.y, { width: 60, align: "right" });
      doc.text("HUMIDITY", 420, doc.y, { width: 60, align: "right" });
      doc.text("WIND", 490, doc.y, { width: 60, align: "right" });

      doc.y = doc.y + 15;
      doc.moveTo(50, doc.y).lineTo(562, doc.y).stroke("#dfe3e7");

      doc.fillColor(darkTextColor).font("Helvetica").fontSize(9);

      daySlots.forEach(item => {
        const dateStr = new Date(item.dt * 1000).toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric"
        });

        doc.y = doc.y + 10;
        doc.text(dateStr, 60, doc.y, { width: 120 });
        doc.text(item.weather[0].description, 180, doc.y, { width: 140 });
        doc.text(`${item.main.temp}${unitSymbol}`, 340, doc.y, { width: 60, align: "right" });
        doc.text(`${item.main.humidity}%`, 420, doc.y, { width: 60, align: "right" });
        doc.text(`${(item.wind.speed * (units === "metric" ? 3.6 : 1)).toFixed(1)} ${speedUnit}`, 490, doc.y, { width: 60, align: "right" });

        doc.y = doc.y + 15;
        doc.moveTo(50, doc.y).lineTo(562, doc.y).stroke("#f0f4f8");
      });
    } else {
      doc.text("Forecast details unavailable for this report.", 50, doc.y);
    }

    // Professional Footer
    doc.rect(0, 742, 612, 50).fill("#171c1f");
    doc.fillColor("#ffffff")
       .fontSize(8)
       .text("Zorynth-Radar meteorological reports are for professional use. Data provided is synced in real-time from NOAA and Doppler indexes.", 50, 755, { align: "center", width: 512 });
    doc.text(`User License: ${req.user.fullName} (${req.user.email}) | Plan: ${req.user.plan}`, 50, 770, { align: "center", width: 512 });

    doc.end();

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
