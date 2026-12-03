// Toast notification helper
export function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg border text-sm font-semibold transition-all duration-300 transform translate-y-2 opacity-0`;
  
  if (type === "success") {
    toast.className += " bg-emerald-50 border-emerald-200 text-emerald-800";
    toast.innerHTML = `
      <span class="material-symbols-outlined text-emerald-600">check_circle</span>
      <span>${message}</span>
    `;
  } else if (type === "error") {
    toast.className += " bg-red-50 border-red-200 text-red-800";
    toast.innerHTML = `
      <span class="material-symbols-outlined text-red-600">error</span>
      <span>${message}</span>
    `;
  } else {
    toast.className += " bg-primary-container/20 border-primary-container text-primary";
    toast.innerHTML = `
      <span class="material-symbols-outlined">info</span>
      <span>${message}</span>
    `;
  }

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  }, 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-[-10px]");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Global loader controller
export function showLoader(show) {
  const loader = document.getElementById("loading-overlay");
  if (!loader) return;
  if (show) {
    loader.classList.remove("hidden");
    loader.classList.add("flex");
  } else {
    loader.classList.remove("flex");
    loader.classList.add("hidden");
  }
}

// Simulated network request wrapper
async function mockRequest(fn, silent = false) {
  if (!silent) showLoader(true);
  try {
    // Simulate slight network latency
    await new Promise((resolve) => setTimeout(resolve, 300));
    const result = await fn();
    return result;
  } catch (err) {
    if (!silent) showToast(err.message, "error");
    throw err;
  } finally {
    if (!silent) showLoader(false);
  }
}

// Initialize Frontend Local Database
function initLocalDatabase() {
  if (!localStorage.getItem("weatherscope_users")) {
    localStorage.setItem("weatherscope_users", JSON.stringify([]));
  }

  if (!localStorage.getItem("weatherscope_locations")) {
    localStorage.setItem("weatherscope_locations", JSON.stringify([]));
  }

  if (!localStorage.getItem("weatherscope_alerts")) {
    localStorage.setItem("weatherscope_alerts", JSON.stringify([]));
  }

  if (!localStorage.getItem("weatherscope_snapshots")) {
    localStorage.setItem("weatherscope_snapshots", JSON.stringify([]));
  }
}

// Run DB Initialization immediately
initLocalDatabase();

// OpenWeather API key getter (loaded dynamically from database/localStorage)
const getOpenWeatherApiKey = () => {
  const key = localStorage.getItem("weatherscope_api_key");
  if (!key) {
    throw new Error("OpenWeather API Key is not configured. Please add your key in Settings first.");
  }
  return key;
};

export const API = {
  auth: {
    register: (fullName, username, email, password) =>
      mockRequest(() => {
        const users = JSON.parse(localStorage.getItem("weatherscope_users") || "[]");
        
        const exists = users.find((u) => u.email === email || u.username === username);
        if (exists) {
          throw new Error("Username or Email already registered");
        }

        const newUser = {
          _id: `user-${Date.now()}`,
          fullName,
          username,
          email,
          password,
          plan: "Professional Plan",
          settings: {
            units: "metric",
            theme: "light",
          },
        };

        users.push(newUser);
        localStorage.setItem("weatherscope_users", JSON.stringify(users));
        localStorage.setItem("weatherscope_session", JSON.stringify(newUser));

        return { success: true, data: newUser };
      }),

    login: (email, password) =>
      mockRequest(() => {
        const users = JSON.parse(localStorage.getItem("weatherscope_users") || "[]");
        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === email.toLowerCase()
        );

        if (!user || user.password !== password) {
          throw new Error("Invalid credentials");
        }

        localStorage.setItem("weatherscope_session", JSON.stringify(user));
        return { success: true, data: user };
      }),

    logout: () =>
      mockRequest(() => {
        localStorage.removeItem("weatherscope_session");
        return { success: true };
      }),

    getSession: () =>
      mockRequest(() => {
        const session = localStorage.getItem("weatherscope_session");
        if (!session) {
          throw new Error("Not authenticated");
        }
        return { success: true, data: JSON.parse(session) };
      }, true), // Silent check on app load
  },

  user: {
    updateProfile: (data) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const users = JSON.parse(localStorage.getItem("weatherscope_users") || "[]");
        const idx = users.findIndex((u) => u._id === session._id);

        if (idx === -1) throw new Error("User not found");

        // Update parameters
        if (data.fullName) users[idx].fullName = data.fullName;
        if (data.email) users[idx].email = data.email;
        if (data.settings) users[idx].settings = { ...users[idx].settings, ...data.settings };
        if (data.plan) users[idx].plan = data.plan;
        if (data.avatar !== undefined) users[idx].avatar = data.avatar;
        if (data.password !== undefined) users[idx].password = data.password;

        localStorage.setItem("weatherscope_users", JSON.stringify(users));
        localStorage.setItem("weatherscope_session", JSON.stringify(users[idx]));

        return { success: true, data: users[idx] };
      }),
  },

  weather: {
    search: (query) =>
      mockRequest(async () => {
        if (!query) throw new Error("Query is required");
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1&addressdetails=1`;
        
        const response = await fetch(url, {
          headers: {
            "User-Agent": "WeatherScope-Web/1.0.0 (contact@weatherscope.org)",
          },
        });
        if (!response.ok) {
          throw new Error("Geocoding failed");
        }
        const data = await response.json();
        if (!data || data.length === 0) {
          return { success: true, data: [] };
        }

        const first = data[0];
        const lat = parseFloat(first.lat);
        const lon = parseFloat(first.lon);
        const address = first.address || {};
        const name =
          address.city ||
          address.town ||
          address.village ||
          address.municipality ||
          address.county ||
          first.display_name.split(",")[0] ||
          query;
        const country = (address.country_code || "").toUpperCase();
        const state = address.state || "";

        return {
          success: true,
          data: [{ name, country, state, lat, lon }],
        };
      }),

    current: (lat, lon) =>
      mockRequest(async () => {
        if (!lat || !lon) throw new Error("Latitude and Longitude are required");
        
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        const units = session?.settings?.units || "metric";

        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${getOpenWeatherApiKey()}&units=${units}`;
        const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${getOpenWeatherApiKey()}`;

        const wResponse = await fetch(weatherUrl);
        if (!wResponse.ok) {
          throw new Error(`Weather fetch failed: ${wResponse.statusText}`);
        }
        const weatherData = await wResponse.json();

        let aqiData = null;
        try {
          const aResponse = await fetch(aqiUrl);
          if (aResponse.ok) {
            aqiData = await aResponse.json();
          }
        } catch (e) {
          console.error("AQI fetch failed", e);
        }

        // Evaluate triggered alerts locally
        const alerts = JSON.parse(localStorage.getItem("weatherscope_alerts") || "[]");
        const userAlerts = alerts.filter(
          (a) => a.userId === session?._id && a.cityName === weatherData.name && a.isActive
        );

        const triggered = [];
        const currentTemp = weatherData.main.temp;
        const currentHumidity = weatherData.main.humidity;
        const currentWind = weatherData.wind.speed * 3.6; // m/s to km/h
        const currentAqi = aqiData ? aqiData.list[0].main.aqi : null;

        for (const alert of userAlerts) {
          let currentValue;
          if (alert.metric === "temp") currentValue = currentTemp;
          else if (alert.metric === "humidity") currentValue = currentHumidity;
          else if (alert.metric === "wind_speed") currentValue = currentWind;
          else if (alert.metric === "aqi") currentValue = currentAqi;

          if (currentValue !== undefined && currentValue !== null) {
            const isTriggered =
              alert.condition === "greater_than"
                ? currentValue > alert.value
                : currentValue < alert.value;

            if (isTriggered) {
              triggered.push({
                alertId: alert._id,
                metric: alert.metric,
                value: alert.value,
                currentValue,
                condition: alert.condition,
                message: `Alert: ${alert.metric} is ${currentValue.toFixed(1)} which is ${
                  alert.condition === "greater_than" ? "above" : "below"
                } threshold of ${alert.value}`,
              });
            }
          }
        }

        return {
          success: true,
          data: {
            weather: weatherData,
            aqi: aqiData,
            triggeredAlerts: triggered,
          },
        };
      }),

    forecast: (lat, lon) =>
      mockRequest(async () => {
        if (!lat || !lon) throw new Error("Latitude and Longitude are required");
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        const units = session?.settings?.units || "metric";

        const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${getOpenWeatherApiKey()}&units=${units}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Forecast fetch failed: ${response.statusText}`);
        }
        const data = await response.json();
        return { success: true, data };
      }),

    listSnapshots: () =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const snapshots = JSON.parse(localStorage.getItem("weatherscope_snapshots") || "[]");
        const filtered = snapshots
          .filter((s) => s.userId === session._id)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        return { success: true, data: filtered };
      }),

    saveSnapshot: (cityName, lat, lon, weatherData) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const snapshots = JSON.parse(localStorage.getItem("weatherscope_snapshots") || "[]");
        const newSnapshot = {
          _id: `snap-${Date.now()}`,
          userId: session._id,
          cityName,
          lat: parseFloat(lat),
          lon: parseFloat(lon),
          weatherData,
          createdAt: new Date().toISOString(),
        };

        snapshots.push(newSnapshot);
        localStorage.setItem("weatherscope_snapshots", JSON.stringify(snapshots));

        return { success: true, data: newSnapshot };
      }),
  },

  locations: {
    list: () =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const locations = JSON.parse(localStorage.getItem("weatherscope_locations") || "[]");
        const filtered = locations.filter((l) => l.userId === session._id);

        return { success: true, data: filtered };
      }),

    save: (name, country, lat, lon) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const locations = JSON.parse(localStorage.getItem("weatherscope_locations") || "[]");
        
        // Prevent duplicate savings
        const exists = locations.find(
          (l) => l.userId === session._id && l.name.toLowerCase() === name.toLowerCase()
        );
        if (exists) {
          throw new Error("Location already saved");
        }

        const newLoc = {
          _id: `loc-${Date.now()}`,
          userId: session._id,
          name,
          country,
          lat: parseFloat(lat),
          lon: parseFloat(lon),
        };

        locations.push(newLoc);
        localStorage.setItem("weatherscope_locations", JSON.stringify(locations));

        return { success: true, data: newLoc };
      }),

    delete: (id) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        let locations = JSON.parse(localStorage.getItem("weatherscope_locations") || "[]");
        locations = locations.filter((l) => l._id !== id);

        localStorage.setItem("weatherscope_locations", JSON.stringify(locations));
        return { success: true };
      }),
  },

  alerts: {
    list: () =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const alerts = JSON.parse(localStorage.getItem("weatherscope_alerts") || "[]");
        const filtered = alerts.filter((a) => a.userId === session._id);

        return { success: true, data: filtered };
      }),

    save: (cityName, lat, lon, metric, condition, value) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        const alerts = JSON.parse(localStorage.getItem("weatherscope_alerts") || "[]");
        const newAlert = {
          _id: `alert-${Date.now()}`,
          userId: session._id,
          cityName,
          lat: parseFloat(lat),
          lon: parseFloat(lon),
          metric,
          condition,
          value: parseFloat(value),
          isActive: true,
        };

        alerts.push(newAlert);
        localStorage.setItem("weatherscope_alerts", JSON.stringify(alerts));

        return { success: true, data: newAlert };
      }),

    delete: (id) =>
      mockRequest(() => {
        const session = JSON.parse(localStorage.getItem("weatherscope_session") || "null");
        if (!session) throw new Error("Not authenticated");

        let alerts = JSON.parse(localStorage.getItem("weatherscope_alerts") || "[]");
        alerts = alerts.filter((a) => a._id !== id);

        localStorage.setItem("weatherscope_alerts", JSON.stringify(alerts));
        return { success: true };
      }),
  },
};
