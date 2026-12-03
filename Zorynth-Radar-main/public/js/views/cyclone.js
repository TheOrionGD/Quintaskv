import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "cyclone")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `Storm Tracking - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header class="flex justify-between items-start">
              <div>
                <span class="font-label-mono text-[10px] text-error tracking-widest uppercase block mb-1">Alert Subsystems Active</span>
                <h2 class="font-headline-md text-headline-md text-on-background">Cyclone & Storm Tracking</h2>
                <p class="text-body-md text-on-surface-variant">Real-time path forecasting, vortex patterns, and convective system alerts.</p>
              </div>
              <div class="px-4 py-1.5 rounded-full bg-error-container/20 border border-error/30 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-error animate-pulse"></span>
                <span class="font-label-mono text-error text-[10px]">LIVE STORM FEED</span>
              </div>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              <!-- Indicators -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <!-- Velocity Card -->
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">STORM VELOCITY</span>
                    <span class="material-symbols-outlined text-error text-xl animate-spin-slow">cyclone</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-error font-bold">140 km/h</span>
                    <span class="text-xs text-outline">Category 2</span>
                  </div>
                </div>

                <!-- Intensity / Vortex Card -->
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">VORTEX SCALE</span>
                    <span class="material-symbols-outlined text-secondary text-xl">storm</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-secondary font-bold">VORTEX 4</span>
                    <span class="text-xs text-outline">Extreme Rotation</span>
                  </div>
                </div>
              </div>

              <!-- Map Pathway Tracker -->
              <div class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                <div class="absolute inset-0 z-0">
                  <img class="w-full h-full object-cover opacity-20 mix-blend-screen" alt="Satellite Cyclone radar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVuhhnzpYxhWZ_fv7azw5Z7yvBf5IPcx8bBhiRl8j7HqDV0p0XK0T4DzNRJM7AKvrUZhUe8jLKD1T0Ij1gLU3b9Qqej4xLwd7I8s2z7o799fe8uTdh72FcDle0CDpzXtSejKIlG7T7FX6mqhw2fnz8sQb29JTwUbp2yIM4YF6Hs5qFjhI8KadIvNawa1Tsg4z5gIy1dmeYNH3PLlOojPPxcw1B6_Nu2kENNLqBtfthYc0LKcVdVXY60llq2UUj7vBRq0ueRhpdlb4p"/>
                </div>

                <div class="relative z-10 space-y-4">
                  <h3 class="font-headline-sm text-headline-sm">Storm Center Coordinates</h3>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div class="p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">CENTER PRESSURE</span>
                      <span class="font-bold text-sm text-on-surface">978 hPa</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">BEARING</span>
                      <span class="font-bold text-sm text-on-surface">284° WNW</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">EYE DIAMETER</span>
                      <span class="font-bold text-sm text-on-surface">24 km</span>
                    </div>
                    <div class="font-body-md p-3 bg-surface-container rounded-xl">
                      <span class="font-label-mono text-[9px] text-outline block">STATUS</span>
                      <span class="text-error font-bold text-sm uppercase">CONVECTIVE</span>
                    </div>
                  </div>
                </div>

                <div class="relative z-10 mt-8 pt-4 border-t border-outline-variant/30 flex justify-between items-center text-xs">
                  <span class="text-outline">Predictive modeling using local pressure variables.</span>
                  <span class="font-label-caps text-error font-bold">SYSTEM ACTIVE</span>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Storm Tracker</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="flex justify-between items-center">
          <div class="space-y-1">
            <h2 class="font-headline-sm text-headline-sm text-on-background">Cyclone Path Tracking</h2>
            <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
          </div>
          <div class="px-3 py-1 rounded-full bg-error-container/20 border border-error/30 flex items-center gap-1.5 animate-pulse">
            <span class="w-1.5 h-1.5 rounded-full bg-error"></span>
            <span class="font-label-mono text-error text-[8px] uppercase font-bold">LIVE FEED</span>
          </div>
        </div>

        <div class="space-y-4">
          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">STORM VELOCITY</span>
              <span class="font-headline-sm text-headline-md text-error font-bold">140 km/h</span>
            </div>
            <span class="material-symbols-outlined text-error text-3xl animate-spin-slow">cyclone</span>
          </div>

          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">ROTATION INTENSITY</span>
              <span class="font-headline-sm text-headline-md text-secondary font-bold">VORTEX 4</span>
            </div>
            <span class="material-symbols-outlined text-secondary text-3xl">storm</span>
          </div>

          <!-- Cyclone Details -->
          <div class="glass-panel p-6 rounded-2xl space-y-4">
            <h3 class="font-bold text-sm text-on-surface">Predictive Variables</h3>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2">
              <span class="text-xs text-on-surface-variant">Center Pressure</span>
              <span class="font-bold text-xs text-on-surface">978 hPa</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/20 pb-2">
              <span class="text-xs text-on-surface-variant">Compass Bearing</span>
              <span class="font-bold text-xs text-on-surface">284° WNW</span>
            </div>
            <div class="flex justify-between">
              <span class="text-xs text-on-surface-variant">Eye Diameter</span>
              <span class="font-bold text-xs text-on-surface">24 km</span>
            </div>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "cyclone")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);
    showToast("Vortex storm pathway calculations active.", "info");
  }
};
