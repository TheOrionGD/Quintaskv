import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  // Desktop layout: The Weather console dashboard
  desktopTemplate(state) {
    const activeLoc = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
    const user = state.user || { fullName: "", plan: "" };
    
    if (!activeLoc) {
      return `
        <div class="flex min-h-screen overflow-hidden bg-background">
          ${sidebarTemplate(state, "home")}
          <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
            ${headerTemplate(state, "No Active Station")}
            <div class="p-container-padding max-w-[1400px] mx-auto w-full flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center">
              <div class="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-5xl">location_off</span>
              </div>
              <div class="space-y-2 max-w-md">
                <h2 class="font-headline-sm text-headline-sm text-on-surface">No Meteorological Station Selected</h2>
                <p class="text-body-md text-outline">You have not bookmarked any locations yet. Search for a city below to configure your active dashboard.</p>
              </div>
              <a href="#/search" class="bg-primary hover:bg-primary/95 text-on-primary font-headline-sm px-8 py-3.5 rounded-xl shadow-md transition-transform flex items-center gap-2">
                <span class="material-symbols-outlined">search</span>
                Search Locations
              </a>
            </div>
          </main>
        </div>
      `;
    }

    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        <!-- Sidebar Navigation -->
        ${sidebarTemplate(state, "home")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          <!-- Top Application Bar -->
          ${headerTemplate(state, `${activeLoc.name} Console`)}
          
          <!-- Page Content -->
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-24">
            
            <!-- Alert Section (if active alert is triggered) -->
            <div id="triggered-alerts-container" class="hidden"></div>
            
            <!-- Hero Weather Section -->
            <section class="relative rounded-3xl overflow-hidden min-h-[320px] flex items-end p-8 bg-primary-container text-white card-shadow group">
              <div class="absolute inset-0 z-0">
                <img id="hero-weather-img" class="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPtTm48dSPBrjHSPaXQoV4vj8CIHojDDvLQ30V4V43DjJCvnip577nY9Jmmvzni9sN_Pd-EfNMGwqbjew6jAYa9uWRf068YO-Zin5tZqaPjT374pTWWAdS38ybvyzXBz_-n-ajs57_7WIKVEBujiSh-KLPeRadMKu8a8ISFUM5CWRpKi4M72JflvraFDhs5Q7dOyFty72ksrc17tVAWAgaRsRkS_UOH74ReBWSvd3JJPyP97riFgdb38Nwe6szVy4Qjd7AUZvoiLiR"/>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
              
              <div class="relative z-20 flex flex-col md:flex-row md:items-end md:justify-between w-full gap-6">
                <div class="space-y-1">
                  <div class="flex items-center gap-2 text-primary-fixed">
                    <span class="material-symbols-outlined">location_on</span>
                    <span class="font-headline-sm text-headline-sm" id="hero-location">${activeLoc.name}, ${activeLoc.country}</span>
                  </div>
                  <h2 class="font-display-xl text-display-xl leading-none" id="hero-temp">--°C</h2>
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-4xl" id="hero-icon" style="font-variation-settings: 'FILL' 1;">cloud</span>
                    <span class="font-headline-md text-headline-md" id="hero-condition">Loading...</span>
                  </div>
                </div>
                
                <div class="flex gap-4">
                  <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex flex-col min-w-[120px]">
                    <span class="text-label-caps font-label-caps opacity-70">HUMIDITY</span>
                    <span class="text-headline-sm font-headline-sm" id="hero-humidity">--%</span>
                  </div>
                  <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex flex-col min-w-[120px]">
                    <span class="text-label-caps font-label-caps opacity-70">WIND</span>
                    <span class="text-headline-sm font-headline-sm" id="hero-wind">-- km/h</span>
                  </div>
                  <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex flex-col min-w-[120px]">
                    <span class="text-label-caps font-label-caps opacity-70">PRESSURE</span>
                    <span class="text-headline-sm font-headline-sm" id="hero-pressure">-- hPa</span>
                  </div>
                </div>
              </div>
            </section>
            
            <!-- Main Bento Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-card-gap">
              
              <!-- 24-Hour Trend Chart (Wide) -->
              <div class="lg:col-span-2 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-white/50 dark:border-black/10">
                <div class="flex justify-between items-center mb-6">
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">24-Hour Temperature Trend</h3>
                  <div class="flex items-center gap-4">
                    <div class="flex items-center gap-2">
                      <span class="w-3 h-3 rounded-full bg-primary animate-pulse"></span>
                      <span class="text-label-caps text-on-surface-variant">TEMP</span>
                    </div>
                  </div>
                </div>
                <div class="h-64 relative w-full overflow-hidden">
                  <svg id="trend-svg" class="w-full h-full overflow-visible" viewBox="0 0 1000 250">
                    <line stroke="#f0f4f8" stroke-width="1" x1="0" x2="1000" y1="50" y2="50"></line>
                    <line stroke="#f0f4f8" stroke-width="1" x1="0" x2="1000" y1="125" y2="125"></line>
                    <line stroke="#f0f4f8" stroke-width="1" x1="0" x2="1000" y1="200" y2="200"></line>
                    <path id="temp-line-path" d="M 0 125 Q 500 125 1000 125" fill="none" stroke="#00617a" stroke-linecap="round" stroke-width="3"></path>
                    <path id="temp-area-path" d="M 0 125 Q 500 125 1000 125 L 1000 250 L 0 250 Z" fill="url(#tempGradient)" opacity="0.1"></path>
                    <defs>
                      <linearGradient id="tempGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#00617a;stop-opacity:1"></stop>
                        <stop offset="100%" style="stop-color:#00617a;stop-opacity:0"></stop>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div class="flex justify-between mt-4 px-2" id="trend-labels">
                    <span class="text-label-caps text-outline">--</span>
                    <span class="text-label-caps text-outline">--</span>
                    <span class="text-label-caps text-outline">--</span>
                    <span class="text-label-caps text-outline">--</span>
                    <span class="text-label-caps text-outline">--</span>
                    <span class="text-label-caps text-outline">--</span>
                  </div>
                </div>
              </div>
              
              <!-- 5-Day Forecast Card -->
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-white/50 dark:border-black/10 flex flex-col">
                <h3 class="font-headline-sm text-headline-sm text-on-surface mb-6">5-Day Forecast</h3>
                <div class="flex flex-col gap-4 flex-grow justify-around" id="forecast-rows">
                  <p class="text-center text-outline py-12">Loading forecast details...</p>
                </div>
                <a href="#/forecast" class="mt-6 w-full py-3 text-center rounded-full bg-primary/5 text-primary font-headline-sm hover:bg-primary/10 transition-colors block">Detailed Forecast</a>
              </div>
              
              <!-- Weather Radar Map (Wide) -->
              <div class="lg:col-span-2 relative h-96 rounded-2xl overflow-hidden card-shadow group">
                <img id="radar-map-img" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0jaZwIr196usurX8xzAmeHV1-SRTI4DFVaI6L3qvrWWa_0tZdbQ1VQYcyHIxgEp1bK9tpz8RY299rp5T3a8EPnPNTnr7eh8Z1yPJBmC8F7fQ4CxKJYMvm_h-DnP4QmgDZoJznOKYirqVlPgT3iikTRkmHF8331NyNMjun0DGbOIrZvvhcK36LM4sMjfNNK04FCgv4d7jisg7RwRyxwoN2enICnqm3QncVJnuXjgig9BwP5w2PO5zJrRdJiKgOYPgZWG94ce-dwuZF"/>
                <div class="absolute inset-0 bg-black/5"></div>
                <div class="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen bg-gradient-to-tr from-primary/20 via-secondary-container/10 to-transparent"></div>
                <div class="absolute top-6 left-6 p-4 bg-white/90 dark:bg-surface-dim/95 backdrop-blur-md rounded-2xl shadow-lg">
                  <div class="flex items-center gap-2 mb-2">
                    <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span class="text-label-caps font-bold text-on-surface">LIVE RADAR</span>
                  </div>
                  <div class="text-body-md text-on-surface" id="radar-title">${activeLoc.name} Region</div>
                </div>
                <div class="absolute bottom-6 right-6 flex flex-col gap-2">
                  <button class="bg-white p-2 rounded-lg shadow-md hover:bg-surface-container transition-colors" onclick="showToast('Zooming In...')">
                    <span class="material-symbols-outlined text-on-surface">add</span>
                  </button>
                  <button class="bg-white p-2 rounded-lg shadow-md hover:bg-surface-container transition-colors" onclick="showToast('Zooming Out...')">
                    <span class="material-symbols-outlined text-on-surface">remove</span>
                  </button>
                </div>
              </div>
              
              <!-- Air Quality Metric Grid -->
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-white/50 dark:border-black/10">
                <div class="flex justify-between items-start mb-6">
                  <div>
                    <h3 class="font-headline-sm text-headline-sm text-on-surface">Air Quality</h3>
                    <p class="text-body-md text-outline">Real-time Pollution Index</p>
                  </div>
                  <span id="aqi-badge" class="px-3 py-1 bg-green-100 text-green-700 text-label-caps rounded-full font-bold">--</span>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="p-3 bg-surface-container rounded-xl">
                    <span class="text-label-caps text-outline block mb-1">CO</span>
                    <div class="flex items-baseline gap-1">
                      <span class="font-headline-sm text-on-surface" id="aqi-co">--</span>
                      <span class="text-xs text-outline">µg/m³</span>
                    </div>
                  </div>
                  <div class="p-3 bg-surface-container rounded-xl">
                    <span class="text-label-caps text-outline block mb-1">NO2</span>
                    <div class="flex items-baseline gap-1">
                      <span class="font-headline-sm text-on-surface" id="aqi-no2">--</span>
                      <span class="text-xs text-outline">µg/m³</span>
                    </div>
                  </div>
                  <div class="p-3 bg-surface-container rounded-xl">
                    <span class="text-label-caps text-outline block mb-1">O3</span>
                    <div class="flex items-baseline gap-1">
                      <span class="font-headline-sm text-on-surface" id="aqi-o3">--</span>
                      <span class="text-xs text-outline">µg/m³</span>
                    </div>
                  </div>
                  <div class="p-3 bg-surface-container rounded-xl border-l-4 border-secondary-container">
                    <span class="text-label-caps text-outline block mb-1">PM2.5</span>
                    <div class="flex items-baseline gap-1">
                      <span class="font-headline-sm text-on-surface" id="aqi-pm">--</span>
                      <span class="text-xs text-outline">µg/m³</span>
                    </div>
                  </div>
                </div>
                <div class="mt-6 pt-6 border-t border-surface-variant flex items-center justify-between">
                  <div class="flex flex-col">
                    <span class="text-label-caps text-outline">VISIBILITY</span>
                    <span class="font-headline-sm text-on-surface" id="hero-visibility">-- km</span>
                  </div>
                  <span class="material-symbols-outlined text-secondary-container text-3xl">visibility</span>
                </div>
              </div>
              
            </div>
          </div>
        </main>
      </div>
    `;
  },

  // Mobile layout: Profile settings, Stored data overview & navigation
  mobileTemplate(state) {
    const user = state.user || { fullName: "", plan: "" };
    return `
      <!-- Mobile TopAppBar -->
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">Zorynth-Radar</span>
        </div>
        <a href="#/settings" class="h-10 w-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold border border-outline-variant">
          ${user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U"}
        </a>
      </header>
      
      <!-- Slide Drawer Overlay & Drawer -->
      ${mobileDrawerTemplate(state)}

      <main class="px-container-padding pt-6 space-y-8 pb-24 max-w-md mx-auto">
        <!-- Welcome Header (Glassmorphic) -->
        <section class="glass-header p-6 rounded-xl border border-white/40 flex flex-col items-center gap-4 relative overflow-hidden card-shadow">
          <div class="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div class="relative">
            <div class="w-24 h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-display-lg text-3xl font-extrabold shadow-md border-4 border-white">
              ${user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U"}
            </div>
            <div class="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
          </div>
          <div class="text-center">
            <h1 class="font-display-lg text-display-lg-mobile text-on-surface mb-1">${user.fullName}</h1>
            <div class="flex flex-col gap-2 mt-2 items-center">
              <div class="flex items-center gap-1.5 text-on-surface-variant font-body-md text-body-md">
                <span class="material-symbols-outlined text-primary text-[18px]">calendar_today</span>
                Member since Oct 2023
              </div>
            </div>
            <div class="mt-4 flex gap-2 justify-center">
              <span class="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-caps text-label-caps uppercase tracking-wider">${user.plan}</span>
              <span class="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-label-caps text-label-caps uppercase tracking-wider">Console Active</span>
            </div>
          </div>
        </section>

        <!-- Stored Data Section -->
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-xl border border-surface-variant card-shadow">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="font-headline-sm text-headline-sm text-on-surface">Stored Operations</h2>
              <p class="font-body-md text-body-md text-on-surface-variant">Archived meteorological files</p>
            </div>
            <span class="material-symbols-outlined text-secondary text-3xl">analytics</span>
          </div>
          
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="bg-surface-container-low p-4 rounded-lg">
              <p class="font-label-caps text-label-caps text-outline uppercase text-[10px]">Saved Cities</p>
              <p id="mobile-saved-count" class="font-headline-md text-headline-md text-primary">--</p>
            </div>
            <div class="bg-surface-container-low p-4 rounded-lg">
              <p class="font-label-caps text-label-caps text-outline uppercase text-[10px]">Active Alerts</p>
              <p id="mobile-alerts-count" class="font-headline-md text-headline-md text-primary">--</p>
            </div>
          </div>
          
          <div class="flex flex-col gap-3">
            <a href="#/search" class="w-full bg-primary hover:bg-primary/95 text-on-primary px-6 py-3 rounded-lg font-headline-sm text-headline-sm text-center block transition-all duration-200">
              Search & Bookmark Cities
            </a>
            <a href="#/export" class="w-full border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-headline-sm text-headline-sm text-center block transition-all duration-200">
              Download PDF Report
            </a>
          </div>
        </section>
        
        <!-- Recent Activities list -->
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-xl border border-surface-variant card-shadow">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-headline-sm text-headline-sm text-on-surface">Recent Observations</h2>
            <a href="#/locations" class="text-primary font-label-caps text-label-caps hover:underline">View All</a>
          </div>
          <div class="space-y-4" id="mobile-activities-list">
            <p class="text-center text-outline py-6">Retrieving saved locations...</p>
          </div>
        </section>
      </main>
      
      <!-- Mobile Bottom Navigation -->
      ${bottomNavTemplate(state, "home")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    try {
      // 1. Fetch saved locations list
      const locRes = await API.locations.list();
      if (locRes.success) {
        state.savedLocations = locRes.data;
      }
      
      // Fetch alerts list
      const alertRes = await API.alerts.list();
      if (alertRes.success) {
        state.alerts = alertRes.data;
      }

      // Automatically select first location if none active
      if (!state.selectedCity && state.savedLocations.length > 0) {
        state.selectedCity = state.savedLocations[0];
      }

      // If we still don't have a selected location (seeding failed or deleted), default to null
      const activeLoc = state.selectedCity || null;

      if (activeLoc && (breakpoint === "desktop" || breakpoint === "tablet")) {
        // Fetch weather and forecast details
        const weatherRes = await API.weather.current(activeLoc.lat, activeLoc.lon);
        const forecastRes = await API.weather.forecast(activeLoc.lat, activeLoc.lon);

        if (weatherRes.success && forecastRes.success) {
          const wData = weatherRes.data.weather;
          const aData = weatherRes.data.aqi;
          const alertsTriggered = weatherRes.data.triggeredAlerts;
          
          // Populate weather info
          document.getElementById("hero-temp").textContent = `${Math.round(wData.main.temp)}°C`;
          document.getElementById("hero-condition").textContent = wData.weather[0].description;
          document.getElementById("hero-humidity").textContent = `${wData.main.humidity}%`;
          
          const speed = (wData.wind.speed * 3.6).toFixed(1);
          document.getElementById("hero-wind").textContent = `${speed} km/h`;
          document.getElementById("hero-pressure").textContent = `${wData.main.pressure} hPa`;
          const visibilityVal = wData.visibility !== undefined ? `${(wData.visibility / 1000).toFixed(1)} km` : "N/A";
          document.getElementById("hero-visibility").textContent = visibilityVal;
          
          // Populate radar title & hero location name
          document.getElementById("hero-location").textContent = `${wData.name}, ${wData.sys.country}`;
          document.getElementById("radar-title").textContent = `${wData.name} Region`;

          // Handle Alerts warnings
          const alertBox = document.getElementById("triggered-alerts-container");
          if (alertsTriggered && alertsTriggered.length > 0) {
            alertBox.innerHTML = alertsTriggered.map(alert => `
              <div class="flex items-center gap-4 p-4 mb-6 bg-error-container text-on-error-container rounded-2xl border border-error/20 animate-pulse shadow-md">
                <span class="material-symbols-outlined text-error text-3xl">warning</span>
                <div class="flex-grow">
                  <p class="font-bold text-base">Threshold Exceeded - ${wData.name}</p>
                  <p class="text-sm">${alert.message}</p>
                </div>
              </div>
            `).join("");
            alertBox.classList.remove("hidden");
          } else {
            alertBox.classList.add("hidden");
          }

          // Populate AQI info
          if (aData) {
            const index = aData.list[0].main.aqi; // 1-5
            const text = ["Excellent", "Good", "Fair", "Poor", "Hazardous"][index - 1] || "Fair";
            const badge = document.getElementById("aqi-badge");
            badge.textContent = text.toUpperCase();
            if (index >= 4) {
              badge.className = "px-3 py-1 bg-red-100 text-red-700 text-label-caps rounded-full font-bold";
            } else if (index === 3) {
              badge.className = "px-3 py-1 bg-amber-100 text-amber-700 text-label-caps rounded-full font-bold";
            } else {
              badge.className = "px-3 py-1 bg-green-100 text-green-700 text-label-caps rounded-full font-bold";
            }
            
            const comps = aData.list[0].components;
            document.getElementById("aqi-co").textContent = comps.co.toFixed(1);
            document.getElementById("aqi-no2").textContent = comps.no2.toFixed(1);
            document.getElementById("aqi-o3").textContent = comps.o3.toFixed(1);
            document.getElementById("aqi-pm").textContent = comps.pm2_5.toFixed(1);
          }

          // Render Forecast rows
          const forecastList = forecastRes.data.list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);
          const rowsContainer = document.getElementById("forecast-rows");
          
          rowsContainer.innerHTML = forecastList.map(item => {
            const date = new Date(item.dt * 1000);
            const dayName = date.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase();
            
            // Map icon condition
            let icon = "cloud";
            let mainCond = item.weather[0].main.toLowerCase();
            if (mainCond.includes("clear") || mainCond.includes("sun")) icon = "wb_sunny";
            else if (mainCond.includes("rain")) icon = "rainy";
            else if (mainCond.includes("snow")) icon = "ac_unit";
            else if (mainCond.includes("storm")) icon = "thunderstorm";

            return `
              <div class="flex items-center justify-between group cursor-pointer hover:bg-surface-container-low p-2 rounded-xl transition-colors">
                <span class="w-12 font-body-lg text-on-surface">${dayName}</span>
                <span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">${icon}</span>
                <div class="flex gap-4">
                  <span class="font-body-lg text-on-surface w-8 text-right">${Math.round(item.main.temp_max)}°</span>
                  <span class="font-body-lg text-outline w-8 text-right">${Math.round(item.main.temp_min)}°</span>
                </div>
              </div>
            `;
          }).join("");

          // Render SVG graph trend dynamically based on the 24 hour forecast (8 intervals of 3 hours)
          const trendList = forecastRes.data.list.slice(0, 8);
          const points = [];
          const widthStep = 1000 / 7;
          
          const temps = trendList.map(t => t.main.temp);
          const minT = Math.min(...temps) - 1;
          const maxT = Math.max(...temps) + 1;
          const tempRange = maxT - minT || 1;

          trendList.forEach((item, idx) => {
            const x = idx * widthStep;
            // Map temperature to y coordinates (range 50 to 200 in SVG viewport)
            const y = 200 - ((item.main.temp - minT) / tempRange) * 150;
            points.push({ x, y });
          });

          // Build SVG path
          let pathD = `M ${points[0].x} ${points[0].y}`;
          for (let i = 1; i < points.length; i++) {
            pathD += ` L ${points[i].x} ${points[i].y}`;
          }
          
          let areaD = `${pathD} L 1000 250 L 0 250 Z`;

          document.getElementById("temp-line-path").setAttribute("d", pathD);
          document.getElementById("temp-area-path").setAttribute("d", areaD);

          // Update SVG hours labels
          const labelsContainer = document.getElementById("trend-labels");
          labelsContainer.innerHTML = trendList.map(item => {
            const time = new Date(item.dt * 1000).toLocaleTimeString(undefined, {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true
            });
            return `<span class="text-[10px] font-bold text-outline">${time}</span>`;
          }).join("");
        }
      } else {
        // Mobile layout updates
        document.getElementById("mobile-saved-count").textContent = state.savedLocations.length;
        document.getElementById("mobile-alerts-count").textContent = state.alerts.length;

        // Render recent activities lists (which are saved locations with simulated metrics)
        const activityList = document.getElementById("mobile-activities-list");
        if (state.savedLocations.length > 0) {
          activityList.innerHTML = state.savedLocations.slice(0, 3).map(loc => `
            <div class="flex items-center gap-4 p-4 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer group border-b border-surface-container last:border-0" onclick="window.location.hash = '#/city?lat=${loc.lat}&lon=${loc.lon}&name=${encodeURIComponent(loc.name)}'">
              <div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-primary-container/20 flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">location_on</span>
              </div>
              <div class="flex-grow">
                <p class="font-body-lg text-body-lg text-on-surface font-semibold">${loc.name}</p>
                <p class="font-body-md text-body-md text-on-surface-variant">${loc.country} • Lat: ${loc.lat.toFixed(2)}</p>
              </div>
              <span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
            </div>
          `).join("");
        } else {
          activityList.innerHTML = `<p class="text-center text-outline py-6">No saved locations. Search above to bookmark your first city!</p>`;
        }
      }
    } catch (err) {
      console.error("Dashboard data fetching failed:", err);
    }
  }
};
