import { API, showToast } from "../api.js";
import { applyTheme } from "../app.js";

export default {
  desktopTemplate(state) {
    return `
      <main class="flex h-screen w-full overflow-hidden bg-surface">
        <!-- Left Side: Visual/Photography Section -->
        <section class="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
          <div class="absolute inset-0 z-0">
            <img alt="Atmospheric weather scene" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4M9Yg1PXKWrHdKm2tiBILx2WaWMUBcngq77XZfuDaMZtTN7B9mz4-EvsXKYBtxfnMvqSJsF5__dvoZWJ2ekphnapnRpTPOAlGW7C35JwWbA9aveF4lDyppwMVWDpRSEDvn_QxAtGDveJI2A26qcN8vzkDxQlxRe9UL3qLvpIHXzfWEl5cG4xaePkyqBq7qZ1b0vyXC8aqEhtwsWUORTCA2wAbMyf07AJN7FJu0lGrXQSFMh4wK03K-SPTIerAU0_Y0fc1r_-piOWv"/>
            <div class="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
            <div class="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent"></div>
          </div>
          <!-- Glassmorphic Logo Overlay -->
          <div class="relative z-10 glass-effect p-12 rounded-3xl max-w-md mx-8 flex flex-col items-center text-center animate-fade-in">
            <div class="w-20 h-20 bg-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-xl">
              <span class="material-symbols-outlined text-on-primary-container text-5xl" style="font-variation-settings: 'FILL' 1;">
                cloud_sync
              </span>
            </div>
            <h1 class="font-display-lg text-display-lg text-white mb-4">SkyLogic Pro</h1>
            <p class="font-body-lg text-body-lg text-white/90">
              High-fidelity meteorological insights for enterprise data management. Experience atmospheric intelligence at scale.
            </p>
            <div class="mt-8 flex gap-4">
              <div class="flex flex-col items-center px-4 py-2 bg-white/10 rounded-xl">
                <span class="font-label-caps text-label-caps text-white/70">RELIABILITY</span>
                <span class="font-headline-sm text-headline-sm text-white">99.9%</span>
              </div>
              <div class="flex flex-col items-center px-4 py-2 bg-white/10 rounded-xl">
                <span class="font-label-caps text-label-caps text-white/70">PRECISION</span>
                <span class="font-headline-sm text-headline-sm text-white">100m</span>
              </div>
            </div>
          </div>
        </section>
        
        <!-- Right Side: Login Form Section -->
        <section class="w-full lg:w-1/2 flex flex-col items-center justify-center px-container-padding bg-surface">
          <div class="w-full max-w-[440px]">
            <header class="mb-10">
              <div class="lg:hidden flex items-center gap-3 mb-6">
                <span class="material-symbols-outlined text-primary text-4xl" style="font-variation-settings: 'FILL' 1;">cloud_sync</span>
                <span class="font-headline-md text-headline-md text-primary">SkyLogic Pro</span>
              </div>
              <h2 class="font-display-lg-mobile text-display-lg-mobile lg:font-display-lg lg:text-display-lg text-on-surface mb-2">Welcome Back</h2>
              <p class="font-body-lg text-body-lg text-on-surface-variant">Access your professional weather console</p>
            </header>
            
            <form id="login-form" class="space-y-6" onsubmit="return false;">
              <div class="space-y-2">
                <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="email">WORK EMAIL / USERNAME</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                  <input class="w-full h-touch-target pl-12 pr-4 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="email" placeholder="name@company.com or username" required type="text"/>
                </div>
              </div>
              
              <div class="space-y-2">
                <div class="flex justify-between items-end px-1">
                  <label class="font-label-caps text-label-caps text-on-surface-variant" for="password">PASSWORD</label>
                  <a class="font-label-caps text-label-caps text-primary hover:underline transition-all" href="#/support">Forgot Password?</a>
                </div>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                  <input class="w-full h-touch-target pl-12 pr-12 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="password" placeholder="••••••••" required type="password"/>
                  <button id="toggle-password-btn" class="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors" type="button">
                    <span class="material-symbols-outlined">visibility</span>
                  </button>
                </div>
              </div>
              
              <div class="flex items-center gap-3">
                <input class="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" id="remember" type="checkbox"/>
                <label class="font-body-md text-body-md text-on-surface-variant select-none cursor-pointer" for="remember">Stay signed in for 30 days</label>
              </div>
              
              <button type="submit" class="w-full h-[56px] bg-secondary-container hover:bg-secondary text-on-secondary font-headline-sm text-headline-sm rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group">
                Sign In to Console
                <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </form>

            
            <footer class="mt-12 text-center">
              <p class="font-body-md text-body-md text-on-surface-variant">
                Don't have an account? 
                <a class="text-primary font-bold hover:underline" href="#/signup">Create Account</a>
              </p>
            </footer>
          </div>
        </section>
      </main>
    `;
  },

  mobileTemplate(state) {
    return `
      <div class="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-fixed/30 blur-[120px] animate-float"></div>
        <div class="absolute bottom-[-5%] right-[-5%] w-[35%] h-[35%] rounded-full bg-tertiary-fixed/40 blur-[100px] animate-float" style="animation-delay: -2s;"></div>
      </div>
      <main class="relative z-10 w-full max-w-[440px] mx-auto p-4 flex min-h-screen items-center justify-center">
        <div class="glass-card rounded-[32px] p-8 w-full shadow-2xl transition-all duration-300">
          <div class="flex flex-col items-center mb-10">
            <div class="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <span class="material-symbols-outlined text-[32px] text-on-primary-container" style="font-variation-settings: 'FILL' 1;">cloud</span>
            </div>
            <h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight mb-2">Zorynth-Radar</h1>
            <p class="font-body-lg text-body-lg text-on-surface-variant">Welcome Back</p>
          </div>
          
          <form class="space-y-6" id="login-form" onsubmit="return false;">
            <div class="space-y-2">
              <label class="font-label-caps text-label-caps text-on-surface-variant px-1" for="email">Email Address</label>
              <div class="relative group">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input class="w-full h-14 pl-12 pr-4 bg-surface-container-low border-2 border-transparent rounded-2xl focus:border-primary focus:ring-0 transition-all font-body-md placeholder:text-outline" id="email" placeholder="name@company.com" required type="text"/>
              </div>
            </div>
            
            <div class="space-y-2">
              <div class="flex justify-between items-end px-1">
                <label class="font-label-caps text-label-caps text-on-surface-variant" for="password">Password</label>
                <a class="font-label-caps text-label-caps text-primary hover:underline" href="#/support">Forgot Password?</a>
              </div>
              <div class="relative group">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
                <input class="w-full h-14 pl-12 pr-12 bg-surface-container-low border-2 border-transparent rounded-2xl focus:border-primary focus:ring-0 transition-all font-body-md placeholder:text-outline" id="password" placeholder="••••••••" required type="password"/>
                <button class="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant transition-colors p-1" id="toggle-password-btn" type="button">
                  <span class="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>
            
            <div class="flex items-center space-x-3 px-1">
              <input class="w-5 h-5 rounded-md border-outline text-primary focus:ring-primary/20 bg-surface-container-low transition-all cursor-pointer" id="remember" type="checkbox"/>
              <label class="font-body-md text-body-md text-on-surface-variant cursor-pointer select-none" for="remember">Remember Me</label>
            </div>
            
            <button class="w-full h-14 bg-secondary-container text-on-secondary font-headline-sm text-headline-sm rounded-2xl shadow-lg shadow-secondary-container/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2" type="submit">
              Login
              <span class="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>
          
          <div class="mt-8 text-center">
            <p class="font-body-md text-body-md text-on-surface-variant">
              New here? 
              <a class="font-body-lg text-body-lg text-primary font-bold ml-1 hover:underline" href="#/signup">Create Account</a>
            </p>
          </div>
        </div>
      </main>
    `;
  },

  async init(state, params, breakpoint) {
    const form = document.getElementById("login-form");
    const togglePasswordBtn = document.getElementById("toggle-password-btn");
    const passwordInput = document.getElementById("password");

    // Toggle password interaction
    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener("click", () => {
        const icon = togglePasswordBtn.querySelector(".material-symbols-outlined") || togglePasswordBtn;
        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          icon.textContent = "visibility_off";
        } else {
          passwordInput.type = "password";
          icon.textContent = "visibility";
        }
      });
    }

    // Submit handler
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = passwordInput.value;

        try {
          const res = await API.auth.login(email, password);
          if (res.success) {
            state.user = res.data;
            applyTheme(state.user.settings?.theme || "light");
            showToast(`Welcome back, ${state.user.fullName}!`);
            window.location.hash = "#/dashboard";
          }
        } catch (err) {
          console.error("Login failed:", err);
        }
      });
    }
  }
};
