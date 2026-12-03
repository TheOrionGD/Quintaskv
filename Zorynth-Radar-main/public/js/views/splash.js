export default {
  desktopTemplate(state) {
    return `
      <div class="h-screen w-full flex flex-col justify-between bg-surface-container-lowest text-on-surface font-body-md overflow-hidden relative selection:bg-primary-container selection:text-on-primary-container">
        <!-- Structural AppBar placeholder -->
        <header class="opacity-0 pointer-events-none h-touch-target"></header>
        
        <!-- Main Splash Content: Bento Grid layout for visual interest even on splash -->
        <main class="flex-grow flex flex-col items-center justify-center px-container-padding relative">
          <!-- Subtle Ambient Background Element -->
          <div class="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
            <div class="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary rounded-full blur-[160px]"></div>
            <div class="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-tertiary-container rounded-full blur-[140px]"></div>
          </div>
          
          <!-- Central Branding Cluster -->
          <div class="z-10 flex flex-col items-center text-center max-w-md w-full">
            <!-- Circular G Icon (Brand Identity) -->
            <div class="mb-8 relative">
              <div class="w-24 h-24 rounded-full border-4 border-primary flex items-center justify-center bg-surface-container-lowest shadow-lg">
                <span class="material-symbols-outlined text-primary text-[48px] font-bold">cloud</span>
                <div class="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-brand-orange border-2 border-white flex items-center justify-center shadow-sm">
                  <span class="text-white font-bold text-xs">G</span>
                </div>
              </div>
            </div>
            
            <!-- Wordmark -->
            <h1 class="font-headline-md text-headline-md text-primary mb-2 flex items-center tracking-tight">
              Zorynth-Radar
            </h1>
            
            <!-- Loading Indicator Text -->
            <p class="font-body-md text-body-md text-outline mb-10 h-6 transition-opacity duration-300" id="splash-loading-text">
              Retrieving meteorological forecasts...
            </p>
            
            <!-- Signature Orange Progress Bar -->
            <div class="w-64 h-1.5 bg-surface-container-high rounded-full overflow-hidden shadow-inner relative">
              <div class="absolute top-0 left-0 h-full bg-brand-orange animate-progress rounded-full shadow-[0_0_8px_rgba(245,166,35,0.4)]"></div>
            </div>
            
            <!-- High-fidelity aesthetic detail -->
            <div class="mt-4 flex gap-4">
              <div class="flex items-center gap-2 opacity-40">
                <span class="material-symbols-outlined text-xs">satellite_alt</span>
                <span class="font-label-caps text-[10px] metadata-line">SAT-SYNC</span>
              </div>
              <div class="flex items-center gap-2 opacity-40 border-l border-outline-variant pl-4">
                <span class="material-symbols-outlined text-xs">security</span>
                <span class="font-label-caps text-[10px] metadata-line">ENCRYPTED</span>
              </div>
            </div>
          </div>
        </main>
        
        <!-- Professional Metadata Footer -->
        <footer class="pb-12 px-container-padding z-10">
          <div class="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 opacity-60">
            <div class="flex flex-col items-center md:items-start">
              <span class="font-label-caps text-label-caps text-outline uppercase metadata-line">DEVELOPMENT DATE</span>
              <span class="font-body-md text-body-md font-bold text-on-surface-variant">SEP 7, 2024</span>
            </div>
            <div class="hidden md:block h-8 w-px bg-outline-variant"></div>
            <div class="flex flex-col items-center">
              <span class="font-label-caps text-label-caps text-outline uppercase metadata-line">DEVELOPED FOR</span>
              <span class="font-body-md text-body-md font-bold text-on-surface-variant">WEB DEVELOPMENT & APPLICATION</span>
            </div>
            <div class="hidden md:block h-8 w-px bg-outline-variant"></div>
            <div class="flex flex-col items-center md:items-end">
              <span class="font-label-caps text-label-caps text-outline uppercase metadata-line">INTERNSHIP ON</span>
              <span class="font-body-md text-body-md font-bold text-on-surface-variant">PRODIGY INFOTECH</span>
            </div>
          </div>
        </footer>
      </div>
    `;
  },

  mobileTemplate(state) {
    return `
      <div class="h-screen w-full flex flex-col justify-between bg-surface-container-lowest text-on-surface font-body-md overflow-hidden relative selection:bg-primary-container selection:text-on-primary-container flex-grow items-center justify-center">
        <main class="flex flex-col items-center justify-center text-center px-container-padding fade-in mt-auto">
          <!-- Logo Area -->
          <div class="mb-8 p-4 bg-white rounded-3xl shadow-sm">
            <img alt="Zorynth-Radar Logo" class="w-24 h-24 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAXiBKB-Q9-SvfW69iLSx1ewlApq27X1_rFIvBF3K4wxFpuPC6eluoQI4HzN54kf_gLzkf6qwnIJWEO0ddtHcT90YthE1uQhYQRbc4zTstsjUHOeJZXJXvDgeePLERhVezsDzKDRn9goHnspfb4f7eWSprmqh54g3dyBpRQ8wdwIglOUUfXG1QOjhymFmWigxqz_5CcoFCgMDMfmCmv5Ejmx_ZAD5wCp2U3l31mQzBKkxyq2_KKoNxf0xG4lFcom2APfgRfhw-bZqK"/>
          </div>
          
          <!-- Brand Typography -->
          <h1 class="font-headline-md text-headline-md text-primary mb-2">
            Zorynth-Radar
          </h1>
          <p class="font-body-md text-body-md text-outline mb-6" id="splash-loading-text">
            Retrieving meteorological forecasts...
          </p>
          
          <!-- Progress Indicator -->
          <div class="loader-progress-container">
            <div class="loader-progress-fill" id="mobile-progress-bar"></div>
          </div>
        </main>
        
        <!-- Footer Meta Data -->
        <footer class="mt-auto mb-12 w-full flex flex-col items-center gap-1 px-container-padding text-outline">
          <p class="font-label-caps text-[10px] tracking-wider uppercase opacity-80">
            Development Date: <span class="font-bold text-on-surface-variant">Sep 7, 2024</span>
          </p>
          <p class="font-label-caps text-[10px] tracking-wider uppercase opacity-80">
            Developed for: <span class="font-bold text-on-surface-variant">WEB DEVELOPMENT & APPLICATION</span>
          </p>
          <p class="font-label-caps text-[10px] tracking-wider uppercase opacity-80">
            Internship on: <span class="font-bold text-on-surface-variant">PRODIGY INFOTECH</span>
          </p>
        </footer>
      </div>
    `;
  },
  
  async init(state, params, breakpoint) {
    const loadingPhrases = [
      "Retrieving meteorological forecasts...",
      "Calibrating atmospheric sensors...",
      "Synchronizing satellite telemetry...",
      "Processing radar data arrays...",
      "Finalizing visualization layer..."
    ];
    
    const loadingText = document.getElementById('splash-loading-text');
    let index = 0;
    
    const phraseInterval = setInterval(() => {
      if (!loadingText) return;
      loadingText.style.opacity = '0';
      setTimeout(() => {
        if (!loadingText) return;
        index = (index + 1) % loadingPhrases.length;
        loadingText.textContent = loadingPhrases[index];
        loadingText.style.opacity = '1';
      }, 300);
    }, 1200); // Rotate phrases relatively fast for 5 seconds duration
    
    let width = 45;
    const progressInterval = setInterval(() => {
      const progress = document.getElementById('mobile-progress-bar');
      if (progress && width < 90) {
        width += Math.random() * 5;
        progress.style.width = width + '%';
      }
    }, 300);

    const handleMouseMove = (e) => {
      const bgElement = document.querySelector('.absolute.inset-0.z-0');
      if (bgElement) {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        bgElement.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };

    if (breakpoint === "desktop") {
      document.addEventListener('mousemove', handleMouseMove);
    }
    
    // Store timer on state so it doesn't leak or run twice
    setTimeout(async () => {
      clearInterval(phraseInterval);
      clearInterval(progressInterval);
      if (breakpoint === "desktop") {
        document.removeEventListener('mousemove', handleMouseMove);
      }
      
      const { default: router } = await import("../router.js");
      router.navigate("/landing");
    }, 5000);
  }
};
