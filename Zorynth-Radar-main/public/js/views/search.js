import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "search")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Search Operations")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-24">
            <header>
              <h2 class="font-headline-md text-headline-md text-on-background">Meteorological Search Engine</h2>
              <p class="text-body-md text-outline">Search global coordinate registers to cache atmosphere details</p>
            </header>
            
            <!-- Search bar inline -->
            <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-white/50 dark:border-black/10 flex gap-4 max-w-2xl">
              <div class="flex-grow flex items-center bg-surface-container border border-outline-variant rounded-xl px-4 py-2 gap-2 group focus-within:border-primary transition-colors">
                <span class="material-symbols-outlined text-outline">search</span>
                <input id="search-query-input" class="bg-transparent border-none focus:ring-0 text-body-lg w-full placeholder:text-outline" placeholder="Enter city name (e.g. Chennai, London, Tokyo)..." type="text"/>
              </div>
              <button id="search-submit-btn" class="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-xl font-headline-sm transition-transform active:scale-95 duration-150">Query API</button>
            </div>
            
            <!-- Results Container -->
            <section class="space-y-4 max-w-2xl">
              <h3 class="font-headline-sm text-headline-sm text-on-surface">Search Results</h3>
              <div class="space-y-3" id="search-results-container">
                <p class="text-outline text-sm italic">Enter a query above to fetch meteorological coordinate registers.</p>
              </div>
            </section>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Weather Search</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="flex flex-col gap-2">
          <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="search-query-input">Query City Name</label>
          <div class="relative flex gap-2">
            <input class="w-full pl-4 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="search-query-input" placeholder="e.g. Chennai, London..." type="text"/>
            <button id="search-submit-btn" class="bg-primary text-white p-3 rounded-xl material-symbols-outlined active:scale-95">search</button>
          </div>
        </div>
        
        <div class="space-y-4">
          <h3 class="font-headline-sm text-headline-sm text-on-surface">Results</h3>
          <div class="space-y-3" id="search-results-container">
            <p class="text-outline text-xs italic">Submit a search parameters to locate stations.</p>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "search")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const queryInput = document.getElementById("search-query-input");
    const searchBtn = document.getElementById("search-submit-btn");
    const resultsContainer = document.getElementById("search-results-container");

    const executeSearch = async () => {
      const q = queryInput.value.trim();
      if (!q) {
        showToast("Please enter a valid query term", "error");
        return;
      }

      try {
        const res = await API.weather.search(q);
        if (res.success && res.data.length > 0) {
          resultsContainer.innerHTML = res.data.map(item => {
            const stateText = item.state ? `, ${item.state}` : "";
            const displayName = `${item.name}${stateText}, ${item.country}`;
            return `
              <div class="p-4 bg-surface-container-lowest dark:bg-surface-container-low border border-outline-variant/30 rounded-2xl flex justify-between items-center card-shadow hover:translate-y-[-1px] transition-transform">
                <div>
                  <h4 class="font-bold text-on-surface text-base">${displayName}</h4>
                  <p class="text-xs text-outline">Lat: ${item.lat.toFixed(4)} | Lon: ${item.lon.toFixed(4)}</p>
                </div>
                <div class="flex gap-2">
                  <button class="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary/20 transition-colors" onclick="window.viewCityDetails(${item.lat}, ${item.lon}, '${encodeURIComponent(item.name)}')">View Details</button>
                  <button class="px-3 py-2 bg-secondary-container/10 text-secondary-container text-xs font-bold rounded-lg hover:bg-secondary-container/20 transition-colors flex items-center justify-center" onclick="window.saveSearchedCity('${encodeURIComponent(item.name)}', '${item.country}', ${item.lat}, ${item.lon})">
                    <span class="material-symbols-outlined text-sm">bookmark</span>
                  </button>
                </div>
              </div>
            `;
          }).join("");
        } else {
          resultsContainer.innerHTML = `<p class="text-outline text-sm italic">No matching coordinate records found for "${q}".</p>`;
        }
      } catch (err) {
        console.error("Geocoding failed:", err);
      }
    };

    // Bind triggers
    if (searchBtn) searchBtn.addEventListener("click", executeSearch);
    if (queryInput) {
      queryInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") executeSearch();
      });
    }

    // Expose dynamic functions
    window.viewCityDetails = (lat, lon, name) => {
      window.location.hash = `#/city?lat=${lat}&lon=${lon}&name=${name}`;
    };

    window.saveSearchedCity = async (name, country, lat, lon) => {
      const decodedName = decodeURIComponent(name);
      try {
        const res = await API.locations.save(decodedName, country, lat, lon);
        if (res.success) {
          showToast(`Saved ${decodedName} to location bookmarks!`);
        }
      } catch (e) {
        console.error("Save failed:", e);
      }
    };

    // Pre-populate if query parameter passed via redirect
    if (params && params.query) {
      queryInput.value = params.query;
      await executeSearch();
    }
  }
};
