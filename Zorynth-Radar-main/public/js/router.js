import { API, showToast } from "./api.js";

// Import Views
import splashView from "./views/splash.js";
import landingView from "./views/landing.js";
import loginView from "./views/login.js";
import signupView from "./views/signup.js";
import dashboardView from "./views/dashboard.js";
import searchView from "./views/search.js";
import cityView from "./views/city.js";
import forecastView from "./views/forecast.js";
import locationsView from "./views/locations.js";
import alertsView from "./views/alerts.js";
import settingsView from "./views/settings.js";
import exportView from "./views/export.js";
import supportView from "./views/support.js";
import vaultView from "./views/vault.js";
import precipitationView from "./views/precipitation.js";
import cycloneView from "./views/cyclone.js";
import intelligenceView from "./views/intelligence.js";
import windView from "./views/wind.js";
import uvView from "./views/uv.js";

const routes = {
  splash: { view: splashView, auth: false },
  landing: { view: landingView, auth: false },
  login: { view: loginView, auth: false },
  signup: { view: signupView, auth: false },
  dashboard: { view: dashboardView, auth: true },
  search: { view: searchView, auth: true },
  city: { view: cityView, auth: true },
  forecast: { view: forecastView, auth: true },
  locations: { view: locationsView, auth: true },
  alerts: { view: alertsView, auth: true },
  settings: { view: settingsView, auth: true },
  export: { view: exportView, auth: true },
  support: { view: supportView, auth: true },
  vault: { view: vaultView, auth: true },
  precipitation: { view: precipitationView, auth: true },
  cyclone: { view: cycloneView, auth: true },
  intelligence: { view: intelligenceView, auth: true },
  wind: { view: windView, auth: true },
  uv: { view: uvView, auth: true },
};

class Router {
  constructor() {
    this.appState = null;
    this.currentRoute = null;
    this.lastBreakpoint = this.getBreakpoint();
    this.refreshIntervalId = null;
    this.splashShown = false;
  }

  // Default Screen Size Thresholds
  // Desktop view matches widths >= 1024px
  // Mobile view matches widths < 1024px
  static VIEWPORT_BOUNDS = {
    MOBILE_MAX_WIDTH: 1023,
    DESKTOP_MIN_WIDTH: 1024
  };

  getBreakpoint() {
    const w = window.innerWidth;
    if (w >= Router.VIEWPORT_BOUNDS.DESKTOP_MIN_WIDTH) return "desktop";
    return "mobile";
  }

  init(appState) {
    this.appState = appState;

    // Listen to hash change
    window.addEventListener("hashchange", () => this.handleRouting());
    
    // Listen to window resize to reload templates when crossing breakpoints
    window.addEventListener("resize", () => {
      const bp = this.getBreakpoint();
      if (bp !== this.lastBreakpoint) {
        this.lastBreakpoint = bp;
        console.log(`Crossing breakpoint: now ${bp}. Re-rendering current view.`);
        this.renderCurrentView();
      }
    });

    // Run first routing
    this.handleRouting();
  }

  navigate(path) {
    window.location.hash = path;
  }

  async handleRouting() {
    let hash = window.location.hash.slice(2); // e.g. "dashboard?lat=...&lon=..." or "login"
    let [routePath, queryParamsStr] = hash.split("?");
    
    if (!this.splashShown) {
      this.splashShown = true;
      if (routePath !== "splash") {
        this.navigate("/splash");
        return;
      }
    }
    
    routePath = routePath || "dashboard";

    const queryParams = {};
    if (queryParamsStr) {
      queryParamsStr.split("&").forEach((part) => {
        const [k, v] = part.split("=");
        queryParams[k] = decodeURIComponent(v);
      });
    }

    // Default route mapping if unauthorized or not found
    let route = routes[routePath];
    if (!route) {
      this.navigate("/dashboard");
      return;
    }

    // Check auth requirement
    const isLoggedIn = !!this.appState.user;
    if (route.auth && !isLoggedIn) {
      showToast("Access restricted. Please authenticate.", "info");
      this.navigate("/login");
      return;
    }

    if (!route.auth && isLoggedIn && (routePath === "login" || routePath === "signup")) {
      this.navigate("/dashboard");
      return;
    }

    this.currentRoute = {
      path: routePath,
      view: route.view,
      params: queryParams,
    };

    await this.renderCurrentView();
  }

  async renderCurrentView() {
    if (!this.currentRoute) return;

    const root = document.getElementById("app-root");
    if (!root) return;

    const breakpoint = this.getBreakpoint();
    
    // 1. Get HTML template from View based on current breakpoint
    let htmlContent = "";
    if (breakpoint === "desktop") {
      htmlContent = this.currentRoute.view.desktopTemplate(this.appState, this.currentRoute.params);
    } else {
      htmlContent = this.currentRoute.view.mobileTemplate(this.appState, this.currentRoute.params);
    }

    // Render HTML
    root.innerHTML = htmlContent;

    // 2. Initialize interactive Javascript actions for the view
    if (this.currentRoute.view.init) {
      await this.currentRoute.view.init(this.appState, this.currentRoute.params, breakpoint);
    }

    // 3. Setup auto-refresh interval for live weather consoles (5 minutes)
    if (this.refreshIntervalId) {
      clearInterval(this.refreshIntervalId);
      this.refreshIntervalId = null;
    }

    const isLoggedIn = !!this.appState.user;
    const isWeatherConsole = ["dashboard", "forecast", "locations", "city"].includes(this.currentRoute.path);
    if (isLoggedIn && isWeatherConsole) {
      this.refreshIntervalId = setInterval(() => {
        console.log(`[ROUTER] Auto-refreshing view '${this.currentRoute.path}' with live OpenWeatherMap data.`);
        this.renderCurrentView();
      }, 300000); // 5 minutes
    }
  }
}

const router = new Router();
export default router;
