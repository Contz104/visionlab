/* ==========================================================================
   VISIONLAB — Accessible Science Experiment Application
   Module: accessibility.js (Preferences & LocalStorage persistence)
   ========================================================================== */

window.VisionA11y = (function () {
  const STORAGE_KEY = 'visionlab_a11y_prefs_v1';

  const DEFAULTS = {
    theme: 'dark-hc',        // 'dark-hc' | 'black-hc' | 'light'
    textSize: 'medium',      // 'small' | 'medium' | 'large'
    scale: '100',            // '100' | '115' | '130'
    spacing: false,          // increased line/element spacing
    reducedClutter: false,   // hides decorative/secondary badges
    autoRead: false,         // read step aloud when entering step
    speechRate: '0.95'       // Web Speech API rate
  };

  let prefs = { ...DEFAULTS };

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        prefs = { ...DEFAULTS, ...parsed };
      }
    } catch (e) {
      prefs = { ...DEFAULTS };
    }
    apply();
    return prefs;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      // Gracefully ignore storage quota / privacy mode errors
    }
  }

  function apply() {
    const root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme);
    root.setAttribute('data-text-size', prefs.textSize);
    root.setAttribute('data-scale', prefs.scale);
    root.setAttribute('data-spacing', prefs.spacing ? 'wide' : 'normal');
    root.setAttribute('data-clutter', prefs.reducedClutter ? 'reduced' : 'normal');

    if (window.VisionSpeech) {
      window.VisionSpeech.setRate(prefs.speechRate);
    }
  }

  function update(key, value) {
    if (Object.prototype.hasOwnProperty.call(DEFAULTS, key)) {
      prefs[key] = value;
      apply();
      save();
    }
    return prefs;
  }

  function reset() {
    prefs = { ...DEFAULTS };
    apply();
    save();
    return prefs;
  }

  function getPrefs() {
    return { ...prefs };
  }

  function describeSummary() {
    const themeLabel =
      prefs.theme === 'dark-hc'
        ? 'High-Contrast Dark Navy'
        : prefs.theme === 'black-hc'
        ? 'Pure Black Contrast'
        : 'Light High-Contrast';
    const sizeLabel = prefs.textSize.charAt(0).toUpperCase() + prefs.textSize.slice(1);
    return `${themeLabel} · ${sizeLabel} text · ${prefs.scale}% scale · ${prefs.speechRate}× voice`;
  }

  return {
    DEFAULTS,
    load,
    update,
    reset,
    getPrefs,
    describeSummary
  };
})();
