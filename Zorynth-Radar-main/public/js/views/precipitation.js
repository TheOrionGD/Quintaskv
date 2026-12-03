import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "precipitation")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `Precipitation Partition - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <span class="font-label-mono text-[10px] text-primary tracking-widest uppercase block mb-1">Telemetry Metrics</span>
              <h2 class="font-headline-md text-headline-md text-on-background">Precision Precipitation Mapping</h2>
              <p class="text-body-md text-outline">Real-time precipitation partition, dew points, and atmospheric humidity ratios.</p>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              <!-- Humidity & Dew Point stats -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex items-center justify-between mb-4">
                    <span class="font-label-caps text-outline text-[10px]">CURRENT HUMIDITY</span>
                    <span class="material-symbols-outlined text-primary text-xl">humidity_percentage</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">82%</span>
                    <span class="text-sm text-outline">Relative</span>
                  </div>
                  <div class="mt-4 h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div class="h-full bg-primary rounded-full" style="width: 82%"></div>
                  </div>
                </div>

                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex items-center justify-between mb-4">
                    <span class="font-label-caps text-outline text-[10px]">DEW POINT TARGET</span>
                    <span class="material-symbols-outlined text-primary text-xl">water_drop</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">14°C</span>
                    <span class="text-sm text-outline">Atmospheric</span>
                  </div>
                  <p class="text-[11px] text-on-surface-variant mt-4">Condensation will form on surfaces below this threshold temperature.</p>
                </div>
              </div>

              <!-- Interactive Partition Details -->
              <div class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                <h3 class="font-headline-sm text-headline-sm mb-4">Precipitation Phases Analysis</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div class="p-4 bg-surface-container rounded-xl">
                    <span class="font-label-mono text-[9px] text-outline block mb-1">RAIN RATIO</span>
                    <span class="font-bold text-lg text-on-surface">94.5%</span>
                  </div>
                  <div class="p-4 bg-surface-container rounded-xl">
                    <span class="font-label-mono text-[9px] text-outline block mb-1">SNOW PROBABILITY</span>
                    <span class="font-bold text-lg text-on-surface">0.0%</span>
                  </div>
                  <div class="p-4 bg-surface-container rounded-xl">
                    <span class="font-label-mono text-[9px] text-outline block mb-1">FROZEN HAIL VALUE</span>
                    <span class="font-bold text-lg text-on-surface">5.5%</span>
                  </div>
                </div>

                <!-- Live simulation graph placeholder -->
                <div class="h-48 bg-surface-container rounded-xl border border-outline-variant/20 p-4 relative overflow-hidden flex items-end">
                  <div class="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
                  <svg class="w-full h-full overflow-visible" viewBox="0 0 800 200">
                    <path d="M 0 160 Q 200 80 400 120 T 800 60 L 800 200 L 0 200 Z" fill="url(#precipGradient)" opacity="0.15"></path>
                    <path d="M 0 160 Q 200 80 400 120 T 800 60" fill="none" stroke="#00617a" stroke-width="3"></path>
                    <defs>
                      <linearGradient id="precipGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#00617a;stop-opacity:1"></stop>
                        <stop offset="100%" style="stop-color:#00617a;stop-opacity:0"></stop>
                      </linearGradient>
                    </defs>
                  </svg>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Precipitation</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="space-y-1">
          <h2 class="font-headline-sm text-headline-sm text-on-background">Precipitation Partition</h2>
          <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
        </div>

        <div class="space-y-4">
          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">HUMIDITY</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">82%</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">humidity_percentage</span>
          </div>

          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">DEW POINT</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">14°C</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">water_drop</span>
          </div>

          <!-- Phase details -->
          <div class="glass-panel p-6 rounded-2xl space-y-4">
            <h3 class="font-bold text-sm text-on-surface">Phase Probabilities</h3>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2">
              <span class="text-xs text-on-surface-variant">Rain Index</span>
              <span class="font-bold text-xs">94.5%</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2">
              <span class="text-xs text-on-surface-variant">Hail Index</span>
              <span class="font-bold text-xs">5.5%</span>
            </div>
            <div class="flex justify-between">
              <span class="text-xs text-on-surface-variant">Snow Index</span>
              <span class="font-bold text-xs">0.0%</span>
            </div>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "precipitation")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);
    showToast("Precision precipitation model active.");
  }
};
