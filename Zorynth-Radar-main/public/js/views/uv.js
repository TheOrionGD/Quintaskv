import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "uv")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `UV Analysis - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <span class="font-label-mono text-[10px] text-primary tracking-widest uppercase block mb-1">Solar Telemetry</span>
              <h2 class="font-headline-md text-headline-md text-on-background">UV Analytics</h2>
              <p class="text-body-md text-on-surface-variant">Real-time solar radiation monitoring and skin-exposure risk indices.</p>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              <!-- UV Stats -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">SOLAR INDEX</span>
                    <span class="material-symbols-outlined text-primary text-xl">brightness_high</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">6.5</span>
                    <span class="text-xs text-outline font-bold uppercase text-secondary">MODERATE UV</span>
                  </div>
                </div>

                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">EXPOSURE LIMIT</span>
                    <span class="material-symbols-outlined text-primary text-xl">timer</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">30 Mins</span>
                    <span class="text-xs text-outline">Safe Window</span>
                  </div>
                </div>
              </div>

              <!-- Gauge Visualizer -->
              <div class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                <div class="flex-grow flex items-center justify-center py-6">
                  <div class="relative w-36 h-24 flex items-center justify-center">
                    <svg class="w-32 h-20" viewBox="0 0 100 60">
                      <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#dfe3e7" stroke-width="8" stroke-linecap="round"></path>
                      <path d="M 10 50 A 40 40 0 0 1 90 50" id="widget-uv-gauge" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="126" stroke-dashoffset="58" class="text-primary solar-glow" style="transition: stroke-dashoffset 0.8s ease-in-out;"></path>
                      <text x="50" y="45" id="widget-uv-value" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="16" font-weight="bold" fill="currentColor">6.5</text>
                      <text x="50" y="58" id="widget-uv-level" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="currentColor" opacity="0.6">MODERATE UV</text>
                    </svg>
                  </div>
                </div>

                <div class="mt-4 pt-4 border-t border-outline-variant/30 text-xs text-outline flex justify-between items-center">
                  <span>Radiation levels calculated live using local atmospheric density models.</span>
                  <span class="font-label-caps text-primary font-bold">STABLE</span>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">UV Index</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="space-y-1">
          <h2 class="font-headline-sm text-headline-sm text-on-background">UV Analytics</h2>
          <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
        </div>

        <div class="space-y-4">
          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">SOLAR INDEX</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">6.5</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">brightness_high</span>
          </div>

          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">EXPOSURE LIMIT</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">30 Mins</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">timer</span>
          </div>

          <!-- Gauge Dial -->
          <div class="glass-panel p-6 rounded-2xl flex flex-col items-center gap-4">
            <h3 class="font-bold text-sm text-on-surface w-full text-left">Solar Radiation Gauge</h3>
            <div class="relative w-24 h-16 flex items-center justify-center">
              <svg class="w-24 h-16" viewBox="0 0 100 60">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#dfe3e7" stroke-width="8" stroke-linecap="round"></path>
                <path d="M 10 50 A 40 40 0 0 1 90 50" id="widget-uv-gauge" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="126" stroke-dashoffset="58" class="text-primary solar-glow" style="transition: stroke-dashoffset 0.8s ease-in-out;"></path>
                <text x="50" y="45" id="widget-uv-value" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="16" font-weight="bold" fill="currentColor">6.5</text>
                <text x="50" y="58" id="widget-uv-level" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="currentColor" opacity="0.6">MODERATE UV</text>
              </svg>
            </div>
            <p class="text-center text-xs text-on-surface-variant leading-relaxed">Real-time solar radiation monitoring and skin-exposure risk indices.</p>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "uv")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);
    showToast("Solar radiation values active.");
  }
};
