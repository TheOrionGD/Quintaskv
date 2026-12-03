import { API, showToast } from "../api.js";

export default {
  desktopTemplate(state) {
    return `
      <main class="flex h-screen w-full overflow-hidden bg-surface">
        <!-- Left Side: Visual/Photography Section -->
        <section class="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
          <div class="absolute inset-0 z-0">
            <img alt="Radar satellite atmospheric image" class="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdxB0ebPR3WFHkK19T-7UnWqJUrV9s4KcLfgz4yZGoe9oSdPO1OLLvaZuA9H7lG3UyaLAEVo7h3Yp2nj5IPHG26BlISubV4QpE6Jy553gdeIEzdtlQOvi5Oy2OI135ONcZNaKFVGfkW5e74EDfAodrtx2cvkZZ1IUgyrdXMpQh60hAzCuEE3fiPo5Mpo_mINd0MvGEnjbQoUTY7xSysE7SB-Wks9cn0s-6s29sWRcrzqaPKS4PYoHT4Uraaw8PYXtj17ucwLFZ9im4"/>
            <div class="absolute inset-0 bg-primary/25 mix-blend-multiply"></div>
            <div class="absolute inset-0 bg-gradient-to-tr from-primary/50 to-transparent"></div>
          </div>
          <!-- Glassmorphic Description Card -->
          <div class="relative z-10 glass-effect p-12 rounded-3xl max-w-md mx-8 flex flex-col items-center text-center animate-fade-in">
            <div class="w-20 h-20 bg-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-xl">
              <span class="material-symbols-outlined text-on-primary-container text-5xl" style="font-variation-settings: 'FILL' 1;">
                radar
              </span>
            </div>
            <h1 class="font-display-lg text-display-lg text-white mb-4">Zorynth-Radar</h1>
            <p class="font-body-lg text-body-lg text-white/90">
              Join the global network of atmospheric operators. Access hyper-local climate intelligence, predictive model variables, and real-time convective storm grids.
            </p>
            <div class="mt-8 flex gap-4">
              <div class="flex flex-col items-center px-4 py-2 bg-white/10 rounded-xl">
                <span class="font-label-caps text-label-caps text-white/70">RADAR SENSORS</span>
                <span class="font-headline-sm text-headline-sm text-white">4,800+</span>
              </div>
              <div class="flex flex-col items-center px-4 py-2 bg-white/10 rounded-xl">
                <span class="font-label-caps text-label-caps text-white/70">UPDATE CYCLE</span>
                <span class="font-headline-sm text-headline-sm text-white">&lt; 60s</span>
              </div>
            </div>
          </div>
        </section>
        
        <!-- Right Side: Signup Form Section -->
        <section class="w-full lg:w-1/2 flex flex-col items-center justify-center overflow-y-auto px-container-padding py-8 bg-surface">
          <div class="w-full max-w-[480px]">
            <header class="mb-8">
              <div class="lg:hidden flex items-center gap-3 mb-6">
                <span class="material-symbols-outlined text-primary text-4xl" style="font-variation-settings: 'FILL' 1;">cloud</span>
                <span class="font-headline-md text-headline-md text-primary">Zorynth-Radar</span>
              </div>
              <h2 class="font-display-lg-mobile text-display-lg-mobile lg:font-display-lg lg:text-display-lg text-on-surface mb-2">Create Account</h2>
              <p class="font-body-lg text-body-lg text-on-surface-variant">Get started with your free developer console</p>
            </header>
            
            <form class="space-y-4" id="signup-form" onsubmit="return false;">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="fullName">FULL NAME</label>
                  <div class="relative">
                    <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">person</span>
                    <input class="w-full h-12 pl-12 pr-4 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="fullName" placeholder="Girijesh R" required type="text"/>
                  </div>
                </div>
                
                <div class="space-y-1">
                  <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="username">USERNAME</label>
                  <div class="relative">
                    <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">alternate_email</span>
                    <input class="w-full h-12 pl-12 pr-4 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="username" placeholder="girijesh_wx" required type="text"/>
                  </div>
                </div>
              </div>
              
              <div class="space-y-1">
                <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="email">WORK EMAIL</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                  <input class="w-full h-12 pl-12 pr-4 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="email" placeholder="name@company.com" required type="email"/>
                </div>
              </div>
              
              <div class="space-y-1">
                <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="password">PASSWORD</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                  <input class="w-full h-12 pl-12 pr-12 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="password" placeholder="••••••••" required type="password"/>
                  <button id="toggle-password-btn" class="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors" type="button">
                    <span class="material-symbols-outlined">visibility</span>
                  </button>
                </div>
                <div class="flex gap-1 mt-1.5 px-1" id="strength-meter">
                  <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                  <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                  <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                  <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                </div>
                <p class="text-[9px] font-bold text-outline mt-1 ml-1 uppercase tracking-wider" id="strength-text">Security Strength</p>
              </div>
              
              <div class="space-y-1">
                <label class="font-label-caps text-label-caps text-on-surface-variant ml-1" for="confirmPassword">CONFIRM PASSWORD</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">verified_user</span>
                  <input class="w-full h-12 pl-12 pr-4 bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md form-input-focus transition-all" id="confirmPassword" placeholder="••••••••" required type="password"/>
                </div>
              </div>
              
              <div class="flex items-start gap-3 pt-2">
                <input class="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" id="terms" required type="checkbox"/>
                <label class="font-body-md text-body-md text-on-surface-variant leading-tight cursor-pointer select-none" for="terms">
                  I agree to the <a class="text-primary font-bold hover:underline" href="#/support">Terms of Service</a> and <a class="text-primary font-bold hover:underline" href="#/support">Privacy Policy</a>.
                </label>
              </div>
              
              <button type="submit" class="w-full h-12 bg-secondary-container hover:bg-secondary text-on-secondary font-headline-sm text-headline-sm rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group mt-4">
                Create Developer Account
                <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </form>
            
            <footer class="mt-8 text-center pt-4 border-t border-outline-variant/30">
              <p class="font-body-md text-body-md text-on-surface-variant">
                Already have an account? 
                <a class="text-primary font-bold hover:underline ml-1" href="#/login">Log In</a>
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
      <main class="relative z-10 w-full max-w-lg mx-auto p-4 flex min-h-screen items-center justify-center">
        <div class="glass-panel rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl p-8 md:p-12 border border-white/40 w-full">
          <header class="text-center mb-8">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4 shadow-lg shadow-primary/20">
              <span class="material-symbols-outlined text-white text-3xl" style="font-variation-settings: 'FILL' 1;">cloud</span>
            </div>
            <h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">Zorynth-Radar</h1>
            <p class="font-body-lg text-body-lg text-on-surface-variant mt-2">Create your professional account</p>
          </header>
          
          <form class="space-y-5" id="signup-form" onsubmit="return false;">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div class="flex flex-col space-y-1.5">
                <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="fullName">Full Name</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">person</span>
                  <input class="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="fullName" name="fullName" placeholder="Enter your full name" required type="text"/>
                </div>
              </div>
              
              <div class="flex flex-col space-y-1.5">
                <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="username">Username</label>
                <div class="relative">
                  <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">alternate_email</span>
                  <input class="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="username" name="username" placeholder="Choose a username" required type="text"/>
                </div>
              </div>
            </div>
            
            <div class="flex flex-col space-y-1.5">
              <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="email">Email Address</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                <input class="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="email" name="email" placeholder="name@company.com" required type="email"/>
              </div>
            </div>
            
            <div class="flex flex-col space-y-1.5">
              <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="password">Password</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">lock</span>
                <input class="w-full pl-12 pr-12 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="password" name="password" placeholder="••••••••••••" required type="password"/>
                <button class="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors" id="toggle-password-btn" type="button">
                  <span class="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
              <div class="flex gap-1.5 mt-2 px-1" id="strength-meter">
                <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
                <div class="strength-meter-segment flex-1 bg-outline-variant h-1 rounded"></div>
              </div>
              <p class="text-[10px] font-bold text-outline mt-1 ml-1 uppercase tracking-wider" id="strength-text">Security Strength</p>
            </div>
            
            <div class="flex flex-col space-y-1.5">
              <label class="font-label-caps text-label-caps text-outline ml-1 uppercase" for="confirmPassword">Confirm Password</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">verified_user</span>
                <input class="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-on-surface" id="confirmPassword" name="confirmPassword" placeholder="••••••••••••" required type="password"/>
              </div>
            </div>
            
            <div class="flex items-start gap-3 mt-2">
              <div class="flex items-center h-6">
                <input class="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary" id="terms" name="terms" required type="checkbox"/>
              </div>
              <label class="font-body-md text-body-md text-on-surface-variant leading-tight cursor-pointer select-none" for="terms">
                I agree to the <a class="text-primary font-bold hover:underline" href="#/support">Terms of Service</a> and <a class="text-primary font-bold hover:underline" href="#/support">Privacy Policy</a> including professional data handling.
              </label>
            </div>
            
            <button class="w-full bg-secondary-container hover:bg-secondary text-on-primary-container font-headline-sm text-headline-sm py-4 rounded-xl shadow-lg shadow-secondary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 group" type="submit">
              Create Account
              <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>
          
          <footer class="mt-6 pt-6 border-t border-outline-variant/30 text-center">
            <p class="font-body-md text-body-md text-on-surface-variant">
              Already have an account? 
              <a class="text-primary font-bold hover:underline ml-1" href="#/login">Log In</a>
            </p>
          </footer>
        </div>
      </main>
    `;
  },

  async init(state, params, breakpoint) {
    const form = document.getElementById("signup-form");
    const passwordInput = document.getElementById("password");
    const togglePasswordBtn = document.getElementById("toggle-password-btn");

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

    if (passwordInput) {
      passwordInput.addEventListener("input", (e) => {
        this.updatePasswordStrength(e.target.value);
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fullName = document.getElementById("fullName").value.trim();
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = passwordInput.value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        if (password !== confirmPassword) {
          showToast("Passwords do not match", "error");
          return;
        }

        if (!terms) {
          showToast("Please accept the terms of service", "error");
          return;
        }

        try {
          const res = await API.auth.register(fullName, username, email, password);
          if (res.success) {
            state.user = res.data;
            showToast("Account created successfully!");
            window.location.hash = "#/dashboard";
          }
        } catch (err) {
          console.error("Signup failed:", err);
        }
      });
    }
  },

  updatePasswordStrength(val) {
    const meter = document.getElementById("strength-meter");
    if (!meter) return;
    const segments = meter.querySelectorAll(".strength-meter-segment");
    const text = document.getElementById("strength-text");

    let strength = 0;
    if (val.length > 0) strength++;
    if (val.length > 6) strength++;
    if (val.match(/[A-Z]/) && val.match(/[0-9]/)) strength++;
    if (val.match(/[^a-zA-Z0-9]/)) strength++;

    const colors = [
      "#bec8cd", // empty
      "#ba1a1a", // weak
      "#fd8b00", // fair
      "#00617a", // good
      "#10b981", // strong
    ];

    const labels = [
      "Security Strength",
      "Weak Password",
      "Fair Security",
      "Strong Encryption",
      "Highly Secure",
    ];

    segments.forEach((seg, i) => {
      if (i < strength) {
        seg.style.backgroundColor = colors[strength];
      } else {
        seg.style.backgroundColor = "#bec8cd";
      }
    });

    if (text) {
      text.innerText = labels[strength];
      text.style.color = strength === 0 ? "#6f797e" : colors[strength];
    }
  }
};
