import { showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "support")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "Support Console")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20">
            <header>
              <h2 class="font-headline-md text-headline-md text-on-background">Help & Support</h2>
              <p class="text-body-md text-outline">Search documentation or submit a support ticket to the operations center</p>
            </header>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-card-gap">
              <!-- Contact Ticket Form -->
              <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 card-shadow space-y-5">
                <h3 class="font-headline-sm text-headline-sm">Submit Operations Ticket</h3>
                <form id="support-form" class="space-y-4" onsubmit="return false;">
                  <div>
                    <label class="block text-xs font-bold text-outline mb-1 uppercase">Ticket Category</label>
                    <select id="support-category" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md">
                      <option value="technical">Technical Station Glitch</option>
                      <option value="billing">Plan & Billing Queries</option>
                      <option value="data">Doppler Data Anomaly</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-outline mb-1 uppercase">Operational Message</label>
                    <textarea id="support-message" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md h-32 placeholder:text-outline" placeholder="Describe the anomaly or issue encountered..." required></textarea>
                  </div>
                  <button type="submit" class="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm py-3 rounded-xl transition-all">Submit Ticket</button>
                </form>
              </section>
              
              <!-- FAQs section -->
              <section class="lg:col-span-2 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 card-shadow space-y-6">
                <h3 class="font-headline-sm text-headline-sm text-on-surface">Frequently Answered Questions</h3>
                <div class="space-y-4">
                  <div class="border-b border-outline-variant/20 pb-4">
                    <h4 class="font-body-lg text-body-lg text-primary font-bold">1. How accurate are the live doppler radar maps?</h4>
                    <p class="text-sm text-on-surface-variant mt-1 leading-relaxed">The radar maps are synced directly with the NOAA Doppler radar indexes and have a 100m geographic precision resolving every 15 minutes.</p>
                  </div>
                  <div class="border-b border-outline-variant/20 pb-4">
                    <h4 class="font-body-lg text-body-lg text-primary font-bold">2. How are custom metrics threshold alerts processed?</h4>
                    <p class="text-sm text-on-surface-variant mt-1 leading-relaxed">The backend server polls live weather updates at configured coordinates. If any value exceeds or drops below your active criteria, mobile browser push notifications are generated instantly.</p>
                  </div>
                  <div class="border-b border-outline-variant/20 pb-4">
                    <h4 class="font-body-lg text-body-lg text-primary font-bold">3. How can I export data for external analytics?</h4>
                    <p class="text-sm text-on-surface-variant mt-1 leading-relaxed">Navigate to the PDF Exporter tool. Select your target station and download a compiled PDF document report featuring complete forecasts, UV metrics, and air quality indices.</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mobileTemplate(state) {
    return `
      <header class="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-container-padding py-4 w-full z-50 fixed top-0 sticky border-b border-outline-variant/30">
        <div class="flex items-center gap-2">
          <span id="mobile-menu-trigger" class="material-symbols-outlined text-primary cursor-pointer p-1">menu</span>
          <span class="font-display-lg text-display-lg-mobile text-primary">Help & Support</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-outline-variant/30 space-y-4">
          <h3 class="font-headline-sm text-headline-sm text-on-surface">Submit Support Request</h3>
          <form id="support-form" class="space-y-4" onsubmit="return false;">
            <div>
              <textarea id="support-message" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md h-28 placeholder:text-outline" placeholder="Message content..." required></textarea>
            </div>
            <button type="submit" class="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm py-3 rounded-xl active:scale-95 transition-transform">Send Ticket</button>
          </form>
        </section>
      </main>
      
      ${bottomNavTemplate(state, "support")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const form = document.getElementById("support-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = document.getElementById("support-message").value.trim();
        if (msg) {
          showToast("Operations ticket submitted successfully!");
          form.reset();
        }
      });
    }
  }
};
