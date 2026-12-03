import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "intelligence")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `Climate Intelligence - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header class="flex justify-between items-start">
              <div>
                <span class="font-label-mono text-[10px] text-primary tracking-widest uppercase block mb-1">Terrestrial Operations</span>
                <h2 class="font-headline-md text-headline-md text-on-background">Hyper-Local Climate Intelligence</h2>
                <p class="text-body-md text-on-surface-variant">IoT Weather Grid station tracking providing minute-by-minute atmospheric telemetry updates.</p>
              </div>
              <div class="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse sensor-glow"></span>
                <span class="font-label-mono text-primary text-[10px] uppercase font-bold">STATION WX-09 ACTIVE</span>
              </div>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              <!-- Sensors indicators -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <!-- Temperature Card -->
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">WX-09 TEMPERATURE</span>
                    <span class="material-symbols-outlined text-primary text-xl">device_thermostat</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold" id="widget-iot-temp">24.5°C</span>
                    <span class="text-xs text-outline">Real-time</span>
                  </div>
                </div>

                <!-- Humidity Card -->
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">WX-09 HUMIDITY</span>
                    <span class="material-symbols-outlined text-primary text-xl">airwave</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold" id="widget-iot-humidity">58%</span>
                    <span class="text-xs text-outline">Nominal</span>
                  </div>
                </div>
              </div>

              <!-- Main Station Card -->
              <div class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                <div class="absolute inset-0 z-0">
                  <img class="w-full h-full object-cover opacity-15" alt="Weather sensor station hardware layout" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdxB0ebPR3WFHkK19T-7UnWqJUrV9s4KcLfgz4yZGoe9oSdPO1OLLvaZuA9H7lG3UyaLAEVo7h3Yp2nj5IPHG26BlISubV4QpE6Jy553gdeIEzdtlQOvi5Oy2OI135ONcZNaKFVGfkW5e74EDfAodrtx2cvkZZ1IUgyrdXMpQh60hAzCuEE3fiPo5Mpo_mINd0MvGEnjbQoUTY7xSysE7SB-Wks9cn0s-6s29sWRcrzqaPKS4PYoHT4Uraaw8PYXtj17ucwLFZ9im4"/>
                </div>

                <div class="relative z-10 space-y-4">
                  <h3 class="font-headline-sm text-headline-sm">Terrestrial Grid Variables</h3>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div class="p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">AIR PRESSURE</span>
                      <span class="font-bold text-sm text-on-surface">1013.2 hPa</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">STATION LATENCY</span>
                      <span class="font-bold text-sm text-on-surface">1.2ms</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">BATTERY POWER</span>
                      <span class="font-bold text-sm text-on-surface">94.8%</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">SIGNAL STRENGTH</span>
                      <span class="text-primary font-bold text-sm uppercase">STABLE</span>
                    </div>
                  </div>
                </div>

                <div class="relative z-10 mt-8 pt-4 border-t border-outline-variant/30 flex justify-between items-center text-xs">
                  <span class="text-outline">IoT Weather Grid: Aggregated terrestrial data indexes at the station level.</span>
                  <span class="font-label-caps text-primary font-bold">GRID SYNCED</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">Grid Intel</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="flex justify-between items-center">
          <div class="space-y-1">
            <h2 class="font-headline-sm text-headline-sm text-on-background">Climate Intelligence</h2>
            <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
          </div>
          <div class="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-1.5 animate-pulse">
            <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            <span class="font-label-mono text-primary text-[8px] uppercase font-bold">WX-09 ACTIVE</span>
          </div>
        </div>

        <div class="space-y-4">
          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">WX-09 TEMP</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold" id="widget-iot-temp">24.5°C</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">device_thermostat</span>
          </div>

          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">WX-09 HUMIDITY</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold" id="widget-iot-humidity">58%</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">airwave</span>
          </div>

          <!-- Network details -->
          <div class="glass-panel p-6 rounded-2xl space-y-4">
            <h3 class="font-bold text-sm text-on-surface">Terrestrial Updates</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Aggregated terrestrial data indexes providing minute-by-minute atmospheric updates at the station level.</p>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2 pt-2">
              <span class="text-xs text-on-surface-variant">Air Pressure</span>
              <span class="font-bold text-xs text-on-surface">1013.2 hPa</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2">
              <span class="text-xs text-on-surface-variant">Grid Latency</span>
              <span class="font-bold text-xs text-on-surface">1.2ms</span>
            </div>
            <div class="flex justify-between">
              <span class="text-xs text-on-surface-variant">Battery Level</span>
              <span class="font-bold text-xs text-on-surface">94.8%</span>
            </div>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "intelligence")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);
    showToast("Climate intelligence data synchronizing.", "info");

    const tempEl = document.getElementById("widget-iot-temp");
    const humEl = document.getElementById("widget-iot-humidity");

    if (tempEl && humEl) {
      let currentTemp = 24.5;
      let currentHum = 58;
      const interval = setInterval(() => {
        if (!document.getElementById("widget-iot-temp")) {
          clearInterval(interval);
          return;
        }
        currentTemp += (Math.random() - 0.5) * 0.2;
        currentHum += Math.floor((Math.random() - 0.5) * 2);
        tempEl.textContent = `${currentTemp.toFixed(1)}°C`;
        humEl.textContent = `${currentHum}%`;
      }, 3000);
    }
  }
};
