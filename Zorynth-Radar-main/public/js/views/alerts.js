import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "alerts")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Alert Console")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              
              <!-- Preferences Card -->
              <section class="lg:col-span-4 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
                <div>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface mb-1">Global Channels</h3>
                  <p class="text-body-md text-on-surface-variant mb-6">Delivery channels for warning signals</p>
                  <div class="space-y-5">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-3">
                        <span class="material-symbols-outlined text-primary">laptop_mac</span>
                        <div>
                          <p class="font-body-lg text-body-lg text-on-surface">Browser Alerts</p>
                          <p class="text-xs text-on-surface-variant">Push notifications in chrome</p>
                        </div>
                      </div>
                      <input type="checkbox" checked class="w-5 h-5 rounded text-primary border-outline focus:ring-primary/20"/>
                    </div>
                
                  </div>
                </div>
                
                <div class="mt-8 p-4 bg-secondary-container/10 rounded-lg border border-secondary-container/20">
                  <div class="flex gap-2">
                    <span class="material-symbols-outlined text-secondary text-sm">info</span>
                    <p class="text-[11px] text-on-secondary-container leading-relaxed">Safety overrides ensure critical meteorological warnings cannot be disabled.</p>
                  </div>
                </div>
              </section>
              
              <!-- Threshold sliders -->
              <section class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-xl shadow-sm border border-outline-variant/30">
                <h3 class="font-headline-sm text-headline-sm text-on-surface mb-1">Meteorological Limit Thresholds</h3>
                <p class="text-body-md text-on-surface-variant mb-6">Visual guidelines representing standard safety values.</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span>Extreme Heat Limit</span>
                      <span class="font-bold text-primary" id="temp-guide-val">35°C</span>
                    </div>
                    <input type="range" class="w-full" min="0" max="50" value="35" oninput="document.getElementById('temp-guide-val').textContent = this.value + '°C'"/>
                  </div>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span>Extreme Gust limit</span>
                      <span class="font-bold text-primary" id="wind-guide-val">40 km/h</span>
                    </div>
                    <input type="range" class="w-full" min="0" max="150" value="40" oninput="document.getElementById('wind-guide-val').textContent = this.value + ' km/h'"/>
                  </div>
                </div>
              </section>
              
            </div>

            <!-- Create New Alert Form Section -->
            <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-xl shadow-sm border border-outline-variant/30">
              <h3 class="font-headline-sm text-headline-sm text-on-surface mb-4">Configure New Alert Rule</h3>
              <form id="create-alert-form" class="grid grid-cols-1 md:grid-cols-5 gap-4 items-end" onsubmit="return false;">
                <div>
                  <label class="block text-xs font-bold text-outline mb-1 uppercase">Target Location</label>
                  <select id="alert-city-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                    <option value="">Select location...</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-outline mb-1 uppercase">Metric Type</label>
                  <select id="alert-metric-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                    <option value="temp">Temperature (°C)</option>
                    <option value="humidity">Humidity (%)</option>
                    <option value="wind_speed">Wind Speed (km/h)</option>
                    <option value="aqi">Air Quality Index (1-5)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-outline mb-1 uppercase">Trigger Condition</label>
                  <select id="alert-condition-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                    <option value="greater_than">Greater than (&gt;)</option>
                    <option value="less_than">Less than (&lt;)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-outline mb-1 uppercase">Limit Value</label>
                  <input id="alert-value-input" type="number" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" placeholder="e.g. 30" required step="any"/>
                </div>
                <button type="submit" class="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm h-[48px] rounded-xl active:scale-95 transition-all">Add Alert Rule</button>
              </form>
            </section>
            
            <!-- Table subscriptions -->
            <section class="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
              <div class="p-6 border-b border-outline-variant/30">
                <h3 class="font-headline-sm text-headline-sm text-on-surface">Active Alert Rules</h3>
                <p class="text-body-md text-on-surface-variant">Currently active warning parameters monitored by the console.</p>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left">
                  <thead>
                    <tr class="bg-surface-container/50">
                      <th class="px-6 py-4 font-label-caps text-label-caps text-outline uppercase text-[10px]">Location</th>
                      <th class="px-6 py-4 font-label-caps text-label-caps text-outline uppercase text-[10px]">Condition Type</th>
                      <th class="px-6 py-4 font-label-caps text-label-caps text-outline uppercase text-[10px]">Limit Value</th>
                      <th class="px-6 py-4 font-label-caps text-label-caps text-outline uppercase text-[10px]">Status</th>
                      <th class="px-6 py-4 font-label-caps text-label-caps text-outline uppercase text-[10px] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/20" id="alerts-table-body">
                    <tr>
                      <td colspan="5" class="text-center text-outline py-8 text-sm">Fetching alerts list...</td>
                    </tr>
                  </tbody>
                </table>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Manage Alerts</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <!-- Input parameters -->
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-outline-variant/30">
          <h3 class="font-headline-sm text-headline-sm text-on-surface mb-4">Add Rule</h3>
          <form id="create-alert-form" class="space-y-4" onsubmit="return false;">
            <div>
              <select id="alert-city-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                <option value="">Select city...</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <select id="alert-metric-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                <option value="temp">Temp (°C)</option>
                <option value="humidity">Humidity (%)</option>
                <option value="wind_speed">Wind (km/h)</option>
                <option value="aqi">AQI (1-5)</option>
              </select>
              <select id="alert-condition-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                <option value="greater_than">&gt; Greater</option>
                <option value="less_than">&lt; Less</option>
              </select>
            </div>
            <div>
              <input id="alert-value-input" type="number" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" placeholder="Threshold value" required step="any"/>
            </div>
            <button type="submit" class="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm py-3 rounded-xl active:scale-95 transition-transform">Create Watch Rule</button>
          </form>
        </section>
        
        <!-- Rules listing -->
        <section class="space-y-3">
          <h3 class="font-headline-sm text-headline-sm text-on-surface">Active Rules</h3>
          <div class="space-y-3" id="mobile-alerts-list-container">
            <p class="text-center text-outline py-6">Loading alerts...</p>
          </div>
        </section>
      </main>
      
      ${bottomNavTemplate(state, "alerts")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const alertsTable = document.getElementById("alerts-table-body");
    const mContainer = document.getElementById("mobile-alerts-list-container");
    const citySelect = document.getElementById("alert-city-select");
    const alertForm = document.getElementById("create-alert-form");

    // Fetch alerts initially if needed
    const fetchAlerts = async () => {
      try {
        const res = await API.alerts.list();
        if (res.success) {
          state.alerts = res.data;
          renderAlertsList();
        }
      } catch (e) {
        console.error(e);
      }
    };

    const renderAlertsList = () => {
      const list = state.alerts;

      if (breakpoint === "desktop" || breakpoint === "tablet") {
        if (list.length === 0) {
          alertsTable.innerHTML = `<tr><td colspan="5" class="text-center text-outline py-8 text-sm">No custom threshold watch rules configured.</td></tr>`;
          return;
        }

        alertsTable.innerHTML = list.map(alert => {
          const conditionText = alert.condition === "greater_than" ? "Above" : "Below";
          let symbol = "°C";
          if (alert.metric === "humidity") symbol = "%";
          else if (alert.metric === "wind_speed") symbol = " km/h";
          else if (alert.metric === "aqi") symbol = "";

          return `
            <tr class="hover:bg-surface-container/30 transition-colors">
              <td class="px-6 py-4 font-bold text-on-surface">${alert.cityName}</td>
              <td class="px-6 py-4">
                <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${alert.condition === "greater_than" ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"}">
                  ${conditionText} ${alert.metric.toUpperCase()}
                </span>
              </td>
              <td class="px-6 py-4 font-semibold">${alert.value}${symbol}</td>
              <td class="px-6 py-4">
                <span class="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                  <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button class="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors" onclick="window.deleteAlertRule('${alert._id}')">
                  <span class="material-symbols-outlined text-sm">delete</span>
                </button>
              </td>
            </tr>
          `;
        }).join("");
      } else {
        // Mobile cards render
        if (list.length === 0) {
          mContainer.innerHTML = `<p class="text-center text-outline py-8 text-xs">No active alert watch rules.</p>`;
          return;
        }

        mContainer.innerHTML = list.map(alert => {
          const conditionText = alert.condition === "greater_than" ? "Exceeds" : "Drops below";
          let symbol = "°C";
          if (alert.metric === "humidity") symbol = "%";
          else if (alert.metric === "wind_speed") symbol = " km/h";
          else if (alert.metric === "aqi") symbol = "";

          return `
            <div class="p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl flex justify-between items-center card-shadow">
              <div>
                <h4 class="font-bold text-on-surface text-base">${alert.cityName}</h4>
                <p class="text-xs text-outline-variant capitalize">${alert.metric.replace("_", " ")} ${conditionText} ${alert.value}${symbol}</p>
              </div>
              <button class="p-2 text-red-500 hover:bg-red-50 rounded-full" onclick="window.deleteAlertRule('${alert._id}')">
                <span class="material-symbols-outlined text-base">delete</span>
              </button>
            </div>
          `;
        }).join("");
      }
    };

    // Populate Target City dropdown based on savedLocations
    if (citySelect) {
      // Refresh locations list to ensure accurate sync
      try {
        const locRes = await API.locations.list();
        if (locRes.success) {
          state.savedLocations = locRes.data;
        }
      } catch (e) {
        console.error(e);
      }

      citySelect.innerHTML = `<option value="">Select city...</option>` +
        state.savedLocations.map(loc => `<option value="${loc.name}" data-lat="${loc.lat}" data-lon="${loc.lon}">${loc.name}, ${loc.country}</option>`).join("");
    }

    // Bind rule submit action
    if (alertForm) {
      alertForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const optionSelected = citySelect.options[citySelect.selectedIndex];
        if (!optionSelected || !optionSelected.value) {
          showToast("Please choose a target location", "error");
          return;
        }

        const cityName = optionSelected.value;
        const lat = parseFloat(optionSelected.getAttribute("data-lat"));
        const lon = parseFloat(optionSelected.getAttribute("data-lon"));
        const metric = document.getElementById("alert-metric-select").value;
        const condition = document.getElementById("alert-condition-select").value;
        const value = parseFloat(document.getElementById("alert-value-input").value);

        try {
          const saveRes = await API.alerts.save(cityName, lat, lon, metric, condition, value);
          if (saveRes.success) {
            showToast(`Watch rule for ${cityName} added!`);
            alertForm.reset();
            await fetchAlerts();
          }
        } catch (err) {
          console.error(err);
        }
      });
    }

    // Expose delete utility
    window.deleteAlertRule = async (id) => {
      try {
        const res = await API.alerts.delete(id);
        if (res.success) {
          showToast("Alert threshold rule deleted.");
          await fetchAlerts();
        }
      } catch (e) {
        console.error(e);
      }
    };

    // Load initial list
    await fetchAlerts();
  }
};
