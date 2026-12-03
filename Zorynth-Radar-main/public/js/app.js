import { API } from "./api.js";
import router from "./router.js";

// Global App State
const appState = {
  user: null,
  savedLocations: [],
  alerts: [],
  selectedCity: null, // Track currently focused city/coordinates
};

// Check for active login session on startup
async function initApp() {
  try {
    const response = await API.auth.getSession();
    if (response && response.success) {
      appState.user = response.data;
      
      // Apply theme settings
      applyTheme(appState.user.settings?.theme || "light");
    }
  } catch (err) {
    console.log("No active user session found on startup.");
  } finally {
    // Initialize routing with global state
    router.init(appState);
  }
}

// Global theme toggler helper
export function applyTheme(theme) {
  const html = document.documentElement;
  if (theme === "dark") {
    html.classList.add("dark");
    html.classList.remove("light");
  } else {
    html.classList.add("light");
    html.classList.remove("dark");
  }
}

// Start application
document.addEventListener("DOMContentLoaded", initApp);
export { appState };
