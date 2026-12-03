import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state, params) {
    const cityName = params.name ? decodeURIComponent(params.name) : "Meteorological Station";
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "search")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, cityName)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-24">
            <header class="flex justify-between items-center mb-6">
              <div class="flex items-center gap-4">
                <button id="city-back-btn" class="p-2 hover:bg-surface-container-highest rounded-full transition-colors active:scale-95 duration-200" title="Go Back">
                  <span class="material-symbols-outlined text-primary text-xl">arrow_back</span>
                </button>
                <div>
                  <h2 class="font-headline-md text-headline-md text-on-background" id="detail-city-name">${cityName}</h2>
                  <p class="text-xs text-outline" id="detail-date">--</p>
                </div>
              </div>
              <button id="city-fav-btn" class="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-lg transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-sm" id="city-fav-icon">favorite</span>
                Save Location
              </button>
            </header>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-card-gap animate-fade-in">
              <!-- Current Temperature Hero -->
              <div class="lg:col-span-2 bg-primary-container text-white p-8 rounded-3xl relative overflow-hidden min-h-[260px] flex items-end shadow-md">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                <div class="relative z-20 w-full flex justify-between items-end gap-4">
                  <div>
                    <h3 class="text-7xl font-extrabold tracking-tighter" id="detail-temp">--</h3>
                    <p class="text-xl font-bold mt-2" id="detail-condition">Loading...</p>
                  </div>
                  <div class="text-right">
                    <p class="text-lg font-semibold" id="detail-high">H: --°</p>
                    <p class="text-lg font-semibold text-white/70" id="detail-low">L: --°</p>
                  </div>
                </div>
              </div>

              <!-- Strip of current metrics -->
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-3xl border border-outline-variant/20 flex flex-col justify-around gap-4 shadow-sm">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-accent-teal">device_thermostat</span>
                    <span class="font-label-caps text-label-caps text-outline uppercase text-[10px]">Feels Like</span>
                  </div>
                  <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-feels">--°</span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-accent-teal">humidity_mid</span>
                    <span class="font-label-caps text-label-caps text-outline uppercase text-[10px]">Humidity</span>
                  </div>
                  <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-humidity">--%</span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-accent-teal">air</span>
                    <span class="font-label-caps text-label-caps text-outline uppercase text-[10px]">Wind</span>
                  </div>
                  <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-wind">--</span>
                </div>
              </div>

              <!-- Hourly forecast -->
              <div class="lg:col-span-2 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-3xl shadow-sm border border-outline-variant/10">
                <div class="flex items-center gap-2 mb-4">
                  <span class="material-symbols-outlined text-accent-orange">schedule</span>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">24-Hour Prognosis</h3>
                </div>
                <div class="flex overflow-x-auto gap-8 hide-scrollbar pb-2" id="detail-hourly-list">
                  <p class="text-outline text-xs">Loading hourly segments...</p>
                </div>
              </div>

              <!-- Air Quality Index -->
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-3xl shadow-sm border border-outline-variant/10">
                <div class="flex items-center gap-2 mb-4">
                  <span class="material-symbols-outlined text-accent-teal">aq</span>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">Air Quality</h3>
                </div>
                <div class="flex items-center gap-4">
                  <div class="relative w-16 h-16 flex items-center justify-center">
                    <svg class="w-full h-full transform -rotate-90">
                      <circle class="text-surface-container-high" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-width="4"></circle>
                      <circle id="aqi-circle" class="text-accent-teal" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-dasharray="176" stroke-dashoffset="176" stroke-width="4"></circle>
                    </svg>
                    <span class="absolute font-headline-sm text-headline-sm text-on-surface" id="detail-aqi-num">--</span>
                  </div>
                  <div>
                    <p class="font-headline-sm text-headline-sm text-on-surface" id="detail-aqi-text">--</p>
                    <p class="text-on-surface-variant font-body-md text-xs" id="detail-aqi-desc">Loading air metrics...</p>
                  </div>
                </div>
              </div>

              <!-- Radar Map -->
              <div class="lg:col-span-2 bg-surface-container-lowest dark:bg-surface-container-low rounded-3xl shadow-sm overflow-hidden min-h-[220px] flex flex-col border border-outline-variant/10">
                <div class="px-6 pt-6 pb-2 flex items-center gap-2">
                  <span class="material-symbols-outlined text-accent-teal">radar</span>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">Satellite Radar</h3>
                </div>
                <div class="flex-1 relative m-4 rounded-lg overflow-hidden bg-surface-container-high min-h-[140px]">
                  <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCImpTVrKeIDCsJccFc224k0DfDpI4pKS1pkrqwao6uTW8rUhFfOrxCsw_Qv-1cdIdtoseCAhm9RDO7N4a68umF3xknEtxxTWo8qaHO25lLgMWrILlr-KELylRcx4Cbm5OoW2V-feUqZYdhCVoCyz_tM5Oo53AkTOKrwc7R3i8m3qmrqOlDUOL3bk0KpQm3U3orpQNuP5hek_jUAiM0pLTFdz8mHyzLow3BNiJJOfdzRdDG5EbSw1mqp4IdB6Z7NEM2UyuilxkFU_h"/>
                  <div class="absolute inset-0 bg-primary/10 flex items-center justify-center">
                    <span class="material-symbols-outlined text-white text-4xl bg-primary/40 rounded-full p-2 backdrop-blur-sm">play_circle</span>
                  </div>
                </div>
              </div>

              <!-- 5-Day forecast outlook -->
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-3xl shadow-sm border border-outline-variant/10">
                <div class="flex items-center gap-2 mb-4">
                  <span class="material-symbols-outlined text-accent-orange">calendar_view_week</span>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">5-Day Outlook</h3>
                </div>
                <div class="flex flex-col gap-5" id="detail-forecast-list">
                  <p class="text-outline text-xs text-center py-4">Loading prognosis...</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state, params) {
    const cityName = params.name ? decodeURIComponent(params.name) : "Meteorological Station";
    
    return `
      <header class="fixed top-0 w-full z-50 backdrop-blur-md bg-surface/80 flex justify-between items-center px-container-padding h-touch-target shadow-sm border-b border-outline-variant/20">
        <button id="city-back-btn" class="flex items-center justify-center w-touch-target h-touch-target hover:bg-surface-container-highest transition-colors active:scale-95 duration-200">
          <span class="material-symbols-outlined text-primary">arrow_back</span>
        </button>
        <h1 class="font-headline-sm text-primary font-bold" id="city-header-title">${cityName}</h1>
        <button id="city-fav-btn" class="flex items-center justify-center w-touch-target h-touch-target hover:bg-surface-container-highest transition-colors active:scale-95 duration-200">
          <span class="material-symbols-outlined text-primary" id="city-fav-icon">favorite</span>
        </button>
      </header>
      
      <main class="mt-touch-target px-container-padding flex flex-col gap-8 pt-6 pb-24 max-w-lg mx-auto">
        <!-- Hero Section -->
        <section class="relative pt-4 overflow-hidden">
          <div class="relative z-10">
            <div class="flex justify-between items-start">
              <div>
                <h2 class="font-display-lg-mobile text-display-lg-mobile text-on-surface leading-tight" id="detail-city-name">${cityName}</h2>
                <p class="text-on-surface-variant font-body-md" id="detail-date">--</p>
              </div>
              <div class="opacity-10 absolute -right-8 top-0 scale-150 pointer-events-none">
                <span class="material-symbols-outlined text-[160px]" style="font-variation-settings: 'FILL' 1;">cloud</span>
              </div>
            </div>
            <div class="mt-8 flex items-baseline gap-2">
              <span class="text-[96px] font-extrabold text-primary leading-none tracking-tighter" id="detail-temp">--</span>
              <span class="text-headline-md font-bold text-primary align-top mt-4">°C</span>
            </div>
            <div class="mt-2 flex items-center gap-4">
              <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-condition">Loading...</span>
              <div class="flex gap-2 text-on-surface-variant font-body-lg">
                <span id="detail-high">H: --°</span>
                <span id="detail-low">L: --°</span>
              </div>
            </div>
          </div>
        </section>
        
        <!-- 3-Column Metric Strip -->
        <section class="grid grid-cols-3 gap-card-gap">
          <div class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-4 shadow-sm border border-outline-variant/20 flex flex-col items-center gap-2">
            <span class="material-symbols-outlined text-accent-teal">device_thermostat</span>
            <span class="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">Feels Like</span>
            <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-feels">--°</span>
          </div>
          <div class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-4 shadow-sm border border-outline-variant/20 flex flex-col items-center gap-2">
            <span class="material-symbols-outlined text-accent-teal">humidity_mid</span>
            <span class="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">Humidity</span>
            <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-humidity">--%</span>
          </div>
          <div class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-4 shadow-sm border border-outline-variant/20 flex flex-col items-center gap-2">
            <span class="material-symbols-outlined text-accent-teal">air</span>
            <span class="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">Wind</span>
            <span class="font-headline-sm text-headline-sm text-on-surface" id="detail-wind">-- <span class="text-body-md font-normal">km/h</span></span>
          </div>
        </section>
        
        <!-- 24-Hour Hourly Timeline Strip -->
        <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-6 shadow-sm">
          <div class="flex items-center gap-2 mb-6">
            <span class="material-symbols-outlined text-accent-orange">schedule</span>
            <h3 class="font-headline-sm text-headline-sm text-on-surface">24-Hour Timeline</h3>
          </div>
          <div class="flex overflow-x-auto gap-8 hide-scrollbar pb-2" id="detail-hourly-list">
            <p class="text-outline text-xs">Loading hourly prognosis...</p>
          </div>
        </section>
        
        <!-- Bento Grid: AQI & Radar -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-card-gap">
          <!-- Air Quality -->
          <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-6 shadow-sm border border-outline-variant/10">
            <div class="flex items-center gap-2 mb-4">
              <span class="material-symbols-outlined text-accent-teal">aq</span>
              <h3 class="font-headline-sm text-headline-sm text-on-surface">Air Quality</h3>
            </div>
            <div class="flex items-center gap-4">
              <div class="relative w-16 h-16 flex items-center justify-center">
                <svg class="w-full h-full transform -rotate-90">
                  <circle class="text-surface-container-high" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-width="4"></circle>
                  <circle id="aqi-circle" class="text-accent-teal" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-dasharray="176" stroke-dashoffset="176" stroke-width="4"></circle>
                </svg>
                <span class="absolute font-headline-sm text-headline-sm text-on-surface" id="detail-aqi-num">--</span>
              </div>
              <div>
                <p class="font-headline-sm text-headline-sm text-on-surface" id="detail-aqi-text">--</p>
                <p class="text-on-surface-variant font-body-md text-xs" id="detail-aqi-desc">Loading quality index...</p>
              </div>
            </div>
          </section>
          
          <!-- Weather Radar map -->
          <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl shadow-sm overflow-hidden min-h-[200px] flex flex-col">
            <div class="px-6 pt-6 pb-2 flex items-center gap-2">
              <span class="material-symbols-outlined text-accent-teal">radar</span>
              <h3 class="font-headline-sm text-headline-sm text-on-surface">Radar</h3>
            </div>
            <div class="flex-1 relative m-4 rounded-lg overflow-hidden bg-surface-container-high min-h-[140px]">
              <img alt="Satellite map" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCImpTVrKeIDCsJccFc224k0DfDpI4pKS1pkrqwao6uTW8rUhFfOrxCsw_Qv-1cdIdtoseCAhm9RDO7N4a68umF3xknEtxxTWo8qaHO25lLgMWrILlr-KELylRcx4Cbm5OoW2V-feUqZYdhCVoCyz_tM5Oo53AkTOKrwc7R3i8m3qmrqOlDUOL3bk0KpQm3U3orpQNuP5hek_jUAiM0pLTFdz8mHyzLow3BNiJJOfdzRdDG5EbSw1mqp4IdB6Z7NEM2UyuilxkFU_h"/>
              <div class="absolute inset-0 bg-primary/10 flex items-center justify-center">
                <span class="material-symbols-outlined text-white text-4xl bg-primary/40 rounded-full p-2 backdrop-blur-sm">play_circle</span>
              </div>
            </div>
          </section>
        </div>
        
        <!-- 5-Day Forecast Outlook -->
        <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-6 shadow-sm mb-8">
          <div class="flex items-center gap-2 mb-6">
            <span class="material-symbols-outlined text-accent-orange">calendar_view_week</span>
            <h3 class="font-headline-sm text-headline-sm text-on-surface">5-Day Outlook</h3>
          </div>
          <div class="flex flex-col gap-6" id="detail-forecast-list">
            <p class="text-outline text-xs text-center py-6">Loading outlook...</p>
          </div>
        </section>
      </main>

      ${bottomNavTemplate(state, "search")}
    `;
  },

  async init(state, params, breakpoint) {
    const backBtn = document.getElementById("city-back-btn");
    const favBtn = document.getElementById("city-fav-btn");
    const favIcon = document.getElementById("city-fav-icon");

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.history.back();
      });
    }

    const lat = parseFloat(params.lat);
    const lon = parseFloat(params.lon);
    const cityName = params.name ? decodeURIComponent(params.name) : "Meteorological Station";

    if (isNaN(lat) || isNaN(lon)) {
      showToast("Invalid coordinates", "error");
      window.location.hash = "#/search";
      return;
    }

    // Check if city is already in saved list to highlight the heart icon
    let savedIndex = state.savedLocations.findIndex(loc => loc.lat === lat && loc.lon === lon);
    if (favIcon) {
      favIcon.style.fontVariationSettings = savedIndex !== -1 ? "'FILL' 1" : "'FILL' 0";
    }

    // Bind Favorite Toggle
    if (favBtn) {
      favBtn.addEventListener("click", async () => {
        if (savedIndex !== -1) {
          // Remove from bookmarks
          try {
            const item = state.savedLocations[savedIndex];
            const res = await API.locations.delete(item._id);
            if (res.success) {
              state.savedLocations.splice(savedIndex, 1);
              savedIndex = -1;
              favIcon.style.fontVariationSettings = "'FILL' 0";
              showToast(`Removed ${cityName} from saved bookmarks.`);
            }
          } catch (e) {
            console.error("Delete bookmark failed:", e);
          }
        } else {
          // Add to bookmarks
          try {
            const country = "GB"; // Default, or read from weather response
            const res = await API.locations.save(cityName, country, lat, lon);
            if (res.success) {
              state.savedLocations.push(res.data);
              savedIndex = state.savedLocations.length - 1;
              favIcon.style.fontVariationSettings = "'FILL' 1";
              showToast(`Saved ${cityName} to bookmarks!`);
            }
          } catch (e) {
            console.error("Save bookmark failed:", e);
          }
        }
      });
    }

    try {
      // Query weather details
      const weatherRes = await API.weather.current(lat, lon);
      const forecastRes = await API.weather.forecast(lat, lon);

      if (weatherRes.success && forecastRes.success) {
        const wData = weatherRes.data.weather;
        const aData = weatherRes.data.aqi;
        const list = forecastRes.data.list;

        // Set static details
        document.getElementById("detail-city-name").textContent = wData.name;
        const cityHeaderTitle = document.getElementById("city-header-title");
        if (cityHeaderTitle) {
          cityHeaderTitle.textContent = wData.name;
        }
        document.getElementById("detail-date").textContent = new Date().toLocaleDateString(undefined, {
          weekday: "long", month: "short", day: "numeric"
        });
        document.getElementById("detail-temp").textContent = Math.round(wData.main.temp);
        document.getElementById("detail-condition").textContent = wData.weather[0].description;
        document.getElementById("detail-high").textContent = `H: ${Math.round(wData.main.temp_max)}°`;
        document.getElementById("detail-low").textContent = `L: ${Math.round(wData.main.temp_min)}°`;

        document.getElementById("detail-feels").textContent = `${Math.round(wData.main.feels_like)}°`;
        document.getElementById("detail-humidity").textContent = `${wData.main.humidity}%`;
        document.getElementById("detail-wind").textContent = `${(wData.wind.speed * 3.6).toFixed(0)} km/h`;

        // Render hourly timeline (next 12 hours)
        const hourlyContainer = document.getElementById("detail-hourly-list");
        hourlyContainer.innerHTML = list.slice(0, 6).map(hour => {
          const time = new Date(hour.dt * 1000).toLocaleTimeString(undefined, {
            hour: "2-digit", minute: "2-digit"
          });
          let icon = "cloud";
          let main = hour.weather[0].main.toLowerCase();
          if (main.includes("clear")) icon = "wb_sunny";
          else if (main.includes("rain")) icon = "rainy";

          return `
            <div class="flex flex-col items-center gap-3 min-w-[56px] shadow-sm bg-white dark:bg-surface-container p-2.5 rounded-lg">
              <span class="text-on-surface-variant font-body-md text-xs">${time}</span>
              <span class="material-symbols-outlined text-accent-orange" style="font-variation-settings: 'FILL' 1;">${icon}</span>
              <span class="font-headline-sm text-headline-sm text-on-surface">${Math.round(hour.main.temp)}°</span>
            </div>
          `;
        }).join("");

        // Render Air quality index radial gauge
        if (aData) {
          const aqi = aData.list[0].main.aqi; // 1 to 5
          const text = ["Good", "Fair", "Moderate", "Poor", "Hazardous"][aqi - 1] || "Fair";
          const desc = [
            "Air is excellent for outdoor exercises.",
            "Air quality is acceptable with mild pollutants.",
            "Moderate pollutants present. Sensitive groups should monitor.",
            "Poor air quality. Restrict prolonged outdoor activity.",
            "Hazardous conditions! Keep windows closed and stay indoors."
          ][aqi - 1] || "";

          document.getElementById("detail-aqi-num").textContent = aqi * 20; // convert scale to 0-100 gauge
          document.getElementById("detail-aqi-text").textContent = text;
          document.getElementById("detail-aqi-desc").textContent = desc;

          // Adjust circle offset (stroke-dasharray=176)
          const offset = 176 - (aqi / 5) * 176;
          document.getElementById("aqi-circle").setAttribute("stroke-dashoffset", offset);
        }

        // Render 5-day Outlook rows
        const dayForecasts = list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);
        const forecastContainer = document.getElementById("detail-forecast-list");
        forecastContainer.innerHTML = dayForecasts.map(day => {
          const date = new Date(day.dt * 1000);
          const name = date.toLocaleDateString(undefined, { weekday: "short" });
          let icon = "cloud";
          let main = day.weather[0].main.toLowerCase();
          if (main.includes("clear")) icon = "wb_sunny";
          else if (main.includes("rain")) icon = "rainy";

          return `
            <div class="flex items-center justify-between">
              <span class="w-16 font-body-lg text-on-surface">${name}</span>
              <div class="flex items-center gap-2 flex-1 justify-center">
                <span class="material-symbols-outlined text-accent-orange">${icon}</span>
                <span class="text-body-md text-on-surface-variant capitalize text-xs">${day.weather[0].main}</span>
              </div>
              <div class="w-24 flex justify-end gap-3">
                <span class="font-headline-sm text-headline-sm text-on-surface">${Math.round(day.main.temp_max)}°</span>
                <span class="font-headline-sm text-headline-sm text-on-surface-variant/40">${Math.round(day.main.temp_min)}°</span>
              </div>
            </div>
          `;
        }).join("");
      }
    } catch (e) {
      console.error("Failed to load details for city:", e);
    }
  }
};
