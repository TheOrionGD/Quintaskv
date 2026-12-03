import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "vault")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Data Vault")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <h2 class="font-headline-md text-headline-md text-on-background">Stored Meteorological Data</h2>
              <p class="text-body-md text-outline">Manage and view your cached observations, reports, and timeline registers.</p>
            </header>
            
            <!-- Bento Stats Header -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col">
                <span class="font-label-caps text-on-surface-variant mb-1 text-[10px]">TOTAL FILES</span>
                <span class="font-display-lg text-headline-lg text-primary" id="vault-total-count">--</span>
              </div>
              <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col">
                <span class="font-label-caps text-on-surface-variant mb-1 text-[10px]">VAULT TYPE</span>
                <span class="font-display-lg text-headline-lg text-primary">AES-256</span>
                <span class="text-xs text-outline mt-2">Protected Cloud Sync</span>
              </div>
            </div>
            
            <!-- Toolbar -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div class="flex-grow max-w-md relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                <input id="vault-search" class="w-full pl-10 pr-4 py-2 bg-surface-container border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 transition-all font-body-md" placeholder="Filter snapshots by city..." type="text"/>
              </div>
            </div>
            
            <!-- Data Table Card -->
            <div class="bg-surface-container-lowest dark:bg-surface-container-low rounded-2xl shadow-sm overflow-hidden border border-outline-variant/10">
              <table class="w-full border-collapse text-left">
                <thead>
                  <tr class="bg-surface-container-low dark:bg-surface-container-high border-b border-outline-variant/30">
                    <th class="p-4 font-label-caps text-[10px] text-on-surface-variant">City Name</th>
                    <th class="p-4 font-label-caps text-[10px] text-on-surface-variant">Coordinates</th>
                    <th class="p-4 font-label-caps text-[10px] text-on-surface-variant">Cached Date</th>
                    <th class="p-4 font-label-caps text-[10px] text-on-surface-variant">Status</th>
                    <th class="p-4 font-label-caps text-[10px] text-on-surface-variant text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/10" id="vault-table-body">
                  <tr>
                    <td colspan="5" class="text-center text-outline py-8 text-sm">Loading data vault snapshots...</td>
                  </tr>
                </tbody>
              </table>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Data Vault</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <section class="space-y-4">
          <div class="flex justify-between items-center">
            <h2 class="font-headline-sm text-headline-sm text-on-surface">Data Management</h2>
            <div class="flex items-center gap-2 bg-surface-container rounded-xl p-1 shadow-inner">
              <button class="px-3 py-1 rounded-lg bg-surface-container-lowest text-primary shadow-sm font-label-caps text-[10px]" id="listViewBtn">List</button>
              <button class="px-3 py-1 rounded-lg text-on-surface-variant font-label-caps text-[10px]" id="gridViewBtn">Grid</button>
            </div>
          </div>
          
          <div class="relative w-full">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input id="vault-search" class="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 pl-10 pr-4 shadow-sm focus:ring-2 focus:ring-primary font-body-md text-body-md" placeholder="Search report name..." type="text"/>
          </div>
        </section>

        <!-- List view container -->
        <div class="view-transition" id="listView">
          <div class="bg-surface-container-lowest dark:bg-surface-container-low rounded-2xl shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-surface-container-low border-b border-outline-variant/30">
                    <th class="px-4 py-3 font-label-caps text-[10px] text-on-surface-variant">Report</th>
                    <th class="px-4 py-3 font-label-caps text-[10px] text-on-surface-variant text-right">Temp</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/20" id="mobile-list-body">
                  <tr>
                    <td colspan="2" class="text-center text-outline py-8 text-xs">Loading datastore...</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Grid view container -->
        <div class="view-transition hidden grid grid-cols-1 gap-4" id="gridView">
          <!-- Grid cards filled by JS -->
        </div>
      </main>
      
      ${bottomNavTemplate(state, "vault")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const tableBody = document.getElementById("vault-table-body");
    const mobListBody = document.getElementById("mobile-list-body");
    const gridView = document.getElementById("gridView");
    const listView = document.getElementById("listView");
    const searchInput = document.getElementById("vault-search");
    const totalCountEl = document.getElementById("vault-total-count");

    let snapshots = [];

    const loadData = async () => {
      try {
        const res = await API.weather.listSnapshots();
        if (res.success) {
          snapshots = res.data;
          if (totalCountEl) totalCountEl.textContent = snapshots.length;
          renderItems(snapshots);
        }
      } catch (err) {
        console.error(err);
      }
    };

    const renderItems = (filteredList) => {
      if (breakpoint === "desktop" || breakpoint === "tablet") {
        if (!tableBody) return;
        if (filteredList.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-outline py-8 text-sm">No stored weather observations available.</td></tr>`;
          return;
        }

        tableBody.innerHTML = filteredList.map(snap => {
          const date = new Date(snap.createdAt).toLocaleDateString(undefined, {
            month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit"
          });
          return `
            <tr class="hover:bg-surface-container transition-colors group">
              <td class="p-4 font-bold text-on-surface flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary">folder</span>
                ${snap.cityName} Snapshot
              </td>
              <td class="p-4 text-on-surface-variant">Lat: ${snap.lat.toFixed(2)} | Lon: ${snap.lon.toFixed(2)}</td>
              <td class="p-4 text-on-surface-variant">${date}</td>
              <td class="p-4">
                <span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold">ACTIVE</span>
              </td>
              <td class="p-4 text-right">
                <button class="p-2 text-primary hover:bg-primary/5 rounded-lg" onclick="window.viewSnapshot('${snap._id}')">
                  <span class="material-symbols-outlined text-sm">open_in_new</span>
                </button>
              </td>
            </tr>
          `;
        }).join("");
      } else {
        // Mobile view
        if (!mobListBody || !gridView) return;
        if (filteredList.length === 0) {
          mobListBody.innerHTML = `<tr><td colspan="2" class="text-center text-outline py-8 text-xs">No stored data.</td></tr>`;
          gridView.innerHTML = `<p class="text-center text-outline py-8 text-xs">No stored data.</p>`;
          return;
        }

        // Render List
        mobListBody.innerHTML = filteredList.map(snap => `
          <tr class="hover:bg-surface-container-low/50 transition-colors cursor-pointer group" onclick="window.viewSnapshot('${snap._id}')">
            <td class="px-4 py-4 flex items-center gap-3">
              <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">ac_unit</span>
              </div>
              <div>
                <p class="font-bold text-on-surface text-sm">${snap.cityName} Snapshot</p>
                <p class="text-[10px] text-outline">${new Date(snap.createdAt).toLocaleDateString()}</p>
              </div>
            </td>
            <td class="px-4 py-4 text-right font-bold text-primary">
              ${Math.round(snap.weatherData.main.temp)}°C
            </td>
          </tr>
        `).join("");

        // Render Grid
        gridView.innerHTML = filteredList.map(snap => `
          <div class="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 group cursor-pointer" onclick="window.viewSnapshot('${snap._id}')">
            <div class="flex justify-between items-start mb-4">
              <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-3xl">ac_unit</span>
              </div>
              <span class="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full font-label-caps text-[10px]">Snapshot</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-on-surface mb-1 group-hover:text-primary transition-colors">${snap.cityName}</h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-4">${new Date(snap.createdAt).toLocaleDateString()}</p>
            <div class="flex justify-between items-center pt-4 border-t border-outline-variant/20">
              <span class="text-xs text-outline">Temp: ${Math.round(snap.weatherData.main.temp)}°C</span>
              <span class="material-symbols-outlined text-outline">chevron_right</span>
            </div>
          </div>
        `).join("");
      }
    };

    // Mobile View switcher binds
    const listBtn = document.getElementById("listViewBtn");
    const gridBtn = document.getElementById("gridViewBtn");
    if (listBtn && gridBtn && listView && gridView) {
      listBtn.onclick = () => {
        listBtn.classList.add("bg-surface-container-lowest", "text-primary", "shadow-sm");
        gridBtn.classList.remove("bg-surface-container-lowest", "text-primary", "shadow-sm");
        listView.classList.remove("hidden");
        gridView.classList.add("hidden");
      };
      gridBtn.onclick = () => {
        gridBtn.classList.add("bg-surface-container-lowest", "text-primary", "shadow-sm");
        listBtn.classList.remove("bg-surface-container-lowest", "text-primary", "shadow-sm");
        gridView.classList.remove("hidden");
        listView.classList.add("hidden");
      };
    }

    // Bind Search filter
    if (searchInput) {
      searchInput.oninput = () => {
        const query = searchInput.value.toLowerCase().trim();
        const filtered = snapshots.filter(s => s.cityName.toLowerCase().includes(query));
        renderItems(filtered);
      };
    }

    // Expose open snapshot logic
    window.viewSnapshot = (id) => {
      const snap = snapshots.find(s => s._id === id);
      if (snap) {
        state.selectedCity = {
          name: snap.cityName,
          lat: snap.lat,
          lon: snap.lon,
          country: snap.weatherData.sys?.country || ""
        };
        showToast(`Loaded ${snap.cityName} snapshot variables.`);
        window.location.hash = "#/dashboard";
      }
    };

    await loadData();
  }
};
