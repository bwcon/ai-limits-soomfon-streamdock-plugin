// Property Inspector logic for the Antigravity Usage actions (key + dial).
(() => {
  const DEFAULTS = {
    accentPalette: "azure",
    showResetTimer: true,
    metric: "remaining",
  };

  const pi = window.AIUsagePI.connect((settings) => init(settings));

  function init(stored) {
    const settings = Object.assign({}, DEFAULTS, stored);
    buildAccentRow(settings.accentPalette);
    bindSegmented("metric-mode", "metric", settings.metric);
  }

  // Generic segmented-control binder: highlights the active option and writes the
  // chosen value to `settingsKey` on click.
  function bindSegmented(elementId, settingsKey, active) {
    const group = document.getElementById(elementId);
    if (!group) return;
    const buttons = group.querySelectorAll("button");
    const setActive = (value) => {
      buttons.forEach((btn) => btn.classList.toggle("active", btn.dataset.value === value));
    };
    setActive(active);
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setActive(btn.dataset.value);
        pi.setSettings({ [settingsKey]: btn.dataset.value });
      });
    });
  }

  function buildAccentRow(active) {
    const row = document.getElementById("palette-row");
    row.innerHTML = "";
    window.AIUsagePI.accentPalettes.forEach((palette) => {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "palette-swatch" + (palette.id === active ? " active" : "");
      swatch.title = palette.name;
      const span = document.createElement("span");
      span.style.background = `linear-gradient(135deg, ${palette.top} 0 50%, ${palette.bottom} 50% 100%)`;
      swatch.appendChild(span);
      swatch.addEventListener("click", () => {
        row.querySelectorAll(".palette-swatch").forEach((el) => el.classList.remove("active"));
        swatch.classList.add("active");
        swatch.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        pi.setSettings({ accentPalette: palette.id });
      });
      row.appendChild(swatch);
      
      if (palette.id === active) {
        // Scroll to active on init
        setTimeout(() => swatch.scrollIntoView({ block: "nearest", inline: "center" }), 50);
      }
    });

    const prevBtn = document.getElementById("palette-prev");
    const nextBtn = document.getElementById("palette-next");
    if (prevBtn && nextBtn) {
      prevBtn.onclick = () => row.scrollBy({ left: -100, behavior: "smooth" });
      nextBtn.onclick = () => row.scrollBy({ left: 100, behavior: "smooth" });
    }
  }


})();
