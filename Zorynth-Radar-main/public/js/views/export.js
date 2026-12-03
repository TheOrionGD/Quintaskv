import { API, showToast } from "../api.js";
import { sidebarTemplate, headerTemplate, bottomNavTemplate, mobileDrawerTemplate, bindLayoutEvents } from "../components/layouts.js";

export default {
  desktopTemplate(state) {
    const user = state.user || { fullName: "User", plan: "Professional Plan" };
    const initials = user.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";
    return `
      <div class="flex min-h-screen overflow-hidden bg-background">
        ${sidebarTemplate(state, "export")}
        
        <main class="flex-grow flex flex-col h-screen overflow-y-auto bg-surface-container-low custom-scrollbar">
          ${headerTemplate(state, "PDF Exporter")}
          
          <div class="p-container-padding max-w-[1400px] mx-auto w-full space-y-section-margin pb-20 flex flex-col md:flex-row gap-8">
            <!-- Left PDF Page preview -->
            <section class="flex-grow overflow-y-auto p-4 flex flex-col items-center gap-8">
              <div class="pdf-page w-full max-w-xl bg-white border border-outline-variant/30 relative rounded-xl p-12 shadow-lg aspect-[1/1.414]">
                <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
                <div class="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-12">
                      <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <span class="material-symbols-outlined text-white text-xl" style="font-variation-settings: 'FILL' 1;">cloud_done</span>
                      </div>
                      <span class="font-display-lg text-headline-sm text-primary font-extrabold tracking-tight">Zorynth-Radar</span>
                    </div>
                    <h2 class="font-display-lg text-headline-md text-on-background mb-4" id="preview-report-title">Meteorological Observations Report</h2>
                    <p class="font-body-lg text-body-lg text-on-surface-variant opacity-70">Atmospheric Density, Air Quality Index, & 5-Day Outlook Prognosis</p>
                  </div>
                  
                  <div class="flex items-end justify-between">
                    <div>
                      <p class="font-label-caps text-label-caps text-outline text-[10px]">PREPARED FOR</p>
                      <h3 class="font-headline-sm text-headline-sm text-primary font-bold">${user.fullName}</h3>
                      <p class="text-xs text-on-surface-variant">${user.plan}</p>
                    </div>
                    <div class="w-24 h-24 rounded-2xl overflow-hidden border border-outline-variant/50 flex items-center justify-center bg-primary-container text-on-primary-container font-extrabold text-3xl">
                      ${user.avatar 
                        ? `<img alt="Preview avatar" class="w-full h-full object-cover" src="${user.avatar}"/>`
                        : initials
                      }
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
            <!-- Right control bar -->
            <aside class="w-full md:w-80 bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex flex-col gap-6 shadow-sm">
              <h4 class="font-headline-sm text-headline-sm">Export Settings</h4>
              <div class="space-y-4">
                <div>
                  <label class="block text-xs font-bold text-outline mb-1.5 uppercase">Target Location</label>
                  <select id="export-city-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
                    <option value="">Choose location...</option>
                  </select>
                </div>
              </div>
              
              <div class="flex flex-col gap-3">
                <button id="download-pdf-btn" class="w-full h-touch-target flex items-center justify-center gap-3 bg-primary hover:bg-primary/95 transition-all active:scale-[0.98] rounded-xl font-headline-sm text-headline-sm text-white shadow-lg">
                  <span class="material-symbols-outlined">download</span>
                  Generate & Download PDF
                </button>
              </div>
            </aside>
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
          <span class="font-display-lg text-display-lg-mobile text-primary">Export Data</span>
        </div>
      </header>
      
      ${mobileDrawerTemplate(state)}
      
      <main class="px-container-padding pt-6 space-y-6 pb-24 max-w-md mx-auto">
        <section class="bg-surface-container-lowest dark:bg-surface-container-low p-6 rounded-2xl card-shadow border border-outline-variant/30 space-y-4">
          <h3 class="font-headline-sm text-headline-sm text-on-surface">Generate PDF Report</h3>
          <p class="text-xs text-on-surface-variant">Compile high-fidelity weather metrics for any bookmarked station.</p>
          
          <div>
            <select id="export-city-select" class="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-body-md" required>
              <option value="">Choose location...</option>
            </select>
          </div>
          
          <button id="download-pdf-btn" class="w-full h-touch-target flex items-center justify-center gap-3 bg-primary hover:bg-primary/95 transition-all active:scale-[0.98] rounded-xl font-headline-sm text-headline-sm text-white shadow-lg">
            <span class="material-symbols-outlined">download</span>
            Download PDF Report
          </button>
        </section>
      </main>
      
      ${bottomNavTemplate(state, "export")}
    `;
  },

  async init(state, params, breakpoint) {
    bindLayoutEvents(state, this);

    const citySelect = document.getElementById("export-city-select");
    const downloadBtn = document.getElementById("download-pdf-btn");
    const previewTitle = document.getElementById("preview-report-title");

    // Populate saved cities dropdown
    try {
      const locRes = await API.locations.list();
      if (locRes.success) {
        state.savedLocations = locRes.data;
      }
    } catch (e) {
      console.error(e);
    }

    if (citySelect) {
      citySelect.innerHTML = `<option value="">Choose location...</option>` + 
        state.savedLocations.map(loc => `<option value="${loc.name}" data-lat="${loc.lat}" data-lon="${loc.lon}">${loc.name}, ${loc.country}</option>`).join("");

      // Automatically select default highlighted city
      const activeLoc = state.selectedCity || (state.savedLocations.length > 0 ? state.savedLocations[0] : null);
      if (activeLoc) {
        citySelect.value = activeLoc.name;
        if (previewTitle) previewTitle.textContent = `${activeLoc.name} Observations Report`;
      }

      citySelect.onchange = () => {
        const selVal = citySelect.value;
        if (previewTitle) {
          previewTitle.textContent = selVal ? `${selVal} Observations Report` : `Meteorological Observations Report`;
        }
      };
    }

    if (downloadBtn) {
      downloadBtn.onclick = async () => {
        const optionSelected = citySelect.options[citySelect.selectedIndex];
        if (!optionSelected || !optionSelected.value) {
          showToast("Please select a target location first.", "error");
          return;
        }

        const cityName = optionSelected.value;
        const lat = optionSelected.getAttribute("data-lat");
        const lon = optionSelected.getAttribute("data-lon");

        showToast("Fetching current atmospheric data...");
        try {
          const [weatherRes, forecastRes] = await Promise.all([
            API.weather.current(lat, lon),
            API.weather.forecast(lat, lon)
          ]);

          if (!weatherRes.success || !forecastRes.success) {
            throw new Error("Failed to compile meteorological datasets");
          }

          showToast("Generating PDF document...");

          const weatherData = weatherRes.data.weather;
          const forecastData = forecastRes.data;
          const units = state.user?.settings?.units || "metric";
          const unitSymbol = units === "metric" ? "°C" : "°F";
          const speedUnit = units === "metric" ? "km/h" : "mph";

          // Generate client side PDF using jsPDF
          const { jsPDF } = window.jspdf;
          const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

          // Primary Blue branding bar
          doc.setFillColor(0, 97, 122); // #00617a
          doc.rect(0, 0, 210, 40, "F");

          // Title
          doc.setTextColor(255, 255, 255);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(22);
          doc.text("Zorynth-Radar", 15, 20);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.text("Enterprise Meteorological Intelligence Console", 15, 27);

          // Timestamp
          const timestamp = new Date().toLocaleString();
          doc.setFontSize(9);
          doc.text(`Generated: ${timestamp}`, 195, 20, { align: "right" });

          // Report details
          doc.setTextColor(23, 28, 31); // #171c1f
          doc.setFont("helvetica", "bold");
          doc.setFontSize(16);
          doc.text(`${cityName} Atmospheric Report`, 15, 52);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(111, 121, 126); // #6f797e
          doc.text(`Latitude: ${lat} | Longitude: ${lon} | System Plan: ${state.user?.plan || "Professional Plan"}`, 15, 58);

          // Divider Line
          doc.setDrawColor(223, 227, 231); // #dfe3e7
          doc.setLineWidth(0.5);
          doc.line(15, 62, 195, 62);

          // Current metrics section box
          doc.setFillColor(246, 250, 254); // #f6fafe
          doc.rect(15, 68, 180, 42, "F");

          doc.setTextColor(0, 97, 122);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.text("CURRENT METEOROLOGICAL STATE", 20, 75);

          doc.setTextColor(23, 28, 31);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9.5);

          // Left Column
          doc.text(`Temperature: ${weatherData.main.temp}${unitSymbol}`, 20, 83);
          doc.text(`Feels Like: ${weatherData.main.feels_like}${unitSymbol}`, 20, 91);
          doc.text(`Condition: ${weatherData.weather[0].description}`, 20, 99);

          // Right Column
          doc.text(`Humidity: ${weatherData.main.humidity}%`, 110, 83);
          doc.text(`Wind Speed: ${(weatherData.wind.speed * (units === "metric" ? 3.6 : 1)).toFixed(1)} ${speedUnit}`, 110, 91);
          doc.text(`Atmospheric Pressure: ${weatherData.main.pressure} hPa`, 110, 99);

          // Forecast section title
          doc.setTextColor(0, 97, 122);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(13);
          doc.text("5-DAY FORECAST ANALYSIS", 15, 122);

          // Divider Line
          doc.line(15, 126, 195, 126);

          // Forecast Table Header
          doc.setFontSize(9.5);
          doc.text("DATE & TIME", 18, 133);
          doc.text("CONDITION", 60, 133);
          doc.text("TEMP", 125, 133, { align: "right" });
          doc.text("HUMIDITY", 155, 133, { align: "right" });
          doc.text("WIND", 188, 133, { align: "right" });

          doc.line(15, 137, 195, 137);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(23, 28, 31);

          if (forecastData && forecastData.list) {
            const daySlots = forecastData.list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);
            let yOffset = 144;
            
            daySlots.forEach(item => {
              const dateStr = new Date(item.dt * 1000).toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric"
              });

              doc.text(dateStr, 18, yOffset);
              doc.text(item.weather[0].description, 60, yOffset);
              doc.text(`${item.main.temp}${unitSymbol}`, 125, yOffset, { align: "right" });
              doc.text(`${item.main.humidity}%`, 155, yOffset, { align: "right" });
              doc.text(`${(item.wind.speed * (units === "metric" ? 3.6 : 1)).toFixed(1)} ${speedUnit}`, 188, yOffset, { align: "right" });

              // Draw fine divider
              doc.setDrawColor(240, 244, 248); // #f0f4f8
              doc.line(15, yOffset + 3, 195, yOffset + 3);
              
              yOffset += 9;
            });
          } else {
            doc.text("Forecast details unavailable for this report.", 18, 144);
          }

          // Footer
          doc.setFillColor(23, 28, 31);
          doc.rect(0, 275, 210, 22, "F");

          doc.setTextColor(255, 255, 255);
          doc.setFontSize(7.5);
          doc.text("Zorynth-Radar meteorological reports are for professional use. Data provided is synced in real-time from open indexes.", 105, 281, { align: "center" });
          doc.text(`User License: ${state.user?.fullName || "User"} (${state.user?.email || ""}) | Plan: ${state.user?.plan || "Professional"}`, 105, 286, { align: "center" });

          // Trigger browser download
          doc.save(`Zorynth-Radar_${cityName}_Report.pdf`);
          showToast("PDF report downloaded successfully!");
        } catch (err) {
          console.error(err);
          showToast("Failed to generate report PDF", "error");
        }
      };
    }
  }
};
