import { API } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
    if (!selectedCity) {
      return `
        <div class="flex min-h-screen overflow-hidden bg-background">
          ${sidebarTemplate(state, "forecast")}
          <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
            ${headerTemplate(state, "No Active Station")}
            <div class="p-container-padding max-w-[1400px] mx-auto w-full flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center">
              <div class="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-5xl">calendar_today</span>
              </div>
              <div class="space-y-2 max-w-md">
                <h2 class="font-headline-sm text-headline-sm text-on-surface">No Forecast Data Available</h2>
                <p class="text-body-md text-outline">You have not bookmarked any locations yet. Bookmark a city to visualize its 5-day outlook timeline.</p>
              </div>
              <a href="#/search" class="bg-primary hover:bg-primary/95 text-on-primary font-headline-sm px-8 py-3.5 rounded-xl shadow-md transition-transform flex items-center gap-2">
                <span class="material-symbols-outlined">add_location</span>
                Bookmark a Location
              </a>
            </div>
          </main>
        </div>
      `;
    }
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "forecast")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `Forecast - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-24">
            <header class="flex justify-between items-center">
              <div>
                <h2 class="font-headline-md text-headline-md text-on-background">Meteorological Timeline</h2>
                <p class="text-body-md text-outline">5-Day detailed forecast prognosis for ${selectedCity.name}, ${selectedCity.country}</p>
              </div>
            </header>
            
            <!-- Cards Grid -->
            <div class="grid grid-cols-1 md:grid-cols-5 gap-card-gap" id="forecast-cards-container">
              <p class="col-span-5 text-center text-outline py-12">Fetching timeline prognosis...</p>
            </div>
            
            <!-- Detailed Hourly breakdown for selected forecast day -->
            <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow">
              <h3 class="font-headline-sm text-headline-sm text-on-surface mb-6" id="hourly-prognosis-title">Hourly Breakdown (Today)</h3>
              <div class="grid grid-cols-2 md:grid-cols-8 gap-4" id="hourly-breakdown-container">
                <!-- Hourly slots filled by JS -->
              </div>
            </section>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
    if (!selectedCity) {
      return `
        <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
          <div class="flex items-center gap-2">
            <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
            <span class="font-display-lg text-display-lg-mobile text-primary">Forecast Outlook</span>
          </div>
        </header>
        ${mobileDrawerTemplate(state)}
        <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto text-center">
          <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto my-12">
            <span class="material-symbols-outlined text-3xl">calendar_today</span>
          </div>
          <p class="text-outline text-sm">No bookmarked stations. Add a city first.</p>
          <a href="#/search" class="inline-block bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm mt-4">Search Cities</a>
        </main>
        ${bottomNavTemplate(state, "forecast")}
      `;
    }
    return `
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">${selectedCity.name} Forecast</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-8 pb-24 max-w-md mx-auto">
        <div class="space-y-1">
          <h2 class="font-headline-sm text-headline-sm text-on-background">5-Day Outlook</h2>
          <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
        </div>
        
        <div class="flex flex-col gap-4" id="mobile-forecast-list">
          <p class="text-center text-outline py-12">Loading outlook slots...</p>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "forecast")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const activeLoc = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
    if (!activeLoc) return;
    
    try {
      const res = await API.weather.forecast(activeLoc.lat, activeLoc.lon);
      if (res.success) {
        const list = res.data.list;

        // Group by day around 12:00 PM for the 5-day cards
        const dayForecasts = list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);

        if (breakpoint === "desktop" || breakpoint === "tablet") {
          const cardsContainer = document.getElementById("forecast-cards-container");
          cardsContainer.innerHTML = dayForecasts.map((day, idx) => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString(undefined, { weekday: "long" });
            const dateStr = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
            
            // Map icon
            let icon = "cloud";
            let mainCond = day.weather[0].main.toLowerCase();
            if (mainCond.includes("clear") || mainCond.includes("sun")) icon = "wb_sunny";
            else if (mainCond.includes("rain")) icon = "rainy";
            else if (mainCond.includes("snow")) icon = "ac_unit";

            return `
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-white/50 dark:border-black/10 flex flex-col items-center text-center cursor-pointer hover:border-primary/30 transition-all ${idx === 0 ? 'ring-2 ring-primary/20' : ''}" onclick="window.viewDayPrognosis(${idx})">
                <span class="font-label-caps text-label-caps text-outline uppercase">${dayName.slice(0,3)}</span>
                <span class="text-xs text-outline-variant mb-4">${dateStr}</span>
                <span class="material-symbols-outlined text-4xl text-primary mb-4" style="font-variation-settings: 'FILL' 1;">${icon}</span>
                <span class="font-headline-sm text-headline-sm text-on-surface mb-2">${Math.round(day.main.temp)}°C</span>
                <span class="text-xs text-on-surface-variant line-clamp-1">${day.weather[0].description}</span>
                
                <div class="mt-4 pt-4 border-t border-outline-variant/30 w-full text-left text-[11px] text-outline space-y-1">
                  <div class="flex justify-between">
                    <span>Humidity</span>
                    <span class="font-bold text-on-surface">${day.main.humidity}%</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Wind</span>
                    <span class="font-bold text-on-surface">${(day.wind.speed * 3.6).toFixed(0)} km/h</span>
                  </div>
                </div>
              </div>
            `;
          }).join("");

          // Expose function to show hourly breakdowns of selected day cards
          window.viewDayPrognosis = (dayIdx) => {
            const selectedDay = dayForecasts[dayIdx];
            const date = new Date(selectedDay.dt * 1000).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
            document.getElementById("hourly-prognosis-title").textContent = `Hourly Breakdown (${date})`;

            // Render hourly details (filtering intervals corresponding to that day index)
            const dayStart = new Date(selectedDay.dt * 1000);
            dayStart.setHours(0,0,0,0);
            const dayEnd = new Date(dayStart);
            dayEnd.setDate(dayEnd.getDate() + 1);

            const dayHours = list.filter(item => {
              const d = new Date(item.dt * 1000);
              return d >= dayStart && d < dayEnd;
            });

            const hourContainer = document.getElementById("hourly-breakdown-container");
            if (dayHours.length === 0) {
              hourContainer.innerHTML = `<p class="col-span-8 text-center text-outline py-6">No hourly data points available for this day segment.</p>`;
              return;
            }

            hourContainer.innerHTML = dayHours.map(hour => {
              const timeStr = new Date(hour.dt * 1000).toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit"
              });
              let icon = "cloud";
              let mainCond = hour.weather[0].main.toLowerCase();
              if (mainCond.includes("clear") || mainCond.includes("sun")) icon = "wb_sunny";
              else if (mainCond.includes("rain")) icon = "rainy";

              return `
                <div class="p-3 bg-surface-container rounded-xl flex flex-col items-center text-center gap-1.5 shadow-inner">
                  <span class="text-xs text-outline">${timeStr}</span>
                  <span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">${icon}</span>
                  <span class="font-bold text-sm text-on-surface">${Math.round(hour.main.temp)}°</span>
                  <span class="text-[10px] text-outline">${hour.weather[0].main}</span>
                </div>
              `;
            }).join("");
          };

          // Render first day immediately
          window.viewDayPrognosis(0);

        } else {
          // Render mobile list
          const mContainer = document.getElementById("mobile-forecast-list");
          mContainer.innerHTML = dayForecasts.map(day => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
            const dateStr = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
            
            let icon = "cloud";
            let mainCond = day.weather[0].main.toLowerCase();
            if (mainCond.includes("clear") || mainCond.includes("sun")) icon = "wb_sunny";
            else if (mainCond.includes("rain")) icon = "rainy";

            return `
              <div class="p-4 bg-surface-container-lowest rounded-2xl card-shadow border border-outline-variant/30 flex justify-between items-center">
                <div class="flex items-center gap-4">
                  <span class="material-symbols-outlined text-3xl text-primary" style="font-variation-settings: 'FILL' 1;">${icon}</span>
                  <div>
                    <h4 class="font-bold text-on-surface text-base capitalize">${dayName}, ${dateStr}</h4>
                    <p class="text-xs text-outline-variant capitalize">${day.weather[0].description}</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-headline-sm text-headline-sm text-primary">${Math.round(day.main.temp)}°C</p>
                  <p class="text-[10px] text-outline">Wind: ${(day.wind.speed * 3.6).toFixed(0)} km/h</p>
                </div>
              </div>
            `;
          }).join("");
        }
      }
    } catch (err) {
      console.error("Failed to load forecast data:", err);
    }
  }
};
