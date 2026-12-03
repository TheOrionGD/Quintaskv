// Sidebar navigation for desktop (width >= 1024px)
export function sidebarTemplate(state, activeTab = "home") {
  const user = state.user || { fullName: "User", plan: "Free Plan" };
  const initials = user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";
  
  const linkClass = (tab) => 
    tab === activeTab 
      ? "flex items-center gap-4 p-4 bg-secondary-container dark:bg-secondary-fixed text-on-secondary-container dark:text-on-secondary-fixed font-bold rounded-lg transition-all duration-300" 
      : "flex items-center gap-4 p-4 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container dark:hover:bg-surface-container-highest rounded-lg transition-all duration-300";

  return `
    <aside class="hidden lg:flex flex-col w-80 h-screen bg-surface-container-lowest dark:bg-surface-container-low shadow-xl z-30 transition-all duration-300 ease-in-out p-container-padding gap-base border-r border-outline-variant">
      <div class="mb-8 px-4 py-2">
        <h1 class="font-headline-md text-headline-md text-primary tracking-tight">Zorynth-Radar</h1>
      </div>
      <nav class="flex flex-col gap-2 flex-grow overflow-y-auto custom-scrollbar">
        <a class="${linkClass("home")}" href="#/dashboard">
          <span class="material-symbols-outlined">home</span>
          <span class="font-body-md text-body-md">Home</span>
        </a>
        <a class="${linkClass("forecast")}" href="#/forecast">
          <span class="material-symbols-outlined">calendar_month</span>
          <span class="font-body-md text-body-md">Forecast</span>
        </a>
        <a class="${linkClass("search")}" href="#/search">
          <span class="material-symbols-outlined">map</span>
          <span class="font-body-md text-body-md">Weather Search</span>
        </a>
        <a class="${linkClass("saved")}" href="#/locations">
          <span class="material-symbols-outlined">bookmark</span>
          <span class="font-body-md text-body-md">Saved Locations</span>
        </a>
        <a class="${linkClass("vault")}" href="#/vault">
          <span class="material-symbols-outlined">storage</span>
          <span class="font-body-md text-body-md">Data Vault</span>
        </a>
        <div class="my-3 border-t border-surface-variant/30"></div>
        <span class="px-4 text-[9px] font-label-caps text-outline uppercase tracking-wider block mb-2">Meteorological Subsystems</span>
        <a class="${linkClass("cyclone")}" href="#/cyclone">
          <span class="material-symbols-outlined">cyclone</span>
          <span class="font-body-md text-body-md">Storm Tracking</span>
        </a>
        <a class="${linkClass("precipitation")}" href="#/precipitation">
          <span class="material-symbols-outlined">water_drop</span>
          <span class="font-body-md text-body-md">Precipitation Partition</span>
        </a>
        <a class="${linkClass("intelligence")}" href="#/intelligence">
          <span class="material-symbols-outlined">sensors</span>
          <span class="font-body-md text-body-md">Climate Intelligence</span>
        </a>
        <a class="${linkClass("wind")}" href="#/wind">
          <span class="material-symbols-outlined">air</span>
          <span class="font-body-md text-body-md">Wind Vectors</span>
        </a>
        <a class="${linkClass("uv")}" href="#/uv">
          <span class="material-symbols-outlined">brightness_high</span>
          <span class="font-body-md text-body-md">UV Analytics</span>
        </a>
        <div class="my-6 border-t border-surface-variant/50"></div>
        <div class="flex items-center gap-4 px-4 py-3">
          ${user.avatar 
            ? `<img alt="Profile" class="w-10 h-10 rounded-full object-cover border border-outline-variant" src="${user.avatar}"/>`
            : `<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">${initials}</div>`
          }
          <div class="flex flex-col">
            <span class="text-body-md font-bold text-on-surface">${user.fullName}</span>
            <span class="text-[10px] text-outline-variant uppercase tracking-widest font-bold">${user.plan}</span>
          </div>
        </div>
        <a class="${linkClass("settings")}" href="#/settings">
          <span class="material-symbols-outlined">person</span>
          <span class="font-body-md text-body-md">Account Settings</span>
        </a>
        <a class="${linkClass("alerts")}" href="#/alerts">
          <span class="material-symbols-outlined">notifications_active</span>
          <span class="font-body-md text-body-md">Alerts Management</span>
        </a>
        <a class="${linkClass("export")}" href="#/export">
          <span class="material-symbols-outlined">picture_as_pdf</span>
          <span class="font-body-md text-body-md">PDF Export</span>
        </a>
        <a class="${linkClass("support")}" href="#/support">
          <span class="material-symbols-outlined">help</span>
          <span class="font-body-md text-body-md">Help & Support</span>
        </a>
      </nav>
      <div class="px-2 pb-4">
        <button id="sidebar-logout" class="w-full flex items-center gap-3 py-3 px-4 text-error hover:bg-error-container/20 rounded-lg transition-all text-left">
          <span class="material-symbols-outlined">logout</span>
          <span class="font-body-lg text-body-lg">Logout</span>
        </button>
      </div>
    </aside>
  `;
}

// Header for top panel
export function headerTemplate(state, title = "") {
  const user = state.user || { fullName: "User" };
  const initials = user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";
  
  return `
    <header class="sticky top-0 w-full z-50 backdrop-blur-md bg-surface/80 dark:bg-surface-dim/80 shadow-sm flex justify-between items-center px-container-padding h-touch-target">
      <div class="flex items-center gap-4">
        <button id="mobile-menu-trigger" class="material-symbols-outlined text-primary lg:hidden p-2 hover:bg-surface-container-highest transition-colors active:scale-95 duration-200">menu</button>
        <h1 class="font-headline-sm text-headline-sm text-primary">${title}</h1>
      </div>
      <div class="flex items-center gap-4">
        <button id="manual-refresh-btn" class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-full p-2 active:scale-95 duration-200" title="Refresh Live Data">refresh</button>
        <a href="#/alerts" class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-full p-2 active:scale-95 duration-200">notifications</a>
        <a href="#/settings" class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-full p-2 active:scale-95 duration-200">settings</a>
        <a href="#/settings" class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs border border-outline-variant overflow-hidden">
          ${user.avatar 
            ? `<img alt="Profile" class="w-full h-full object-cover rounded-full" src="${user.avatar}"/>`
            : initials
          }
        </a>
      </div>
    </header>
  `;
}

// Bottom navigation for mobile viewports
export function bottomNavTemplate(state, activeTab = "home") {
  const activeClass = (tab) => 
    tab === activeTab
      ? "flex flex-col items-center justify-center bg-primary-container dark:bg-primary-fixed text-on-primary-container dark:text-on-primary-fixed rounded-xl px-4 py-1 active:scale-90 transition-all duration-150 shadow-sm"
      : "flex flex-col items-center justify-center text-on-surface-variant dark:text-outline px-4 py-1 hover:bg-surface-container-high active:scale-90 transition-all duration-150";

  return `
    <nav class="lg:hidden fixed bottom-0 left-0 w-full z-50 backdrop-blur-md bg-surface/80 dark:bg-surface-dim/80 shadow-lg flex justify-around items-center h-16 px-container-padding pb-safe border-t border-outline-variant/30">
      <a class="${activeClass("home")}" href="#/dashboard">
        <span class="material-symbols-outlined">home</span>
        <span class="font-label-caps text-label-caps mt-1">Home</span>
      </a>
      <a class="${activeClass("forecast")}" href="#/forecast">
        <span class="material-symbols-outlined">calendar_month</span>
        <span class="font-label-caps text-label-caps mt-1">Forecast</span>
      </a>
      <a class="${activeClass("search")}" href="#/search">
        <span class="material-symbols-outlined">map</span>
        <span class="font-label-caps text-label-caps mt-1">Search</span>
      </a>
      <a class="${activeClass("saved")}" href="#/locations">
        <span class="material-symbols-outlined">bookmark</span>
        <span class="font-label-caps text-label-caps mt-1">Saved</span>
      </a>
    </nav>
  `;
}

// Mobile Slide-out Drawer Menu Component
export function mobileDrawerTemplate(state) {
  const user = state.user || { fullName: "User", plan: "Free Plan", email: "" };
  const initials = user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";

  return `
    <div id="mobile-drawer-overlay" class="fixed inset-0 bg-black/40 z-[90] hidden transition-opacity duration-300 opacity-0 pointer-events-none"></div>
    <div id="mobile-drawer" class="fixed inset-y-0 left-0 z-[100] flex flex-col py-6 bg-surface-container-lowest dark:bg-surface-container-low shadow-2xl h-full w-80 rounded-r-xl transition-transform duration-300 -translate-x-full">
      <div class="px-6 pb-6 border-b border-surface-variant">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-lg border border-outline-variant overflow-hidden">
            ${user.avatar 
              ? `<img alt="Profile" class="w-full h-full object-cover rounded-full" src="${user.avatar}"/>`
              : initials
            }
          </div>
          <div>
            <p class="font-body-lg text-body-lg text-primary font-bold">${user.fullName}</p>
            <p class="text-xs text-outline">${user.plan}</p>
          </div>
        </div>
      </div>
      <nav class="mt-6 flex-1 space-y-1">
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/dashboard">
          <span class="material-symbols-outlined">home</span>
          <span class="font-body-lg text-body-lg">Home Console</span>
        </a>
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/settings">
          <span class="material-symbols-outlined">settings</span>
          <span class="font-body-lg text-body-lg">Account Settings</span>
        </a>
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/alerts">
          <span class="material-symbols-outlined">notifications_active</span>
          <span class="font-body-lg text-body-lg">Alert Configurations</span>
        </a>
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/export">
          <span class="material-symbols-outlined">picture_as_pdf</span>
          <span class="font-body-lg text-body-lg">PDF Reports</span>
        </a>
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/vault">
          <span class="material-symbols-outlined">storage</span>
          <span class="font-body-lg text-body-lg">Data Vault</span>
        </a>
        <a class="flex items-center gap-3 py-3 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/support">
          <span class="material-symbols-outlined">help_outline</span>
          <span class="font-body-lg text-body-lg">Support Center</span>
        </a>
        <div class="my-2 border-t border-surface-variant/30"></div>
        <span class="px-6 text-[8px] font-label-caps text-outline uppercase tracking-wider block mb-1">METEOROLOGICAL SUBSYSTEMS</span>
        <a class="flex items-center gap-3 py-2.5 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/cyclone">
          <span class="material-symbols-outlined text-primary">cyclone</span>
          <span class="font-body-lg text-body-md">Storm Tracking</span>
        </a>
        <a class="flex items-center gap-3 py-2.5 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/precipitation">
          <span class="material-symbols-outlined text-primary">water_drop</span>
          <span class="font-body-lg text-body-md">Precipitation Partition</span>
        </a>
        <a class="flex items-center gap-3 py-2.5 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/intelligence">
          <span class="material-symbols-outlined text-primary">sensors</span>
          <span class="font-body-lg text-body-md">Climate Intelligence</span>
        </a>
        <a class="flex items-center gap-3 py-2.5 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/wind">
          <span class="material-symbols-outlined text-primary">air</span>
          <span class="font-body-lg text-body-md">Wind Vectors</span>
        </a>
        <a class="flex items-center gap-3 py-2.5 px-4 mx-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all" href="#/uv">
          <span class="material-symbols-outlined text-primary">brightness_high</span>
          <span class="font-body-lg text-body-md">UV Analytics</span>
        </a>
      </nav>
      <div class="px-2 pb-4">
        <button id="drawer-logout" class="w-full flex items-center gap-3 py-3 px-4 text-error hover:bg-error-container/20 rounded-lg transition-all text-left">
          <span class="material-symbols-outlined">logout</span>
          <span class="font-body-lg text-body-lg">Logout</span>
        </button>
      </div>
    </div>
  `;
}

// Bind basic drawer toggle events and search redirects
export function bindLayoutEvents(state, routerInstance) {
  // Mobile drawer bindings
  const drawerOverlay = document.getElementById("mobile-drawer-overlay");
  const drawer = document.getElementById("mobile-drawer");
  const menuTrigger = document.getElementById("mobile-menu-trigger");

  const openDrawer = () => {
    if (!drawer || !drawerOverlay) return;
    drawerOverlay.classList.remove("hidden");
    setTimeout(() => {
      drawerOverlay.classList.add("opacity-100");
      drawerOverlay.classList.remove("pointer-events-none");
      drawer.classList.remove("-translate-x-full");
    }, 10);
  };

  const closeDrawer = () => {
    if (!drawer || !drawerOverlay) return;
    drawerOverlay.classList.remove("opacity-100");
    drawerOverlay.classList.add("pointer-events-none");
    drawer.classList.add("-translate-x-full");
    setTimeout(() => {
      drawerOverlay.classList.add("hidden");
    }, 300);
  };

  if (menuTrigger) {
    menuTrigger.addEventListener("click", openDrawer);
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", closeDrawer);
  }

  // Logout actions
  const triggerLogout = async () => {
    try {
      const { API, showToast } = await import("../api.js");
      await API.auth.logout();
      state.user = null;
      showToast("Logged out successfully.");
      window.location.hash = "#/login";
    } catch (e) {
      console.error("Logout failed:", e);
    }
  };

  const sidebarLogout = document.getElementById("sidebar-logout");
  const drawerLogout = document.getElementById("drawer-logout");

  if (sidebarLogout) sidebarLogout.addEventListener("click", triggerLogout);
  if (drawerLogout) drawerLogout.addEventListener("click", triggerLogout);



  // Manual refresh button binding
  const refreshBtn = document.getElementById("manual-refresh-btn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", async () => {
      try {
        const { showToast } = await import("../api.js");
        const { default: router } = await import("../router.js");
        showToast("Synchronizing live meteorological variables...", "info");
        router.renderCurrentView();
      } catch (err) {
        console.error("Manual refresh failed:", err);
      }
    });
  }
}

// Default desktop page wrapper layout
export function defaultDesktopLayout(state, activeTab, title, contentHtml) {
  return `
    <div class="flex min-h-screen overflow-hidden bg-background">
      ${sidebarTemplate(state, activeTab)}
      
      <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
        ${headerTemplate(state, title)}
        
        <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
          ${contentHtml}
        </div>
      </main>
    </div>
  `;
}

// Default mobile page wrapper layout
export function defaultMobileLayout(state, activeTab, title, contentHtml) {
  return `
    <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
      <div class="flex items-center gap-2">
        <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
        <span class="font-display-lg text-display-lg-mobile text-primary">${title}</span>
      </div>
    </header>
    
    ${mobileDrawerTemplate(state)}
    
    <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
      ${contentHtml}
    </main>
    
    ${bottomNavTemplate(state, activeTab)}
  `;
}

