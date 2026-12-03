import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";
import { applyTheme } from "../app.js";

export default {
  desktopTemplate(state) {
    const user = state.user || { fullName: "", email: "", plan: "" };
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "settings")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Account Console")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <h2 class="font-headline-md text-headline-md text-on-background">Account Settings</h2>
              <p class="text-body-md text-outline">Manage console access, subscription plans, and unit measurements</p>
            </header>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-card-gap">
              <!-- Left: profile card -->
              <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 card-shadow flex flex-col items-center text-center justify-center gap-4">
                <div class="relative group cursor-pointer" id="avatar-upload-container">
                  <!-- Hidden File Input -->
                  <input type="file" id="settings-avatar-input" class="hidden" accept="image/*" />
                  
                  <!-- Rotating circular border animation (if no avatar is uploaded) -->
                  ${!user.avatar ? `
                    <div class="absolute -inset-1.5 rounded-full border-2 border-dashed border-primary animate-spin-slow"></div>
                  ` : ""}
                  
                  <!-- Main Avatar Element -->
                  <div class="w-24 h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-display-lg text-3xl font-extrabold shadow-md border-4 border-white relative overflow-hidden">
                    ${user.avatar 
                      ? `<img id="avatar-preview-img" alt="Avatar" class="w-full h-full object-cover rounded-full" src="${user.avatar}"/>`
                      : (user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U")
                    }
                  </div>
                  
                  <!-- Pencil Icon (if no avatar is uploaded) -->
                  ${!user.avatar ? `
                    <div class="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:bg-primary-container transition-colors animate-pulse">
                      <span class="material-symbols-outlined text-sm font-bold">edit</span>
                    </div>
                  ` : ""}
                </div>
                <div>
                  <h3 class="font-headline-sm text-headline-sm text-on-surface">${user.fullName}</h3>
                  <span class="text-xs text-outline block mb-3">${user.email}</span>
                  <span class="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">${user.plan}</span>
                </div>
              </section>
              
              <!-- Right: Form settings -->
              <section class="lg:col-span-2 bg-surface-container-lowest dark:bg-surface-container-low p-8 rounded-2xl border border-outline-variant/30 card-shadow">
                <h3 class="font-headline-sm text-headline-sm text-on-surface mb-6">Security & Preferences</h3>
                <form id="settings-form" class="space-y-6" onsubmit="return false;">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label class="block text-xs font-bold text-outline uppercase ml-1">Full Name</label>
                      <input id="settings-name" type="text" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" value="${user.fullName}" required/>
                    </div>
                    <div class="space-y-2">
                      <label class="block text-xs font-bold text-outline uppercase ml-1">Work Email</label>
                      <input id="settings-email" type="email" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" value="${user.email}" required/>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label class="block text-xs font-bold text-outline uppercase ml-1">Theme (Appearance)</label>
                      <select id="settings-theme" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md">
                        <option value="light" ${user.settings?.theme === 'light' ? 'selected' : ''}>Light Theme</option>
                        <option value="dark" ${user.settings?.theme === 'dark' ? 'selected' : ''}>Dark Theme (Meteorological Mode)</option>
                      </select>
                    </div>
                    <div class="space-y-2">
                      <label class="block text-xs font-bold text-outline uppercase ml-1">Measurement Units</label>
                      <select id="settings-units" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md">
                        <option value="metric" ${user.settings?.units === 'metric' ? 'selected' : ''}>Metric (Celsius, km/h)</option>
                        <option value="imperial" ${user.settings?.units === 'imperial' ? 'selected' : ''}>Imperial (Fahrenheit, mph)</option>
                      </select>
                    </div>
                  </div>
                  
                  <div class="space-y-2 pt-4 border-t border-outline-variant/30">
                    <label class="block text-xs font-bold text-outline uppercase ml-1">Change Password (Leave blank to keep current)</label>
                    <input id="settings-password" type="password" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" placeholder="••••••••••••"/>
                  </div>
                  
                  <button type="submit" class="w-full md:w-auto bg-primary hover:bg-primary-container text-on-primary font-headline-sm px-8 py-3.5 rounded-xl shadow-md active:scale-95 transition-transform">Save Parameters</button>
                </form>
              </section>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state) {
    const user = state.user || { fullName: "", email: "", plan: "" };
    return `
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">Settings</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-outline-variant/30 space-y-5 flex flex-col items-center">
          <h3 class="font-headline-sm text-headline-sm text-on-surface self-start">Update Profile</h3>
          
          <div class="relative group cursor-pointer mb-2" id="avatar-upload-container-mobile">
            <!-- Rotating circular border animation (if no avatar is uploaded) -->
            ${!user.avatar ? `
              <div class="absolute -inset-1.5 rounded-full border-2 border-dashed border-primary animate-spin-slow"></div>
            ` : ""}
            
            <!-- Main Avatar Element -->
            <div class="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-display-lg text-2xl font-extrabold shadow-md border-4 border-white relative overflow-hidden">
              ${user.avatar 
                ? `<img id="avatar-preview-img-mobile" alt="Avatar" class="w-full h-full object-cover rounded-full" src="${user.avatar}"/>`
                : (user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U")
              }
            </div>
            
            <!-- Pencil Icon (if no avatar is uploaded) -->
            ${!user.avatar ? `
              <div class="absolute bottom-0 right-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:bg-primary-container transition-colors animate-pulse">
                <span class="material-symbols-outlined text-xs font-bold">edit</span>
              </div>
            ` : ""}
          </div>

          <form id="settings-form" class="space-y-4 w-full" onsubmit="return false;">
            <div>
              <input id="settings-name" type="text" class="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-body-md" value="${user.fullName}" placeholder="Full Name" required/>
            </div>
            <div>
              <input id="settings-email" type="email" class="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-body-md" value="${user.email}" placeholder="Email Address" required/>
            </div>
            <div>
              <select id="settings-theme" class="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-body-md">
                <option value="light" ${user.settings?.theme === 'light' ? 'selected' : ''}>Light Theme</option>
                <option value="dark" ${user.settings?.theme === 'dark' ? 'selected' : ''}>Dark Theme</option>
              </select>
            </div>
            <div>
              <select id="settings-units" class="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-body-md">
                <option value="metric" ${user.settings?.units === 'metric' ? 'selected' : ''}>Metric (°C)</option>
                <option value="imperial" ${user.settings?.units === 'imperial' ? 'selected' : ''}>Imperial (°F)</option>
              </select>
            </div>
            <div>
              <input id="settings-password" type="password" class="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-body-md" placeholder="New Password (optional)"/>
            </div>
            
            <button type="submit" class="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm py-3 rounded-xl active:scale-95 transition-transform">Update Account</button>
          </form>
        </section>
      </main>
      
      ${bottomNavTemplate(state, "settings")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    // Avatar upload interactions
    const avatarContainer = document.getElementById("avatar-upload-container");
    const avatarContainerMobile = document.getElementById("avatar-upload-container-mobile");
    const avatarInput = document.getElementById("settings-avatar-input");

    const triggerFileSelect = () => {
      if (avatarInput) avatarInput.click();
    };

    if (avatarContainer) avatarContainer.addEventListener("click", triggerFileSelect);
    if (avatarContainerMobile) avatarContainerMobile.addEventListener("click", triggerFileSelect);

    if (avatarInput) {
      avatarInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
          showToast("Image size must be less than 2MB", "error");
          return;
        }

        const reader = new FileReader();
        reader.onload = async (event) => {
          const base64Data = event.target.result;
          try {
            const res = await API.user.updateProfile({ avatar: base64Data });
            if (res.success) {
              state.user = res.data;
              showToast("Profile image updated successfully!");
              const { default: router } = await import("../router.js");
              await router.renderCurrentView();
            }
          } catch (err) {
            console.error("Failed to save avatar image", err);
            showToast("Failed to update profile image", "error");
          }
        };
        reader.readAsDataURL(file);
      });
    }

    const form = document.getElementById("settings-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById("settings-name").value.trim();
        const email = document.getElementById("settings-email").value.trim();
        const theme = document.getElementById("settings-theme").value;
        const units = document.getElementById("settings-units").value;
        const password = document.getElementById("settings-password").value;

        const updateData = {
          fullName,
          email,
          settings: { theme, units }
        };

        if (password) {
          updateData.password = password;
        }

        try {
          const res = await API.user.updateProfile(updateData);
          if (res.success) {
            state.user = res.data;
            applyTheme(state.user.settings?.theme || "light");
            showToast("Profile settings saved successfully!");
            // Re-render settings screen to update title indicators
            const { default: router } = await import("../router.js");
            await router.renderCurrentView();
          }
        } catch (err) {
          console.error("Save settings failed:", err);
        }
      });
    }
  }
};
