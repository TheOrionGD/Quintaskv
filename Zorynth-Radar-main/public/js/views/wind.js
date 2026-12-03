import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const selectedCity = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : { name: "London", country: "GB", lat: 51.51, lon: -0.13 });
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "wind")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, `Wind Vectors - ${selectedCity.name}`)}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <span class="font-label-mono text-[10px] text-primary tracking-widest uppercase block mb-1">Atmospheric Flow</span>
              <h2 class="font-headline-md text-headline-md text-on-background">Wind Vectors Analysis</h2>
              <p class="text-body-md text-on-surface-variant">Real-time flow visualization of cross-continental currents and wind streams.</p>
            </header>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-card-gap">
              <!-- Wind stats -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">WIND VECTOR SPEED</span>
                    <span class="material-symbols-outlined text-primary text-xl">air</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">18.4 km/h</span>
                    <span class="text-xs text-outline">Active flow</span>
                  </div>
                </div>

                <div class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-label-caps text-outline text-[10px]">VECTOR HEADING</span>
                    <span class="material-symbols-outlined text-primary text-xl">navigation</span>
                  </div>
                  <div class="flex items-baseline gap-2">
                    <span class="font-display-lg text-display-lg-mobile lg:text-headline-lg text-primary font-bold">220° SW</span>
                    <span class="text-xs text-outline">Southwesterly</span>
                  </div>
                </div>
              </div>

              <!-- Compass Vector Visualizer -->
              <div class="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                <div class="flex-grow flex items-center justify-center py-6">
                  <div class="relative w-36 h-36 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-inner overflow-hidden">
                    <svg class="w-28 h-28" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-dasharray="2 4" class="text-primary/30"></circle>
                      <path d="M 50 10 L 40 45 L 50 38 L 60 45 Z" fill="currentColor" class="text-primary needle-anim"></path>
                      <circle cx="50" cy="50" r="4" fill="currentColor" class="text-primary"></circle>
                    </svg>
                  </div>
                </div>

                <div class="mt-4 pt-4 border-t border-outline-variant/30 text-xs text-outline flex justify-between items-center">
                  <span>Dynamic vector monitoring mapping pressure variables.</span>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Wind Vectors</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <div class="space-y-1">
          <h2 class="font-headline-sm text-headline-sm text-on-background">Wind Vectors</h2>
          <p class="text-xs text-outline">${selectedCity.name}, ${selectedCity.country}</p>
        </div>

        <div class="space-y-4">
          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">WIND VECTOR SPEED</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">18.4 km/h</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">air</span>
          </div>

          <div class="glass-panel p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span class="font-label-caps text-outline text-[9px] block">VECTOR HEADING</span>
              <span class="font-headline-sm text-headline-md text-primary font-bold">220° SW</span>
            </div>
            <span class="material-symbols-outlined text-primary text-3xl">navigation</span>
          </div>

          <!-- Flow Compass -->
          <div class="glass-panel p-6 rounded-2xl flex flex-col items-center gap-4">
            <h3 class="font-bold text-sm text-on-surface w-full text-left">Current Heading Flow</h3>
            <div class="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-inner overflow-hidden">
              <svg class="w-20 h-20" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-dasharray="2 4" class="text-primary/30"></circle>
                <path d="M 50 10 L 40 45 L 50 38 L 60 45 Z" fill="currentColor" class="text-primary needle-anim"></path>
                <circle cx="50" cy="50" r="4" fill="currentColor" class="text-primary"></circle>
              </svg>
            </div>
            <p class="text-center text-xs text-on-surface-variant leading-relaxed">Real-time flow visualization of currents and wind streams.</p>
          </div>
        </div>
      </main>
      
      ${bottomNavTemplate(state, "wind")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);
    showToast("Wind vector compass overlays updated.");
  }
};
