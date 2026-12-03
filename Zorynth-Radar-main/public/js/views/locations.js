import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const activeLoc = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
    if (!activeLoc) {
      return `
        <div class="flex min-h-screen overflow-hidden bg-background">
          ${sidebarTemplate(state, "saved")}
          <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
            ${headerTemplate(state, "Bookmarks")}
            <div class="p-container-padding max-w-[1400px] mx-auto w-full flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center">
              <div class="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-5xl">bookmark_border</span>
              </div>
              <div class="space-y-2 max-w-md">
                <h2 class="font-headline-sm text-headline-sm text-on-surface">No Saved Locations</h2>
                <p class="text-body-md text-outline">You have not bookmarked any locations yet. Bookmark your favorite cities to view them here.</p>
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
        ${sidebarTemplate(state, "saved")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Bookmarks")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-24">
            <div class="flex flex-col lg:flex-row gap-8">
              <!-- Left Column: Main Selected Saved Location -->
              <div class="flex-grow space-y-8">
                <header class="flex items-center justify-between">
                  <h2 class="font-headline-md text-headline-md text-on-background">Saved Locations</h2>
                  <a href="#/search" class="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full hover:bg-surface-container-highest transition-colors">
                    <span class="material-symbols-outlined text-sm">add_location</span>
                    <span class="font-label-caps text-label-caps">Add New</span>
                  </a>
                </header>
                
                <!-- Featured City Card -->
                <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl p-8 weather-card-shadow relative overflow-hidden group">
                  <div class="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700"></div>
                  <div class="relative z-10 flex flex-col md:flex-row justify-between md:items-end">
                    <div>
                      <div class="flex items-center gap-2 mb-2">
                        <span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">location_on</span>
                        <p class="font-label-caps text-label-caps text-primary uppercase tracking-widest">Selected Station</p>
                      </div>
                      <h3 class="font-display-lg text-display-lg mb-1 text-on-surface" id="loc-main-name">${activeLoc.name}</h3>
                      <p class="font-body-md text-body-md text-on-surface-variant" id="loc-main-date">--</p>
                    </div>
                    <div class="mt-6 md:mt-0 flex items-center gap-4">
                      <span class="material-symbols-outlined text-primary text-6xl" id="loc-main-icon">sunny</span>
                      <span class="font-display-xl text-display-xl text-on-background" id="loc-main-temp">--°C</span>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                    <div class="bg-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center text-center">
                      <span class="material-symbols-outlined text-tertiary mb-2">water_drop</span>
                      <span class="font-label-caps text-label-caps text-outline block mb-1">HUMIDITY</span>
                      <span class="font-headline-sm text-headline-sm" id="loc-main-humidity">--%</span>
                    </div>
                    <div class="bg-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center text-center">
                      <span class="material-symbols-outlined text-tertiary mb-2">air</span>
                      <span class="font-label-caps text-label-caps text-outline block mb-1">WIND SPEED</span>
                      <span class="font-headline-sm text-headline-sm" id="loc-main-wind">-- km/h</span>
                    </div>
                    <div class="bg-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center text-center">
                      <span class="material-symbols-outlined text-tertiary mb-2">visibility</span>
                      <span class="font-label-caps text-label-caps text-outline block mb-1">VISIBILITY</span>
                      <span class="font-headline-sm text-headline-sm" id="loc-main-visibility">-- km</span>
                    </div>
                    <div class="bg-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center text-center">
                      <span class="material-symbols-outlined text-tertiary mb-2">compress</span>
                      <span class="font-label-caps text-label-caps text-outline block mb-1">PRESSURE</span>
                      <span class="font-headline-sm text-headline-sm" id="loc-main-pressure">-- hPa</span>
                    </div>
                  </div>
                  
                  <div class="mt-8 pt-8 border-t border-surface-variant flex flex-col md:flex-row justify-between items-center gap-4">
                    <div class="flex -space-x-2">
                      <img class="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSin6d9MehDLO3c1Btx6IF1Y8kbQdUSBo96yJWVLainFuoO2J0bM3egj-1Z-OVVoI4Mzuogv70n1GqgpwR1uSIQdljCShAatl5oakAJMvRODP98jKQ79jFAQ1h96VFXc3jtGBUIxgRZ-z4SvLhZwZrn7nBIlJr_glDnO3Tf40KeqYHFUpH9ZzAXazn7qqhlt5RqWPdchBV8oQPHOPg7G4579yHsjJgJj8NA65QII1kelZBpa09xuKU_34IOEj4dlkaly1PQy8LAlZH"/>
                      <img class="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFlJtf_VN0cd1emXsp2-ekx-E-P9sQO-tU76VeVTmF9LhA1GTz6luV9QrMJx3_nuc3vrEiJ0hWtYM_8ADcBH_3H4xaS5SfOp0-7Kk-j8NSs2L27X9m304l28ENaviVI3u50p_8XKkYxojm1IFbGz2NptRSXSPEVbHZMq8Lr0eOIcfE3AWPKkpmlc1RcFo-BrXPRpkEw104bjLvOAOKRiNp4rnATjZUOZ5FQDX6KeT02pp9LrifmWITUBLvp9CKLsencXpEHk-bTyUZ"/>
                    </div>
                    <button id="delete-current-bookmark" class="px-4 py-2 bg-red-50 text-red-600 text-xs font-bold rounded-lg hover:bg-red-100 flex items-center gap-1.5 transition-colors">
                      <span class="material-symbols-outlined text-xs">delete</span>
                      Remove Bookmark
                    </button>
                  </div>
                </section>
                
                <!-- Interactive Promotion Banner -->
                <section class="bg-primary-container rounded-xl p-8 relative overflow-hidden text-on-primary-container flex flex-col md:flex-row items-center gap-8 group card-shadow">
                  <div class="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-50"></div>
                  <div class="relative z-10 md:w-3/5">
                    <h3 class="font-headline-md text-headline-md mb-4">Launch Interactive Console</h3>
                    <p class="font-body-lg text-body-lg mb-6 opacity-90 font-medium">Render dynamic meteorological timelines and configure user settings on the primary console.</p>
                    <a href="#/dashboard" class="bg-white text-primary px-8 py-3 rounded-full font-headline-sm text-headline-sm shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2 group-hover:translate-x-1 duration-300">
                      Launch Main View
                      <span class="material-symbols-outlined">arrow_forward</span>
                    </a>
                  </div>
                </section>
              </div>
              
              <!-- Right Column: Sidebar Other Bookmarks -->
              <aside class="lg:w-80 space-y-6">
                <div class="flex items-center justify-between">
                  <h3 class="font-headline-sm text-headline-sm text-on-background">Other Stations</h3>
                </div>
                <div class="space-y-4" id="other-cities-list">
                  <p class="text-outline text-xs">Loading bookmarks list...</p>
                </div>
              </aside>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state) {
    return `
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">Saved Locations</span>
        </div>
        <a href="#/search" class="material-symbols-outlined text-primary p-2">add</a>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <h2 class="font-headline-sm text-headline-sm text-on-background">Your Stations</h2>
        <div class="space-y-4" id="mobile-locations-list-container">
          <p class="text-outline text-xs text-center py-12">Loading locations...</p>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "saved")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    try {
      const res = await API.locations.list();
      if (res.success) {
        state.savedLocations = res.data;
      }
      
      const list = state.savedLocations;

      // Ensure a highlighted main city is set
      if (!state.selectedCity && list.length > 0) {
        state.selectedCity = list[0];
      }

      const mainCity = state.selectedCity || null;

      if (mainCity && (breakpoint === "desktop" || breakpoint === "tablet")) {
        // Fetch weather for the highlighted city
        const weatherRes = await API.weather.current(mainCity.lat, mainCity.lon);
        if (weatherRes.success) {
          const w = weatherRes.data.weather;
          document.getElementById("loc-main-name").textContent = w.name;
          document.getElementById("loc-main-date").textContent = new Date().toLocaleDateString(undefined, {
            weekday: "long", month: "short", day: "numeric"
          });
          document.getElementById("loc-main-temp").textContent = `${Math.round(w.main.temp)}°C`;
          document.getElementById("loc-main-humidity").textContent = `${w.main.humidity}%`;
          document.getElementById("loc-main-wind").textContent = `${(w.wind.speed * 3.6).toFixed(0)} km/h`;
          document.getElementById("loc-main-visibility").textContent = `${(w.visibility / 1000).toFixed(0)} km`;
          document.getElementById("loc-main-pressure").textContent = `${w.main.pressure} hPa`;

          // Handle bookmark removal of highlighted item
          const deleteBtn = document.getElementById("delete-current-bookmark");
          if (deleteBtn) {
            // Find active location _id
            const bookmarkItem = list.find(loc => loc.lat === mainCity.lat && loc.lon === mainCity.lon);
            if (bookmarkItem) {
              deleteBtn.classList.remove("hidden");
              deleteBtn.onclick = async () => {
                try {
                  const delRes = await API.locations.delete(bookmarkItem._id);
                  if (delRes.success) {
                    showToast(`Deleted bookmark for ${bookmarkItem.name}`);
                    state.selectedCity = null;
                    await router.renderCurrentView(); // Re-render page
                  }
                } catch (e) {
                  console.error("Failed to delete bookmark:", e);
                }
              };
            } else {
              deleteBtn.classList.add("hidden"); // Not in saved list
            }
          }
        }

        // Render other saved list cards
        const othersList = document.getElementById("other-cities-list");
        const otherCities = list.filter(loc => !(loc.lat === mainCity.lat && loc.lon === mainCity.lon));

        if (otherCities.length === 0) {
          othersList.innerHTML = `<p class="text-outline text-xs py-4">No other bookmarked stations.</p>`;
        } else {
          // Fetch current weather for each of the other cities asynchronously to show real temps
          othersList.innerHTML = ``;
          otherCities.forEach(async (city) => {
            let tempText = "--";
            let condText = "--";
            try {
              const wData = await API.weather.current(city.lat, city.lon);
              if (wData.success) {
                tempText = `${Math.round(wData.data.weather.main.temp)}°C`;
                condText = wData.data.weather.weather[0].main;
              }
            } catch (e) {
              console.error(e);
            }

            const item = document.createElement("div");
            item.className = "bg-surface-container-lowest dark:bg-surface-container-low p-4 rounded-xl weather-card-shadow flex items-center justify-between hover:bg-surface-container transition-all cursor-pointer group";
            item.innerHTML = `
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span class="material-symbols-outlined">cloud</span>
                </div>
                <div>
                  <h4 class="font-body-lg text-body-lg text-on-surface font-semibold">${city.name}</h4>
                  <p class="font-label-caps text-[10px] text-outline uppercase">${condText}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-headline-sm text-headline-sm text-on-background">${tempText}</p>
              </div>
            `;
            item.onclick = () => {
              state.selectedCity = city;
              router.renderCurrentView(); // Reload metrics
            };
            othersList.appendChild(item);
          });
        }

      } else {
        // Mobile bookmarks list layout
        const mContainer = document.getElementById("mobile-locations-list-container");
        if (list.length === 0) {
          mContainer.innerHTML = `<p class="text-outline text-xs text-center py-12">No bookmarked stations. Add new cities via Search.</p>`;
          return;
        }

        mContainer.innerHTML = ``;
        list.forEach(async (city) => {
          let tempText = "--";
          let descText = "Loading details...";
          try {
            const wData = await API.weather.current(city.lat, city.lon);
            if (wData.success) {
              tempText = `${Math.round(wData.data.weather.main.temp)}°C`;
              descText = wData.data.weather.weather[0].description;
            }
          } catch (e) {
            console.error(e);
          }

          const card = document.createElement("div");
          card.className = "p-4 bg-surface-container-lowest dark:bg-surface-container-low border border-outline-variant/30 rounded-2xl flex justify-between items-center card-shadow";
          card.innerHTML = `
            <div class="flex items-center gap-3 cursor-pointer flex-grow" onclick="window.viewMobileCityDetails(${city.lat}, ${city.lon}, '${encodeURIComponent(city.name)}')">
              <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h4 class="font-bold text-on-surface text-base">${city.name}</h4>
                <p class="text-xs text-outline-variant capitalize">${descText}</p>
              </div>
            </div>
            <div class="text-right flex items-center gap-3">
              <div>
                <p class="font-headline-sm text-headline-sm text-primary">${tempText}</p>
                <p class="text-[9px] text-outline">${city.country}</p>
              </div>
              <button class="p-2 text-red-500 hover:bg-red-50 rounded-full active:scale-90 duration-100" onclick="window.deleteMobileLocation('${city._id}')">
                <span class="material-symbols-outlined text-base">delete</span>
              </button>
            </div>
          `;
          mContainer.appendChild(card);
        });

        // Expose mobile delete utility
        window.deleteMobileLocation = async (id) => {
          try {
            const delRes = await API.locations.delete(id);
            if (delRes.success) {
              showToast("Location removed.");
              state.selectedCity = null;
              await router.renderCurrentView();
            }
          } catch (e) {
            console.error(e);
          }
        };

        window.viewMobileCityDetails = (lat, lon, name) => {
          window.location.hash = `#/city?lat=${lat}&lon=${lon}&name=${name}`;
        };
      }
    } catch (err) {
      console.error("Locations rendering failed:", err);
    }
  }
};
