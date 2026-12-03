let animationFrameId = null;
let shaderFrameId = null;
let scrollListener = null;
let mouseMoveListener = null;
let cursorListener = null;
let resizeListener = null;
let activeWeather = "sunny";
let localAppState = null;

function cleanup() {
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  if (shaderFrameId) cancelAnimationFrame(shaderFrameId);
  if (scrollListener) window.removeEventListener('scroll', scrollListener);
  if (mouseMoveListener) window.removeEventListener('mousemove', mouseMoveListener);
  if (cursorListener) document.removeEventListener('mousemove', cursorListener);
  if (resizeListener) window.removeEventListener('resize', resizeListener);

  // Restore HTML class to the user session theme
  const html = document.documentElement;
  const userTheme = localAppState?.user?.settings?.theme || "light";
  if (userTheme === "dark") {
    html.classList.add("dark");
    html.classList.remove("light");
  } else {
    html.classList.add("light");
    html.classList.remove("dark");
  }
}

export default {
  desktopTemplate(state) {
    return `
      <div id="landing-wrapper" class="font-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen relative text-on-surface bg-gradient-to-b from-[#0a0a0f] to-[#020203] weather-theme-sunny">
        <div class="custom-cursor hidden lg:block" id="cursor"></div>
        
        <!-- Top Navigation -->
        <nav class="fixed top-0 w-full z-50 backdrop-blur-md bg-surface/10 flex justify-between items-center px-gutter py-4 transition-all duration-500 border-b border-white/5" id="top-nav">
          <div class="flex items-center gap-12">
            <span class="font-display-lg text-headline-md tracking-tighter text-primary brightness-150 transition-all duration-500">ZORYNTH-RADAR</span>
            <div class="hidden lg:flex items-center gap-6 bg-surface-container/20 backdrop-blur-md px-6 py-2.5 rounded-full border border-outline-variant/20 shadow-lg">
              <a class="font-label-mono text-label-mono text-primary transition-colors hover:text-primary-container" href="#/dashboard">FORECAST</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant transition-colors hover:text-primary-container" href="#/search">WEATHER RADAR</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant transition-colors hover:text-primary-container" href="#/vault">DATA VAULT</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant transition-colors hover:text-primary-container" href="#/alerts">ALERTS</a>
            </div>
          </div>
          <div class="flex items-center gap-6">
            <a href="#/login" class="px-6 py-2 rounded-full border border-primary/30 text-xs font-label-mono text-primary hover:bg-primary/10 transition-colors uppercase tracking-wider">Access Console</a>
          </div>
        </nav>

        <!-- Hero Section -->
        <main class="relative w-full min-h-screen lg:h-screen flex items-center overflow-hidden py-16 lg:py-0">
          <!-- Background Video -->
          <div class="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-0 overflow-hidden" style="display:block;">
            <video autoplay loop muted playsinline class="w-full h-full object-contain">
              <source src="https://res.cloudinary.com/dhpwd7uta/video/upload/v1781277769/RADAR_jdobje.mp4" type="video/mp4" />
            </video>
          </div>
          
          <div class="relative z-10 w-full max-w-container-max mx-auto px-gutter py-20 lg:py-0">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <!-- Left Column: Core Aerospace inspired left-aligned text & controls -->
              <div class="col-span-12 lg:col-span-7 flex flex-col items-start text-left parallax-layer" data-depth="0.05">
                
                <!-- Subtitle with custom line prefix -->
                <div class="flex items-center gap-3 mb-6">
                  <div class="w-8 h-[2px] bg-primary"></div>
                  <span class="font-label-mono text-label-mono text-primary tracking-[0.2em] uppercase">Meteorological Intelligence Console</span>
                </div>
                
                <!-- Headline -->
                <h1 class="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface leading-tight mb-6 max-w-2xl">
                  Building <span class="text-primary italic transition-all duration-500">weather</span> models that venture beyond
                </h1>
                
                <!-- Description -->
                <p class="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl">
                  Advanced meteorological team engineering high-precision telemetry systems, hyper-local climate grids, and predictive storm vulnerability tracking.
                </p>
                
                <!-- Weather state morph controls (left-aligned) -->
                <div class="mb-8 flex flex-wrap gap-2.5 bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 z-30 relative shadow-lg">
                  <button class="weather-btn active px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="sunny">
                    <span class="material-symbols-outlined text-[14px]">wb_sunny</span>SUNNY
                  </button>
                  <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="rainy">
                    <span class="material-symbols-outlined text-[14px]">rainy</span>RAINY
                  </button>
                  <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="stormy">
                    <span class="material-symbols-outlined text-[14px]">thunderstorm</span>STORMY
                  </button>
                  <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="snowy">
                    <span class="material-symbols-outlined text-[14px]">ac_unit</span>SNOWY
                  </button>
                </div>
                
                <!-- Action Buttons (side-by-side, left-aligned) -->
                <div class="flex flex-wrap gap-4 mb-12 z-20 relative">
                  <a href="#/login" class="px-8 py-4 rounded-full bg-primary-container text-on-primary-container font-headline-sm text-body-md flex items-center gap-2.5 glow-pulse hover:scale-105 transition-transform duration-300">
                    <span class="material-symbols-outlined text-xl">explore</span>
                    Start Estimator
                  </a>
                  <a href="#/login" class="px-8 py-4 rounded-full border border-white/20 backdrop-blur-xl hover:bg-white/5 transition-all duration-300 font-headline-sm text-body-md flex items-center gap-1">
                    Explore Forecast <span class="material-symbols-outlined text-sm">chevron_right</span>
                  </a>
                </div>
                
                <!-- Open Source Acknowledgment Section -->
                <div class="flex flex-col items-start gap-3 mt-4">
                  <span class="font-label-mono text-[10px] text-outline tracking-wider uppercase">Powered by Open Source Technology:</span>
                  <div class="flex flex-wrap gap-3">
                    <span class="px-3 py-1.5 rounded bg-surface-container/30 border border-outline-variant/30 text-[10px] font-label-mono text-on-surface-variant flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>Three.js</span>
                    <span class="px-3 py-1.5 rounded bg-surface-container/30 border border-outline-variant/30 text-[10px] font-label-mono text-on-surface-variant flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>Tailwind CSS</span>
                    <span class="px-3 py-1.5 rounded bg-surface-container/30 border border-outline-variant/30 text-[10px] font-label-mono text-on-surface-variant flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>Express.js</span>
                    <span class="px-3 py-1.5 rounded bg-surface-container/30 border border-outline-variant/30 text-[10px] font-label-mono text-on-surface-variant flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>Mongoose</span>
                  </div>
                </div>
                
              </div>
              
              <!-- Right Column: Visualizer on top, Stats cards bottom-right -->
              <div class="col-span-12 lg:col-span-5 flex flex-col items-center lg:items-end gap-8 relative">
                <!-- Three.js Container -->
                <div class="w-full h-[360px] relative flex items-center justify-center bg-radial-gradient">
                  <div class="ambient-blob blob-1"></div><div class="ambient-blob blob-2"></div>
                </div>
                
                <!-- Stats Cards Section (staggered layout matching mockup) -->
                <div class="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
                  <!-- Card 1: Registered Users -->
                  <div class="bg-transparent border border-outline-variant/30 p-6 rounded-2xl flex-1 lg:w-[220px] flex flex-col justify-between hover:scale-105 transition-transform duration-300">
                    <div class="flex items-center justify-between mb-4">
                      <span class="material-symbols-outlined text-primary text-xl">group</span>
                    </div>
                    <div>
                      <span class="block font-label-mono text-[9px] text-outline uppercase tracking-wider">Registered Users</span>
                      <span class="block font-display-lg text-headline-md font-bold text-on-surface my-1">12,400+</span>
                      <span class="block text-[10px] text-on-surface-variant">Registered to the system</span>
                    </div>
                  </div>
                  <!-- Card 2: Active Users -->
                  <div class="bg-transparent border border-outline-variant/30 p-6 rounded-2xl flex-1 lg:w-[220px] flex flex-col justify-between hover:scale-105 transition-transform duration-300">
                    <div class="flex items-center justify-between mb-4">
                      <span class="material-symbols-outlined text-secondary text-xl">online_prediction</span>
                    </div>
                    <div>
                      <span class="block font-label-mono text-[9px] text-outline uppercase tracking-wider">Active Users</span>
                      <span class="block font-display-lg text-headline-md font-bold text-on-surface my-1">1,850+</span>
                      <span class="block text-[10px] text-on-surface-variant">Active in the system</span>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          
          <!-- Scroll Indicator -->
          <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
            <span class="font-label-mono text-[10px]">SCROLL TO EXPLORE</span>
            <div class="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
        </main>

        <!-- Volumetric Transition Section -->
        <section class="relative py-section-gap-lg border-t border-white/5">
          <div class="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-background to-transparent z-10"></div>
          <div class="max-w-container-max mx-auto px-gutter grid grid-cols-12 gap-gutter relative z-20">
            <!-- Rain Droplet Panel -->
            <div class="col-span-12 lg:col-span-5 glass-card p-6 sm:p-8 lg:p-12 rounded-3xl flex flex-col justify-between rain-panel min-h-[500px]">
              <div>
                <span class="material-symbols-outlined text-primary text-5xl mb-6" style="font-variation-settings: 'FILL' 1;">water_drop</span>
                <h2 class="font-headline-md text-headline-md text-on-surface mb-4">Precision Precipitation</h2>
                <p class="font-body-lg text-body-lg text-on-surface-variant">Real-time precipitation mapping with high accuracy. Track precipitation shifts and dew points across city grids.</p>
              </div>
              <div class="mt-12 space-y-4">
                <div class="flex justify-between items-center border-b border-outline-variant/30 pb-4">
                  <span class="font-label-mono opacity-60">HUMIDITY</span>
                  <span class="font-display-lg text-headline-md text-primary">82%</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="font-label-mono opacity-60">DEW POINT</span>
                  <span class="font-display-lg text-headline-md text-primary">14°C</span>
                </div>
              </div>
            </div>
            
            <!-- Rotating Storm Visualization -->
            <div class="col-span-12 lg:col-span-7 glass-card rounded-3xl min-h-[500px] overflow-hidden flex items-center justify-center">
              <div class="absolute inset-0 z-0">
                <img class="w-full h-full object-cover opacity-40 brightness-75 mix-blend-screen" alt="Satellite Cyclone" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVuhhnzpYxhWZ_fv7azw5Z7yvBf5IPcx8bBhiRl8j7HqDV0p0XK0T4DzNRJM7AKvrUZhUe8jLKD1T0Ij1gLU3b9Qqej4xLwd7I8s2z7o799fe8uTdh72FcDle0CDpzXtSejKIlG7T7FX6mqhw2fnz8sQb29JTwUbp2yIM4YF6Hs5qFjhI8KadIvNawa1Tsg4z5gIy1dmeYNH3PLlOojPPxcw1B6_Nu2kENNLqBtfthYc0LKcVdVXY60llq2UUj7vBRq0ueRhpdlb4p"/>
              </div>
              <div class="relative z-10 text-center p-6 sm:p-8 lg:p-12">
                <div class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-error-container/20 border border-error/30 mb-8">
                  <span class="w-2 h-2 rounded-full bg-error animate-pulse"></span>
                  <span class="font-label-mono text-error text-[10px]">LIVE STORM FEED</span>
                </div>
                <h3 class="font-display-lg text-display-lg-mobile lg:text-headline-md text-white">Cyclone & Storm Tracking</h3>
                <p class="text-on-surface-variant max-w-md mx-auto mt-4">Predictive modeling using local pressure variables. Real-time path forecasting and vortex tracking.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Multi-column Grid Features (Bento Grid) -->
        <section class="py-section-gap-lg bg-surface-container-lowest/50 relative overflow-hidden border-t border-white/5">
          <!-- Floating Elements Parallax -->
          <div class="absolute inset-0 pointer-events-none opacity-20">
            <div class="parallax-layer absolute top-20 left-10 w-64 h-64 bg-primary-container rounded-full blur-[120px]" data-depth="0.1"></div>
            <div class="parallax-layer absolute bottom-20 right-10 w-96 h-96 bg-secondary-container rounded-full blur-[150px]" data-depth="0.15"></div>
          </div>
          <div class="max-w-container-max mx-auto px-gutter">
            <div class="mb-24">
              <span class="font-label-mono text-primary mb-4 block">METEOROLOGICAL NETWORK</span>
              <h2 class="font-display-lg text-display-lg-mobile lg:text-display-lg">Hyper-Local Climate Intelligence</h2>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              <!-- Bento Item 1: IoT Weather Grid -->
              <div class="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center min-h-[340px]">
                <div class="w-full md:w-1/2 aspect-video bg-surface-container rounded-2xl overflow-hidden relative border border-white/10 shadow-inner">
                  <img class="w-full h-full object-cover opacity-60" alt="Weather sensor station" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdxB0ebPR3WFHkK19T-7UnWqJUrV9s4KcLfgz4yZGoe9oSdPO1OLLvaZuA9H7lG3UyaLAEVo7h3Yp2nj5IPHG26BlISubV4QpE6Jy553gdeIEzdtlQOvi5Oy2OI135ONcZNaKFVGfkW5e74EDfAodrtx2cvkZZ1IUgyrdXMpQh60hAzCuEE3fiPo5Mpo_mINd0MvGEnjbQoUTY7xSysE7SB-Wks9cn0s-6s29sWRcrzqaPKS4PYoHT4Uraaw8PYXtj17ucwLFZ9im4"/>
                  <!-- Live widget overlay -->
                  <div class="absolute inset-x-0 bottom-0 bg-black/70 backdrop-blur-md p-4 flex justify-between items-center text-white border-t border-white/10">
                    <div class="flex items-center gap-2">
                      <span class="w-2.5 h-2.5 bg-green-500 rounded-full sensor-glow"></span>
                      <span class="font-label-mono text-[10px] tracking-wider uppercase">STATION WX-09 ACTIVE</span>
                    </div>
                    <div class="flex gap-4">
                      <div class="flex flex-col items-end">
                        <span class="text-[9px] opacity-65">TEMP</span>
                        <span class="font-label-mono font-bold text-xs" id="widget-iot-temp">24.5°C</span>
                      </div>
                      <div class="flex flex-col items-end">
                        <span class="text-[9px] opacity-65">HUMIDITY</span>
                        <span class="font-label-mono font-bold text-xs" id="widget-iot-humidity">58%</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="w-full md:w-1/2 text-center md:text-left">
                  <h4 class="font-headline-md text-headline-md mb-4 text-primary transition-all duration-500">IoT Weather Grid</h4>
                  <p class="text-on-surface-variant">Aggregated terrestrial data indexes providing minute-by-minute atmospheric updates at the station level.</p>
                </div>
              </div>
              
              <!-- Bento Item 2: Wind Vectors -->
              <div class="glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between min-h-[340px] group">
                <div class="relative w-20 h-20 mb-4 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-inner overflow-hidden mx-auto md:mx-0">
                  <svg class="w-16 h-16" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-dasharray="2 4" class="text-primary/30"></circle>
                    <path d="M 50 10 L 40 45 L 50 38 L 60 45 Z" fill="currentColor" class="text-primary needle-anim"></path>
                    <circle cx="50" cy="50" r="4" fill="currentColor" class="text-primary"></circle>
                  </svg>
                </div>
                <div class="text-center md:text-left">
                  <h4 class="font-headline-md text-headline-md mb-2 text-primary transition-all duration-500">Wind Vectors</h4>
                  <p class="text-on-surface-variant text-sm">Real-time flow visualization of cross-continental currents and wind streams.</p>
                </div>
              </div>
              
              <!-- Bento Item 3: UV Analytics -->
              <div class="glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between min-h-[340px]">
                <div class="relative w-24 h-16 flex items-center justify-center mb-4 mx-auto md:mx-0">
                  <svg class="w-24 h-16" viewBox="0 0 100 60">
                    <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#dfe3e7" stroke-width="8" stroke-linecap="round"></path>
                    <path d="M 10 50 A 40 40 0 0 1 90 50" id="widget-uv-gauge" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="126" stroke-dashoffset="58" class="text-primary solar-glow" style="transition: stroke-dashoffset 0.8s ease-in-out;"></path>
                    <text x="50" y="45" id="widget-uv-value" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="16" font-weight="bold" fill="currentColor">6.5</text>
                    <text x="50" y="58" id="widget-uv-level" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="currentColor" opacity="0.6">MODERATE UV</text>
                  </svg>
                </div>
                <div class="text-center md:text-left">
                  <h4 class="font-headline-md text-headline-md mb-2 text-primary transition-all duration-500">UV Analytics</h4>
                  <p class="text-on-surface-variant text-sm">Real-time solar radiation monitoring and skin-exposure risk indices.</p>
                </div>
              </div>
              
              <!-- Bento Item 4: Data Vault -->
              <div class="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center min-h-[340px]">
                <div class="absolute inset-0 opacity-5">
                  <img class="w-full h-full object-cover" alt="Climate metrics heat map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-PpCdIVAZ7qNjHFgQRj40AK5L6u0ZvE_Otmu2j5n7aNNiVSaBVKcaeAgQP889owB4rY8NO8vENl0V_yHMrRN73qxK8NIKovUnBmQi2Cs2dNvuc1Yt-SRvbn6C0z_mJrh0lug5CMIMy6sLUCCylg5jPiHRmuKbDycOjzVk20ZOfNeYS1g8Nz7BY6RLfC6AoG_La7zQWpJE5WPxUi7JYnWADjt9dalSL-_87cYNNW4t6WVSWZX7wVujyj9c7gd48tezSriHvnLtc2yY"/>
                </div>
                <!-- Dynamic Data stream widget -->
                <div class="w-full md:w-1/2 z-10 bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-lg text-white font-mono text-[10px] space-y-2 max-h-[160px] overflow-hidden">
                  <div class="flex justify-between border-b border-white/10 pb-1.5 opacity-60">
                    <span>METRIC TYPE</span>
                    <span>VALUE</span>
                    <span>STATUS</span>
                  </div>
                  <div class="flex justify-between text-green-400">
                    <span>SYS_PRESSURE</span>
                    <span>1012 hPa</span>
                    <span>NOMINAL</span>
                  </div>
                  <div class="flex justify-between text-blue-400">
                    <span>PRECIP_INDEX</span>
                    <span>0.04 mm</span>
                    <span>ACTIVE</span>
                  </div>
                  <div class="flex justify-between text-purple-400">
                    <span>DEW_POINT</span>
                    <span>13.8°C</span>
                    <span>STABLE</span>
                  </div>
                  <div class="flex justify-between text-yellow-400">
                    <span>SOLAR_FLUX</span>
                    <span>842 W/m²</span>
                    <span>HIGH</span>
                  </div>
                </div>
                <div class="relative z-10 w-full md:w-1/2 text-center md:text-left">
                  <h4 class="font-headline-md text-headline-md mb-2 text-primary transition-all duration-500">Meteorological Data Vault</h4>
                  <p class="text-on-surface-variant max-w-md">Query saved snapshots and historical weather indexes directly inside your secure local dashboard.</p>
                  <a href="#/login" class="mt-6 text-primary font-label-mono inline-flex items-center gap-2 hover:translate-x-2 transition-transform">
                    LAUNCH DATA VAULT <span class="material-symbols-outlined">chevron_right</span>
                  </a>
                </div>
              </div>
              
            </div>
          </div>
        </section>

        <!-- Floating Ecosystem Testimonials -->
        <section class="py-section-gap-lg relative min-h-[500px] lg:h-[600px] py-12 lg:py-0 flex items-center justify-center overflow-hidden border-t border-white/5">
          <div class="absolute inset-0 pointer-events-none">
            <div class="w-full h-full opacity-30" style="display:block;">
              <canvas id="landing-testimonial-shader-canvas" style="display:block;width:100%;height:100%"></canvas>
            </div>
          </div>
          <div class="relative z-10 w-full flex flex-col items-center">
            <h2 class="font-headline-md text-headline-md mb-16 opacity-50 text-center">Trusted by WeatherScope Operators</h2>
            <div class="w-full overflow-hidden relative">
              <!-- Fade gradient masks at screen edges -->
              <div class="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none hidden md:block"></div>
              <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none hidden md:block"></div>
              
              <!-- Marquee track container -->
              <div class="flex gap-8 px-gutter animate-scroll w-max">
                <!-- Testimonial 1: GIRIJESH R -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Zorynth-Radar's data vault is an absolute game-changer. The speed at which it retrieves and visualizes historic storm data is unmatched."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">GR</div>
                    <div>
                      <span class="block font-bold">Girijesh R</span>
                      <span class="text-xs font-label-mono opacity-50">LEAD SYSTEMS ARCHITECT</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 2: ABDUL RAZEEK A -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The convective threat intelligence and live cyclone tracking features have vastly improved our early warning response times."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">AR</div>
                    <div>
                      <span class="block font-bold">Abdul Razeek A</span>
                      <span class="text-xs font-label-mono opacity-50">RADAR OPERATIONS ENGINEER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 3: ARAVINDHAN K -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The micro-climatic insights and high-fidelity WebGL animations make parsing complex weather datasets intuitive and efficient."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">AK</div>
                    <div>
                      <span class="block font-bold">Aravindhan K</span>
                      <span class="text-xs font-label-mono opacity-50">CLIMATE RESEARCHER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 4: ARJUN S N -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Atmospheric tracking accuracy here is stellar. Relying on local pressure variables has minimized our prediction errors by a huge margin."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">AS</div>
                    <div>
                      <span class="block font-bold">Arjun S N</span>
                      <span class="text-xs font-label-mono opacity-50">DISASTER MANAGEMENT SPECIALIST</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 5: AROCKIA JERISH RAJ M -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The transition between different weather states on the dashboard is seamless. A top-tier UI backed by solid meteorological science."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 font-bold">AJ</div>
                    <div>
                      <span class="block font-bold">Arockia Jerish Raj M</span>
                      <span class="text-xs font-label-mono opacity-50">CHIEF METEOROLOGICAL OFFICER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 6: GRISHNARAYANAN -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Aggregating terrestrial data indexes at the station level provides our grid with unprecedented hyper-local updates."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">GN</div>
                    <div>
                      <span class="block font-bold">Grishnarayanan</span>
                      <span class="text-xs font-label-mono opacity-50">IOT NETWORK ADMINISTRATOR</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 7: HARIHAR R -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Tracking dew points and humidity shifts across urban grids with this level of precision has redefined our study of weather fronts."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold">HR</div>
                    <div>
                      <span class="block font-bold">Harihar R</span>
                      <span class="text-xs font-label-mono opacity-50">HYDROLOGICAL ANALYST</span>
                    </div>
                  </div>
                </div>

                <!-- Duplicate Testimonials for seamless infinite marquee loop -->
                <!-- Testimonial 1 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Zorynth-Radar's data vault is an absolute game-changer. The speed at which it retrieves and visualizes historic storm data is unmatched."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">GR</div>
                    <div>
                      <span class="block font-bold">Girijesh R</span>
                      <span class="text-xs font-label-mono opacity-50">LEAD SYSTEMS ARCHITECT</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 2 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The convective threat intelligence and live cyclone tracking features have vastly improved our early warning response times."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">AR</div>
                    <div>
                      <span class="block font-bold">Abdul Razeek A</span>
                      <span class="text-xs font-label-mono opacity-50">RADAR OPERATIONS ENGINEER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 3 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The micro-climatic insights and high-fidelity WebGL animations make parsing complex weather datasets intuitive and efficient."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">AK</div>
                    <div>
                      <span class="block font-bold">Aravindhan K</span>
                      <span class="text-xs font-label-mono opacity-50">CLIMATE RESEARCHER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 4 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Atmospheric tracking accuracy here is stellar. Relying on local pressure variables has minimized our prediction errors by a huge margin."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">AS</div>
                    <div>
                      <span class="block font-bold">Arjun S N</span>
                      <span class="text-xs font-label-mono opacity-50">DISASTER MANAGEMENT SPECIALIST</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 5 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"The transition between different weather states on the dashboard is seamless. A top-tier UI backed by solid meteorological science."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 font-bold">AJ</div>
                    <div>
                      <span class="block font-bold">Arockia Jerish Raj M</span>
                      <span class="text-xs font-label-mono opacity-50">CHIEF METEOROLOGICAL OFFICER</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 6 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl mt-12 transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Aggregating terrestrial data indexes at the station level provides our grid with unprecedented hyper-local updates."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">GN</div>
                    <div>
                      <span class="block font-bold">Grishnarayanan</span>
                      <span class="text-xs font-label-mono opacity-50">IOT NETWORK ADMINISTRATOR</span>
                    </div>
                  </div>
                </div>
                <!-- Testimonial 7 Duplicate -->
                <div class="glass-card p-8 rounded-2xl w-[400px] flex-shrink-0 backdrop-blur-3xl transform hover:-translate-y-4 transition-transform duration-500">
                  <p class="italic text-lg text-gray-300 mb-6">"Tracking dew points and humidity shifts across urban grids with this level of precision has redefined our study of weather fronts."</p>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold">HR</div>
                    <div>
                      <span class="block font-bold">Harihar R</span>
                      <span class="text-xs font-label-mono opacity-50">HYDROLOGICAL ANALYST</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- CTA Section -->
        <section class="py-section-gap-lg relative overflow-hidden border-t border-white/5">
          <div class="max-w-container-max mx-auto px-gutter text-center relative z-10">
            <div class="w-24 h-24 bg-primary-container rounded-full mx-auto mb-12 blur-2xl animate-pulse"></div>
            <h2 class="font-display-lg text-display-lg mb-8">Ready to Scope the Weather?</h2>
            <p class="font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">Join the local network of operators, researchers, and explorers monitoring our changing climate.</p>
            <div class="flex flex-col md:flex-row justify-center gap-6">
              <a href="#/login" class="px-12 py-5 rounded-full bg-white text-black font-display-lg text-headline-md hover:scale-105 transition-transform inline-flex items-center justify-center">Access Platform</a>
              <a href="#/login" class="px-12 py-5 rounded-full border border-white/30 backdrop-blur-md hover:bg-white/5 transition-all inline-flex items-center justify-center">Explore Console</a>
            </div>
          </div>
          <!-- Background decorative grid -->
          <div class="absolute inset-x-0 bottom-0 h-[300px] bg-gradient-to-t from-primary/10 to-transparent flex items-end">
            <div class="w-full h-[1px] bg-primary/20"></div>
          </div>
        </section>

        <!-- Footer -->
        <footer class="w-full py-12 bg-surface-container-lowest border-t border-outline-variant/30">
          <div class="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center gap-6">
            <div class="flex flex-col items-center md:items-start gap-2">
              <span class="font-display-lg text-primary text-2xl tracking-tighter">ZORYNTH-RADAR</span>
              <p class="font-label-mono text-label-mono text-on-tertiary-fixed-variant text-center md:text-left">© 2026 ZORYNTH-RADAR GLOBAL SYSTEMS. PRECISION METEOROLOGY.</p>
            </div>
            <div class="flex flex-wrap justify-center gap-6">
              <a class="font-label-mono text-label-mono text-on-tertiary-fixed-variant hover:text-primary transition-all" href="#/dashboard">FORECAST</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-all" href="#/search">WEATHER RADAR</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-all" href="#/vault">DATA VAULT</a>
              <a class="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-all" href="#/alerts">ALERTS</a>
            </div>
          </div>
        </footer>
      </div>
    `;
  },

  mobileTemplate(state) {
    return `
      <div id="landing-wrapper" class="font-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen relative text-on-surface bg-background antialiased weather-theme-sunny">
        <!-- Global Background Shader Canvas -->
        <div class="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-60">
          <canvas id="landing-shader-canvas" style="display:block;width:100%;height:100%"></canvas>
        </div>

        <!-- Top AppBar -->
        <header class="fixed top-0 w-full z-50 backdrop-blur-md bg-surface/10 px-gutter py-4 flex justify-between items-center border-b border-white/5">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-primary cursor-pointer animate-pulse" id="mobile-menu-btn">menu</span>
          </div>
          <h1 class="font-display-lg text-headline-md tracking-tighter text-primary brightness-150 transition-all duration-500">ZORYNTH-RADAR</h1>
          <div class="flex items-center gap-2">
            <a href="#/login" class="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer">login</a>
          </div>
        </header>

        <!-- Mobile Drawer Menu Overlay -->
        <div id="mobile-menu-overlay" class="fixed inset-0 bg-black/60 z-[90] hidden transition-opacity duration-300 opacity-0 pointer-events-none"></div>
        <div id="mobile-menu-drawer" class="fixed inset-y-0 left-0 z-[100] flex flex-col py-6 bg-surface-container-lowest dark:bg-surface-container-low shadow-2xl h-full w-72 rounded-r-2xl transition-transform duration-300 -translate-x-full">
          <div class="px-6 pb-6 border-b border-white/10 flex justify-between items-center">
            <span class="font-display-lg text-headline-sm text-primary font-bold">Zorynth-Radar</span>
            <button id="mobile-menu-close" class="material-symbols-outlined text-outline hover:text-primary transition-colors">close</button>
          </div>
          <nav class="mt-6 flex-1 space-y-1">
            <a class="flex items-center gap-3 py-3.5 px-6 text-on-surface-variant hover:bg-primary/10 rounded-lg transition-all" href="#/dashboard">
              <span class="material-symbols-outlined text-primary">home</span>
              <span class="font-body-lg text-body-lg">FORECAST</span>
            </a>
            <a class="flex items-center gap-3 py-3.5 px-6 text-on-surface-variant hover:bg-primary/10 rounded-lg transition-all" href="#/search">
              <span class="material-symbols-outlined text-primary">map</span>
              <span class="font-body-lg text-body-lg">WEATHER RADAR</span>
            </a>
            <a class="flex items-center gap-3 py-3.5 px-6 text-on-surface-variant hover:bg-primary/10 rounded-lg transition-all" href="#/vault">
              <span class="material-symbols-outlined text-primary">storage</span>
              <span class="font-body-lg text-body-lg">DATA VAULT</span>
            </a>
            <a class="flex items-center gap-3 py-3.5 px-6 text-on-surface-variant hover:bg-primary/10 rounded-lg transition-all" href="#/alerts">
              <span class="material-symbols-outlined text-primary">notifications_active</span>
              <span class="font-body-lg text-body-lg">ALERTS</span>
            </a>
          </nav>
          <div class="px-6 pb-4 mt-auto">
            <a href="#/login" class="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-on-primary font-headline-sm rounded-xl text-center shadow-lg shadow-primary/20">
              <span class="material-symbols-outlined text-sm">login</span>
              Access Console
            </a>
          </div>
        </div>

        <!-- Floating Navigation Orb -->
        <div class="fixed bottom-12 right-6 z-[60] group">
          <a href="#/login" class="weather-orb w-16 h-16 rounded-full glass-panel flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-active:scale-95">
            <span class="material-symbols-outlined text-primary text-3xl" style="font-variation-settings: 'FILL' 1;">explore</span>
            <div class="absolute -inset-2 rounded-full border border-primary/20 animate-ping opacity-20"></div>
          </a>
        </div>

        <main class="relative px-gutter pt-24 space-y-12">
          <!-- Hero Section -->
          <section class="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
            <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
              <!-- Three.js Container -->
              <div class="ambient-blob blob-1"></div><div class="ambient-blob blob-2"></div>
            </div>
            
            <div class="relative z-10 text-center flex flex-col items-center gap-4 max-w-lg mx-auto">
              <div class="inline-block px-4 py-1.5 glass-panel rounded-full border-primary/30">
                <span class="font-label-mono text-label-mono text-primary uppercase tracking-widest">Zorynth-Radar Core 1.0</span>
              </div>
              <h2 class="font-display-lg-mobile text-display-lg-mobile text-on-surface tracking-tight">
                Weather becomes the <span class="text-primary-container transition-all duration-500">interface</span>
              </h2>
              <p class="text-on-surface-variant font-body-lg text-body-lg-mobile max-w-md mx-auto leading-relaxed">
                A high-precision meteorological engine that visualizes atmospheric variables.
              </p>
              
              <!-- Mobile Weather State Morph Controls -->
              <div class="my-4 flex flex-wrap gap-2 justify-center bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 z-30 relative shadow-md w-full max-w-sm">
                <button class="weather-btn active px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="sunny">
                  <span class="material-symbols-outlined text-[14px]">wb_sunny</span>SUNNY
                </button>
                <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="rainy">
                  <span class="material-symbols-outlined text-[14px]">rainy</span>RAINY
                </button>
                <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="stormy">
                  <span class="material-symbols-outlined text-[14px]">thunderstorm</span>STORMY
                </button>
                <button class="weather-btn px-4 py-1.5 rounded-full text-[10px] font-label-mono flex items-center gap-1.5 border border-transparent" data-weather="snowy">
                  <span class="material-symbols-outlined text-[14px]">ac_unit</span>SNOWY
                </button>
              </div>
              
              <a href="#/login" class="mt-2 px-8 py-4 bg-primary text-on-primary font-headline-md text-body-md rounded-full inner-glow pulse-glow hover:scale-105 transition-transform active:scale-95 inline-flex items-center justify-center">
                Enter the Console
              </a>
            </div>
          </section>

          <!-- Section 1: Predictive Precision (Clouds) -->
          <section class="relative">
            <div class="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 blur-[100px] rounded-full"></div>
            <div class="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden group">
              <div class="flex flex-col gap-6 relative z-10">
                <span class="material-symbols-outlined text-primary text-4xl">cloud</span>
                <h3 class="font-headline-md text-headline-md text-on-surface">Predictive Precision</h3>
                <p class="text-on-surface-variant font-body-md leading-relaxed">
                  Our client-side engine calculates aerosol density and humidity shifts with high localized accuracy. Experience the sky before it happens.
                </p>
                <div class="flex gap-4 mt-4">
                  <div class="glass-panel px-4 py-2 rounded-xl flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary text-sm">analytics</span>
                    <span class="font-label-mono text-label-mono">DYNAMIC CLOUD MAPPING</span>
                  </div>
                </div>
              </div>
              <div class="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <span class="material-symbols-outlined text-[200px]">filter_drama</span>
              </div>
            </div>
          </section>

          <!-- Section 2: Liquid Insights (Water) -->
          <section class="relative">
            <div class="flex flex-col gap-8">
              <div class="text-center">
                <h3 class="font-headline-md text-headline-md text-primary">Liquid Insights</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="glass-panel p-6 rounded-3xl flex flex-col items-center text-center gap-3">
                  <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span class="material-symbols-outlined">water_drop</span>
                  </div>
                  <span class="font-label-mono text-label-mono uppercase text-on-surface-variant">Precipitation</span>
                  <span class="font-display-lg text-headline-md text-primary" id="mobile-precip-value">0.02<small class="text-sm font-normal">mm</small></span>
                </div>
                <div class="glass-panel p-6 rounded-3xl flex flex-col items-center text-center gap-3">
                  <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span class="material-symbols-outlined">humidity_low</span>
                  </div>
                  <span class="font-label-mono text-label-mono uppercase text-on-surface-variant">Humidity</span>
                  <span class="font-display-lg text-headline-md text-primary" id="mobile-humidity-value">42<small class="text-sm font-normal">%</small></span>
                </div>
              </div>
              <!-- Large Feature Card -->
              <div class="glass-panel rounded-3xl overflow-hidden relative min-h-[300px]">
                <img class="absolute inset-0 w-full h-full object-cover opacity-40" alt="Water drop ripples" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdUd2jPvb3xMkyUxEAhYnbGm_UIld1HcKbAu4nKzBkk_zZoLw-b5lhOUVwXSYwFUPeltydb2DJB8RDvechi1u9rVVfOYgR-vlk0URRVXN2b4Vzc9ooLuKROr8TtfRw-RRpzaMFMa6n9IU_Jnx15MRXTknaVsdQpq_5sPqdAMrDQYTUXfWaBH2Zsx9up4iOOX09DQ-uP-vn66GVhAZdZbm06g9ui2eahh75DVael_X7o0ZGK5hBUI0wFILlHtPqekCx4nHu-nCkfaup"/>
                <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
                <div class="absolute bottom-0 p-8">
                  <h4 class="font-headline-md text-body-lg text-on-surface mb-2">Atmospheric Analysis</h4>
                  <p class="text-on-surface-variant text-sm">Translating hydration levels into actionable meteorological and timeline planning intelligence.</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 3: Intelligence at Scale (Storms) -->
          <section class="relative">
            <div class="glass-panel p-6 sm:p-8 rounded-3xl border-error/20 bg-error/5 relative overflow-hidden">
              <div class="flex items-start justify-between mb-8">
                <div class="flex flex-col gap-1">
                  <h3 class="font-headline-md text-headline-md text-error">Intelligence at Scale</h3>
                  <p class="font-label-mono text-label-mono text-error/80">SYSTEM ALERT: ACTIVE CELL DETECTION</p>
                </div>
                <span class="material-symbols-outlined text-error animate-pulse">cyclone</span>
              </div>
              <div class="space-y-6">
                <div class="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                  <div class="h-full bg-error w-[75%] shadow-[0_0_10px_#ffb4ab]"></div>
                </div>
                <p class="text-on-surface-variant font-body-md leading-relaxed">
                  Our Storm Logic processes convective threats in real time. We don't just track storms; we analyze their dynamics.
                </p>
                <div class="flex items-center gap-6">
                  <div class="flex flex-col">
                    <span class="text-xs uppercase text-outline">Velocity</span>
                    <span class="text-xl font-bold text-on-surface">140km/h</span>
                  </div>
                  <div class="w-[1px] h-8 bg-outline-variant"></div>
                  <div class="flex flex-col">
                    <span class="text-xs uppercase text-outline">Intensity</span>
                    <span class="text-xl font-bold text-on-surface">VORTEX 4</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 4: Forecast Carousel -->
          <section class="relative mb-20">
            <div class="mb-4">
              <span class="font-label-mono text-label-mono text-primary uppercase">Temporal Outlook</span>
              <h3 class="font-headline-md text-headline-md text-on-surface">7-Day Forecast Outlook</h3>
            </div>
            <div class="flex overflow-x-auto gap-4 hide-scrollbar snap-x -mx-gutter px-gutter">
              <!-- Day 1 -->
              <div class="flex-shrink-0 w-44 glass-panel rounded-3xl p-6 snap-center flex flex-col items-center gap-4 border-primary/20">
                <span class="font-label-mono text-label-mono text-on-surface-variant">MON 12</span>
                <span class="material-symbols-outlined text-4xl text-primary" style="font-variation-settings: 'FILL' 1;">wb_sunny</span>
                <div class="text-center">
                  <span class="font-display-lg text-headline-md block">24°</span>
                  <span class="text-xs text-outline uppercase tracking-tighter">Radiant Sky</span>
                </div>
              </div>
              <!-- Day 2 -->
              <div class="flex-shrink-0 w-44 glass-panel rounded-3xl p-6 snap-center flex flex-col items-center gap-4 bg-surface-container/10">
                <span class="font-label-mono text-label-mono text-on-surface-variant">TUE 13</span>
                <span class="material-symbols-outlined text-4xl text-secondary">cloud</span>
                <div class="text-center">
                  <span class="font-display-lg text-headline-md block">19°</span>
                  <span class="text-xs text-outline uppercase tracking-tighter">Vapor Drift</span>
                </div>
              </div>
              <!-- Day 3 -->
              <div class="flex-shrink-0 w-44 glass-panel rounded-3xl p-6 snap-center flex flex-col items-center gap-4 bg-surface-container/10">
                <span class="font-label-mono text-label-mono text-on-surface-variant">WED 14</span>
                <span class="material-symbols-outlined text-4xl text-primary-container" style="font-variation-settings: 'FILL' 1;">rainy</span>
                <div class="text-center">
                  <span class="font-display-lg text-headline-md block">16°</span>
                  <span class="text-xs text-outline uppercase tracking-tighter">Mist Flux</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Meteorological Network (Mobile Bento Grid) -->
          <section class="relative space-y-6">
            <div>
              <span class="font-label-mono text-primary text-xs uppercase tracking-wider block mb-1">METEOROLOGICAL NETWORK</span>
              <h3 class="font-display-lg-mobile text-display-lg-mobile text-on-surface">Hyper-Local Climate Intelligence</h3>
            </div>
            
            <div class="space-y-6">
              <!-- Bento Item 1: IoT Weather Grid -->
              <div class="glass-panel p-6 rounded-3xl flex flex-col gap-6">
                <div class="aspect-video bg-surface-container rounded-2xl overflow-hidden relative border border-white/10 shadow-inner">
                  <img class="w-full h-full object-cover opacity-60" alt="Weather sensor station" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdxB0ebPR3WFHkK19T-7UnWqJUrV9s4KcLfgz4yZGoe9oSdPO1OLLvaZuA9H7lG3UyaLAEVo7h3Yp2nj5IPHG26BlISubV4QpE6Jy553gdeIEzdtlQOvi5Oy2OI135ONcZNaKFVGfkW5e74EDfAodrtx2cvkZZ1IUgyrdXMpQh60hAzCuEE3fiPo5Mpo_mINd0MvGEnjbQoUTY7xSysE7SB-Wks9cn0s-6s29sWRcrzqaPKS4PYoHT4Uraaw8PYXtj17ucwLFZ9im4"/>
                  <!-- Live widget overlay -->
                  <div class="absolute inset-x-0 bottom-0 bg-black/70 backdrop-blur-md p-4 flex justify-between items-center text-white border-t border-white/10">
                    <div class="flex items-center gap-2">
                      <span class="w-2.5 h-2.5 bg-green-500 rounded-full sensor-glow"></span>
                      <span class="font-label-mono text-[9px] tracking-wider uppercase">STATION WX-09 ACTIVE</span>
                    </div>
                    <div class="flex gap-4">
                      <div class="flex flex-col items-end">
                        <span class="text-[8px] opacity-65">TEMP</span>
                        <span class="font-label-mono font-bold text-[11px]" id="widget-iot-temp">24.5°C</span>
                      </div>
                      <div class="flex flex-col items-end">
                        <span class="text-[8px] opacity-65">HUMIDITY</span>
                        <span class="font-label-mono font-bold text-[11px]" id="widget-iot-humidity">58%</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 class="font-headline-md text-headline-sm mb-2 text-primary transition-all duration-500">IoT Weather Grid</h4>
                  <p class="text-on-surface-variant text-sm">Aggregated terrestrial data indexes providing minute-by-minute atmospheric updates at the station level.</p>
                </div>
              </div>

              <!-- Bento Item 2: Wind Vectors -->
              <div class="glass-panel p-6 rounded-3xl flex items-center gap-6">
                <div class="relative w-16 h-16 bg-primary/10 rounded-full flex-shrink-0 flex items-center justify-center border border-primary/20 shadow-inner overflow-hidden">
                  <svg class="w-12 h-12" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-dasharray="2 4" class="text-primary/30"></circle>
                    <path d="M 50 10 L 40 45 L 50 38 L 60 45 Z" fill="currentColor" class="text-primary needle-anim"></path>
                    <circle cx="50" cy="50" r="4" fill="currentColor" class="text-primary"></circle>
                  </svg>
                </div>
                <div>
                  <h4 class="font-headline-md text-headline-sm mb-1 text-primary transition-all duration-500">Wind Vectors</h4>
                  <p class="text-on-surface-variant text-xs">Real-time flow visualization of currents and streams.</p>
                </div>
              </div>

              <!-- Bento Item 3: UV Analytics -->
              <div class="glass-panel p-6 rounded-3xl flex items-center gap-6">
                <div class="relative w-20 h-14 flex-shrink-0 flex items-center justify-center">
                  <svg class="w-20 h-14" viewBox="0 0 100 60">
                    <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#dfe3e7" stroke-width="8" stroke-linecap="round"></path>
                    <path d="M 10 50 A 40 40 0 0 1 90 50" id="widget-uv-gauge" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="126" stroke-dashoffset="58" class="text-primary solar-glow" style="transition: stroke-dashoffset 0.8s ease-in-out;"></path>
                    <text x="50" y="45" id="widget-uv-value" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="16" font-weight="bold" fill="currentColor">6.5</text>
                    <text x="50" y="58" id="widget-uv-level" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="currentColor" opacity="0.6">MODERATE UV</text>
                  </svg>
                </div>
                <div>
                  <h4 class="font-headline-md text-headline-sm mb-1 text-primary transition-all duration-500">UV Analytics</h4>
                  <p class="text-on-surface-variant text-xs">Real-time solar radiation monitoring and skin-exposure risk indices.</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Meteorological Data Vault (Mobile View) -->
          <section class="relative">
            <div class="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col gap-6">
              <div class="absolute inset-0 opacity-5">
                <img class="w-full h-full object-cover" alt="Climate metrics heat map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-PpCdIVAZ7qNjHFgQRj40AK5L6u0ZvE_Otmu2j5n7aNNiVSaBVKcaeAgQP889owB4rY8NO8vENl0V_yHMrRN73qxK8NIKovUnBmQi2Cs2dNvuc1Yt-SRvbn6C0z_mJrh0lug5CMIMy6sLUCCylg5jPiHRmuKbDycOjzVk20ZOfNeYS1g8Nz7BY6RLfC6AoG_La7zQWpJE5WPxUi7JYnWADjt9dalSL-_87cYNNW4t6WVSWZX7wVujyj9c7gd48tezSriHvnLtc2yY"/>
              </div>
              
              <div class="relative z-10 w-full bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-lg text-white font-mono text-[9px] space-y-2 max-h-[160px] overflow-hidden">
                <div class="flex justify-between border-b border-white/10 pb-1.5 opacity-60">
                  <span>METRIC TYPE</span>
                  <span>VALUE</span>
                  <span>STATUS</span>
                </div>
                <div class="flex justify-between text-green-400">
                  <span>SYS_PRESSURE</span>
                  <span>1012 hPa</span>
                  <span>NOMINAL</span>
                </div>
                <div class="flex justify-between text-blue-400">
                  <span>PRECIP_INDEX</span>
                  <span>0.04 mm</span>
                  <span>ACTIVE</span>
                </div>
                <div class="flex justify-between text-purple-400">
                  <span>DEW_POINT</span>
                  <span>13.8°C</span>
                  <span>STABLE</span>
                </div>
                <div class="flex justify-between text-yellow-400">
                  <span>SOLAR_FLUX</span>
                  <span>842 W/m²</span>
                  <span>HIGH</span>
                </div>
              </div>
              
              <div class="relative z-10 w-full">
                <h4 class="font-headline-md text-headline-sm mb-2 text-primary transition-all duration-500">Meteorological Data Vault</h4>
                <p class="text-on-surface-variant text-sm">Query saved snapshots and historical weather indexes directly inside your secure local dashboard.</p>
                <a href="#/login" class="mt-4 text-primary font-label-mono inline-flex items-center gap-2 hover:translate-x-2 transition-transform text-xs">
                  LAUNCH DATA VAULT <span class="material-symbols-outlined text-sm">chevron_right</span>
                </a>
              </div>
            </div>
          </section>

          <!-- Testimonials section (Mobile Horizontal Loop) -->
          <section class="relative py-4 overflow-hidden border-t border-white/5">
            <div class="w-full flex flex-col items-center">
              <h2 class="font-headline-md text-headline-sm mb-8 opacity-50 text-center">Trusted by WeatherScope Operators</h2>
              <div class="w-full overflow-x-auto hide-scrollbar relative">
                <!-- Marquee track container -->
                <div class="flex gap-4 animate-scroll w-max">
                  <!-- Testimonial 1: GIRIJESH R -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Zorynth-Radar's data vault is an absolute game-changer. The speed at which it retrieves and visualizes historic storm data is unmatched."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-xs">GR</div>
                      <div>
                        <span class="block font-bold text-xs">Girijesh R</span>
                        <span class="text-[9px] font-label-mono opacity-50">LEAD SYSTEMS ARCHITECT</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 2: ABDUL RAZEEK A -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The convective threat intelligence and live cyclone tracking features have vastly improved our early warning response times."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs">AR</div>
                      <div>
                        <span class="block font-bold text-xs">Abdul Razeek A</span>
                        <span class="text-[9px] font-label-mono opacity-50">RADAR OPERATIONS ENGINEER</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 3: ARAVINDHAN K -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The micro-climatic insights and high-fidelity WebGL animations make parsing complex weather datasets intuitive and efficient."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold text-xs">AK</div>
                      <div>
                        <span class="block font-bold text-xs">Aravindhan K</span>
                        <span class="text-[9px] font-label-mono opacity-50">CLIMATE RESEARCHER</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 4: ARJUN S N -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Atmospheric tracking accuracy here is stellar. Relying on local pressure variables has minimized our prediction errors by a huge margin."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">AS</div>
                      <div>
                        <span class="block font-bold text-xs">Arjun S N</span>
                        <span class="text-[9px] font-label-mono opacity-50">DISASTER MANAGEMENT SPECIALIST</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 5: AROCKIA JERISH RAJ M -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The transition between different weather states on the dashboard is seamless. A top-tier UI backed by solid meteorological science."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 font-bold text-xs">AJ</div>
                      <div>
                        <span class="block font-bold text-xs">Arockia Jerish Raj M</span>
                        <span class="text-[9px] font-label-mono opacity-50">CHIEF METEOROLOGICAL OFFICER</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 6: GRISHNARAYANAN -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Aggregating terrestrial data indexes at the station level provides our grid with unprecedented hyper-local updates."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs">GN</div>
                      <div>
                        <span class="block font-bold text-xs">Grishnarayanan</span>
                        <span class="text-[9px] font-label-mono opacity-50">IOT NETWORK ADMINISTRATOR</span>
                      </div>
                    </div>
                  </div>
                  <!-- Testimonial 7: HARIHAR R -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Tracking dew points and humidity shifts across urban grids with this level of precision has redefined our study of weather fronts."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-xs">HR</div>
                      <div>
                        <span class="block font-bold text-xs">Harihar R</span>
                        <span class="text-[9px] font-label-mono opacity-50">HYDROLOGICAL ANALYST</span>
                      </div>
                    </div>
                  </div>

                  <!-- Duplicates for marquee loop -->
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Zorynth-Radar's data vault is an absolute game-changer. The speed at which it retrieves and visualizes historic storm data is unmatched."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-xs">GR</div>
                      <div>
                        <span class="block font-bold text-xs">Girijesh R</span>
                        <span class="text-[9px] font-label-mono opacity-50">LEAD SYSTEMS ARCHITECT</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The convective threat intelligence and live cyclone tracking features have vastly improved our early warning response times."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs">AR</div>
                      <div>
                        <span class="block font-bold text-xs">Abdul Razeek A</span>
                        <span class="text-[9px] font-label-mono opacity-50">RADAR OPERATIONS ENGINEER</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The micro-climatic insights and high-fidelity WebGL animations make parsing complex weather datasets intuitive and efficient."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold text-xs">AK</div>
                      <div>
                        <span class="block font-bold text-xs">Aravindhan K</span>
                        <span class="text-[9px] font-label-mono opacity-50">CLIMATE RESEARCHER</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Atmospheric tracking accuracy here is stellar. Relying on local pressure variables has minimized our prediction errors by a huge margin."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">AS</div>
                      <div>
                        <span class="block font-bold text-xs">Arjun S N</span>
                        <span class="text-[9px] font-label-mono opacity-50">DISASTER MANAGEMENT SPECIALIST</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"The transition between different weather states on the dashboard is seamless. A top-tier UI backed by solid meteorological science."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 font-bold text-xs">AJ</div>
                      <div>
                        <span class="block font-bold text-xs">Arockia Jerish Raj M</span>
                        <span class="text-[9px] font-label-mono opacity-50">CHIEF METEOROLOGICAL OFFICER</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Aggregating terrestrial data indexes at the station level provides our grid with unprecedented hyper-local updates."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs">GN</div>
                      <div>
                        <span class="block font-bold text-xs">Grishnarayanan</span>
                        <span class="text-[9px] font-label-mono opacity-50">IOT NETWORK ADMINISTRATOR</span>
                      </div>
                    </div>
                  </div>
                  <div class="glass-panel p-6 rounded-2xl w-[300px] flex-shrink-0 backdrop-blur-3xl">
                    <p class="italic text-sm text-gray-300 mb-4">"Tracking dew points and humidity shifts across urban grids with this level of precision has redefined our study of weather fronts."</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-xs">HR</div>
                      <div>
                        <span class="block font-bold text-xs">Harihar R</span>
                        <span class="text-[9px] font-label-mono opacity-50">HYDROLOGICAL ANALYST</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- CTA Section (Mobile) -->
          <section class="relative py-8 overflow-hidden text-center">
            <div class="w-16 h-16 bg-primary-container rounded-full mx-auto mb-6 blur-xl animate-pulse"></div>
            <h2 class="font-display-lg-mobile text-display-lg-mobile mb-4">Ready to Scope the Weather?</h2>
            <p class="font-body-md text-on-surface-variant max-w-sm mx-auto mb-8">Join the local network of operators, researchers, and explorers monitoring our changing climate.</p>
            <div class="flex flex-col gap-4">
              <a href="#/login" class="px-8 py-4 rounded-full bg-white text-black font-headline-md hover:scale-105 transition-transform inline-flex items-center justify-center shadow-lg">Access Platform</a>
              <a href="#/login" class="px-8 py-4 rounded-full border border-white/30 backdrop-blur-md hover:bg-white/5 transition-all inline-flex items-center justify-center">Explore Console</a>
            </div>
          </section>
        </main>

        <!-- Footer -->
        <footer class="w-full py-12 bg-surface-container-lowest border-t border-outline-variant/30">
          <div class="max-w-container-max mx-auto px-4 flex flex-col items-center gap-6">
            <span class="font-display-lg text-primary text-2xl tracking-tighter">ZORYNTH-RADAR</span>
            <p class="font-label-mono text-label-mono text-on-tertiary-fixed-variant text-center">© 2026 ZORYNTH-RADAR GLOBAL SYSTEMS. PRECISION METEOROLOGY.</p>
          </div>
        </footer>
      </div>
    `;
  },

  async init(state, params, breakpoint) {
    localAppState = state;
    cleanup();

    // Set theme based on active user settings (defaulting to white/light)
    const activeTheme = state?.user?.settings?.theme || "light";
    if (activeTheme === "dark") {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }

    activeWeather = "sunny";

    // Morph target variables for backgrounds and colors
    let targetColor1 = [0.05, 0.08, 0.12];
    let targetColor2 = [0.96, 0.65, 0.14];
    let targetColor3 = [0.35, 0.18, 0.04];
    let targetSpeed = 0.05;

    let currentColor1 = [0.05, 0.08, 0.12];
    let currentColor2 = [0.96, 0.65, 0.14];
    let currentColor3 = [0.35, 0.18, 0.04];
    let currentSpeed = 0.05;

    // Dynamic weather data update helper
    const updateWeatherData = (stateWeather) => {
      const iotTemp = document.getElementById('widget-iot-temp');
      const iotHum = document.getElementById('widget-iot-humidity');
      const uvGauge = document.getElementById('widget-uv-gauge');
      const uvValue = document.getElementById('widget-uv-value');
      const uvLevel = document.getElementById('widget-uv-level');
      const needle = document.querySelector('.needle-anim');
      const mobilePrecip = document.getElementById('mobile-precip-value');
      const mobileHumidity = document.getElementById('mobile-humidity-value');

      const dataPresets = {
        sunny: { temp: 28.4, humidity: 42, uv: 9.2, uvText: 'VERY HIGH', uvOffset: 29.4, windSpeed: '5s' },
        rainy: { temp: 16.8, humidity: 92, uv: 2.1, uvText: 'LOW', uvOffset: 104.0, windSpeed: '2s' },
        stormy: { temp: 21.2, humidity: 85, uv: 1.2, uvText: 'LOW', uvOffset: 113.4, windSpeed: '0.8s' },
        snowy: { temp: -2.4, humidity: 62, uv: 0.8, uvText: 'MINIMAL', uvOffset: 117.6, windSpeed: '4s' }
      };

      const preset = dataPresets[stateWeather] || dataPresets.sunny;

      if (iotTemp && iotHum) {
        iotTemp.textContent = `${preset.temp.toFixed(1)}°C`;
        iotHum.textContent = `${preset.humidity}%`;
      }
      if (uvValue && uvLevel) {
        uvValue.textContent = preset.uv.toFixed(1);
        uvLevel.textContent = `${preset.uvText} UV`;
      }
      if (uvGauge) {
        uvGauge.style.strokeDashoffset = preset.uvOffset;
      }
      if (needle) {
        needle.style.animationDuration = preset.windSpeed;
      }
      if (mobilePrecip && mobileHumidity) {
        if (stateWeather === 'sunny') {
          mobilePrecip.innerHTML = `0.00<small class="text-sm font-normal">mm</small>`;
          mobileHumidity.innerHTML = `42<small class="text-sm font-normal">%</small>`;
        } else if (stateWeather === 'rainy') {
          mobilePrecip.innerHTML = `4.20<small class="text-sm font-normal">mm</small>`;
          mobileHumidity.innerHTML = `92<small class="text-sm font-normal">%</small>`;
        } else if (stateWeather === 'stormy') {
          mobilePrecip.innerHTML = `12.50<small class="text-sm font-normal">mm</small>`;
          mobileHumidity.innerHTML = `85<small class="text-sm font-normal">%</small>`;
        } else if (stateWeather === 'snowy') {
          mobilePrecip.innerHTML = `1.80<small class="text-sm font-normal">mm</small>`;
          mobileHumidity.innerHTML = `62<small class="text-sm font-normal">%</small>`;
        }
      }
    };

    const weatherConfigs = {
      sunny: {
        color1: [0.05, 0.08, 0.12],
        color2: [0.96, 0.65, 0.14],
        color3: [0.35, 0.18, 0.04],
        speed: 0.05,
        lightColor: 0xffaa00,
        rotY: 0.002,
        partSpeed: 0.001
      },
      rainy: {
        color1: [0.03, 0.06, 0.15],
        color2: [0.10, 0.40, 0.80],
        color3: [0.08, 0.18, 0.28],
        speed: 0.12,
        lightColor: 0x3b82f6,
        rotY: 0.004,
        partSpeed: 0.004
      },
      stormy: {
        color1: [0.06, 0.03, 0.15],
        color2: [0.60, 0.20, 0.90],
        color3: [0.08, 0.04, 0.12],
        speed: 0.32,
        lightColor: 0xa855f7,
        rotY: 0.008,
        partSpeed: 0.008
      },
      snowy: {
        color1: [0.04, 0.09, 0.16],
        color2: [0.30, 0.75, 0.95],
        color3: [0.15, 0.30, 0.40],
        speed: 0.03,
        lightColor: 0x0ea5e9,
        rotY: 0.001,
        partSpeed: 0.0005
      }
    };

    // 1. WebGL Flow Background Shader Implementation
    const initShader = (canvasId) => {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;

      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return;

      const syncSize = () => {
        if (!canvas) return;
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
      };
      
      syncSize();
      resizeListener = () => syncSize();
      window.addEventListener('resize', resizeListener);

      const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;
      const fs = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform vec3 u_color3;
varying vec2 v_texCoord;

void main() {
    vec2 uv = v_texCoord;
    float flow = sin(uv.x * 2.0 + u_time * 0.5) * 0.5 + 0.5;
    float verticalFlow = cos(uv.y * 3.0 - u_time * 0.3) * 0.5 + 0.5;
    
    vec3 finalColor = mix(u_color1, u_color3, flow * verticalFlow);
    finalColor = mix(finalColor, u_color2, pow(flow * verticalFlow, 8.0) * 0.3);
    
    float dist = distance(uv, vec2(0.5));
    finalColor *= 1.2 - dist;

    gl_FragColor = vec4(finalColor, 1.0);
}`;

      const cs = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };

      const prog = gl.createProgram();
      gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
      gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

      const pos = gl.getAttribLocation(prog, 'a_position');
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

      const uTime = gl.getUniformLocation(prog, 'u_time');
      const uRes = gl.getUniformLocation(prog, 'u_resolution');
      const uColor1Loc = gl.getUniformLocation(prog, 'u_color1');
      const uColor2Loc = gl.getUniformLocation(prog, 'u_color2');
      const uColor3Loc = gl.getUniformLocation(prog, 'u_color3');

      // Frame time accumulation
      let accumulatedTime = 0;
      let lastTime = 0;

      const render = (t) => {
        if (!canvas || !gl) return;
        gl.viewport(0, 0, canvas.width, canvas.height);

        const dt = (t - lastTime) * 0.001;
        lastTime = t;
        accumulatedTime += dt * currentSpeed * 22.0;

        // Smooth color interpolations (LERP)
        for (let i = 0; i < 3; i++) {
          currentColor1[i] += (targetColor1[i] - currentColor1[i]) * 0.05;
          currentColor2[i] += (targetColor2[i] - currentColor2[i]) * 0.05;
          currentColor3[i] += (targetColor3[i] - currentColor3[i]) * 0.05;
        }
        currentSpeed += (targetSpeed - currentSpeed) * 0.05;

        gl.uniform3fv(uColor1Loc, currentColor1);
        gl.uniform3fv(uColor2Loc, currentColor2);
        gl.uniform3fv(uColor3Loc, currentColor3);

        if (uTime) gl.uniform1f(uTime, accumulatedTime);
        if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        shaderFrameId = requestAnimationFrame(render);
      };
      shaderFrameId = requestAnimationFrame((t) => {
        lastTime = t;
        render(t);
      });
    };

    // Initialize shader
    initShader('landing-shader-canvas');

    currentColor1 = [...targetColor1];
    currentColor2 = [...targetColor2];
    currentColor3 = [...targetColor3];
    currentSpeed = targetSpeed;

    if (breakpoint === 'desktop') {
      const testCanvas = document.getElementById('landing-testimonial-shader-canvas');
      if (testCanvas) {
        const gl2 = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
        if (gl2) {
          const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;
          const fs = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 v_texCoord;

void main() {
    vec2 uv = v_texCoord;
    vec3 color1 = vec3(0.02, 0.05, 0.1);
    vec3 color2 = vec3(0.0, 0.6, 0.85);
    vec3 color3 = vec3(0.08, 0.12, 0.22);
    
    float flow = sin(uv.x * 2.0 + u_time * 0.3) * 0.5 + 0.5;
    float verticalFlow = cos(uv.y * 3.0 - u_time * 0.2) * 0.5 + 0.5;
    
    vec3 finalColor = mix(color1, color3, flow * verticalFlow);
    finalColor = mix(finalColor, color2, pow(flow * verticalFlow, 8.0) * 0.25);
    
    float dist = distance(uv, vec2(0.5));
    finalColor *= 1.2 - dist;

    gl_FragColor = vec4(finalColor, 1.0);
}`;
          const cs = (type, src) => {
            const s = gl2.createShader(type);
            gl2.shaderSource(s, src);
            gl2.compileShader(s);
            return s;
          };
          const prog2 = gl2.createProgram();
          gl2.attachShader(prog2, cs(gl2.VERTEX_SHADER, vs));
          gl2.attachShader(prog2, cs(gl2.FRAGMENT_SHADER, fs));
          gl2.linkProgram(prog2);
          gl2.useProgram(prog2);
          const buf2 = gl2.createBuffer();
          gl2.bindBuffer(gl2.ARRAY_BUFFER, buf2);
          gl2.bufferData(gl2.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl2.STATIC_DRAW);
          const pos2 = gl2.getAttribLocation(prog2, 'a_position');
          gl2.enableVertexAttribArray(pos2);
          gl2.vertexAttribPointer(pos2, 2, gl2.FLOAT, false, 0, 0);
          const uTime2 = gl2.getUniformLocation(prog2, 'u_time');
          const uRes2 = gl2.getUniformLocation(prog2, 'u_resolution');
          const render2 = (t) => {
            if (!testCanvas || !gl2) return;
            gl2.viewport(0, 0, testCanvas.width, testCanvas.height);
            if (uTime2) gl2.uniform1f(uTime2, t * 0.001);
            if (uRes2) gl2.uniform2f(uRes2, testCanvas.width, testCanvas.height);
            gl2.drawArrays(gl2.TRIANGLE_STRIP, 0, 4);
            requestAnimationFrame(render2);
          };
          render2(0);
        }
      }
    }

    // 3. Custom Cursor Logic (Desktop only)
    if (breakpoint === 'desktop') {
      const cursor = document.getElementById('cursor');
      if (cursor) {
        cursorListener = (e) => {
          cursor.style.left = e.clientX + 'px';
          cursor.style.top = e.clientY + 'px';
          cursor.style.opacity = '1';
        };
        document.addEventListener('mousemove', cursorListener);

        // Snap active state events
        const updateSnaps = () => {
          const targets = document.querySelectorAll('a, button, .weather-btn');
          targets.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
          });
        };
        updateSnaps();
      }

      // Parallax Interactive Layers
      mouseMoveListener = (e) => {
        const layers = document.querySelectorAll('.parallax-layer');
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        layers.forEach(layer => {
          const depth = layer.getAttribute('data-depth') || 0.05;
          const movementX = x * depth * 20;
          const movementY = y * depth * 20;
          layer.style.transform = `translate3d(${movementX}px, ${movementY}px, 0)`;
        });
      };
      window.addEventListener('mousemove', mouseMoveListener);
    }

    // 4. Interactive Atmospheric Morphing Event handlers
    const weatherBtns = document.querySelectorAll('.weather-btn');
    const wrapper = document.getElementById('landing-wrapper');

    weatherBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        weatherBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const stateWeather = btn.getAttribute('data-weather');
        activeWeather = stateWeather;

        // Apply visual container accents
        if (wrapper) {
          wrapper.className = `font-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen relative text-on-surface bg-gradient-to-b from-[#0a0a0f] to-[#020203] weather-theme-${stateWeather}`;
        }

        // Apply shader config uniforms targets
        const config = weatherConfigs[stateWeather] || weatherConfigs.sunny;
        targetColor1 = config.color1;
        targetColor2 = config.color2;
        targetColor3 = config.color3;
        targetSpeed = config.speed;

        updateWeatherData(stateWeather);
      });
    });

    // 5. Mobile Drawer functionality
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileDrawer = document.getElementById('mobile-menu-drawer');

    if (mobileMenuBtn && mobileDrawer && mobileOverlay) {
      const openDrawer = () => {
        mobileOverlay.classList.remove('hidden');
        setTimeout(() => {
          mobileOverlay.classList.add('opacity-100');
          mobileOverlay.classList.remove('pointer-events-none');
          mobileDrawer.classList.remove('-translate-x-full');
        }, 10);
      };

      const closeDrawer = () => {
        mobileOverlay.classList.remove('opacity-100');
        mobileOverlay.classList.add('pointer-events-none');
        mobileDrawer.classList.add('-translate-x-full');
        setTimeout(() => {
          mobileOverlay.classList.add('hidden');
        }, 300);
      };

      mobileMenuBtn.addEventListener('click', openDrawer);
      if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeDrawer);
      mobileOverlay.addEventListener('click', closeDrawer);
    }

    // 6. Scroll reveals and Nav layout behavior
    const nav = document.getElementById('top-nav');
    scrollListener = () => {
      const currentScroll = window.pageYOffset;
      if (nav) {
        if (currentScroll <= 0) {
          nav.classList.remove('shadow-lg', 'bg-surface/60');
          nav.classList.add('bg-surface/10');
        } else {
          nav.classList.add('shadow-lg', 'bg-surface/60');
          nav.classList.remove('bg-surface/10');
        }
      }
    };
    window.addEventListener('scroll', scrollListener);

    // 7. Intersection Observer for Scroll Reveals
    const panels = document.querySelectorAll('.glass-card, .glass-panel');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      }, { threshold: 0.1 });

      panels.forEach(panel => {
        panel.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        observer.observe(panel);
      });
    } else {
      panels.forEach(panel => {
        panel.classList.remove('opacity-0', 'translate-y-10');
      });
    }

    // 8. Interactive Bento Widgets Animation
    const iotTemp = document.getElementById('widget-iot-temp');
    const iotHum = document.getElementById('widget-iot-humidity');
    if (iotTemp && iotHum) {
      let baseTemp = 24.5;
      let baseHum = 58;
      const widgetInterval = setInterval(() => {
        if (!document.getElementById('widget-iot-temp')) {
          clearInterval(widgetInterval);
          return;
        }
        baseTemp += (Math.random() - 0.5) * 0.2;
        baseHum += Math.floor((Math.random() - 0.5) * 2);
        iotTemp.textContent = `${baseTemp.toFixed(1)}°C`;
        iotHum.textContent = `${baseHum}%`;
      }, 3000);
    }

    // 9. Scale Interaction on Buttons
    document.querySelectorAll('button, a').forEach(btn => {
      btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.97)';
      });
      btn.addEventListener('mouseup', () => {
        btn.style.transform = 'scale(1)';
      });
    });

    // Synchronize preset data for initial active weather state
    updateWeatherData(activeWeather);
  }
};
