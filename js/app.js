/* ==========================================================================
   VISIONLAB — Accessible Science Experiment Application
   Module: app.js (SPA Router, UI Rendering, State, LocalStorage Progress)
   ========================================================================== */

(function () {
  const PROGRESS_KEY = 'visionlab_progress_v1';

  const DEFAULT_PROGRESS = {
    currentExpId: 'plant-growth',
    currentStepIndex: 0,
    completedSteps: {},     // { [expId]: number[] }
    checkedMaterials: {}    // { [expId]: number[] }
  };

  let progress = { ...DEFAULT_PROGRESS };
  let activeView = 'welcome';
  let activeCategory = 'All';
  let searchQuery = '';

  const experiments = window.VISIONLAB_EXPERIMENTS || [];

  /* -------------------- Inline SVG Icon Library -------------------- */
  function icon(name, size = 22) {
    const paths = {
      flask: '<path d="M9 3h6M10 3v6.5L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M7.5 15h9"/>',
      home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4" cy="6" r="1.4"/><circle cx="4" cy="12" r="1.4"/><circle cx="4" cy="18" r="1.4"/>',
      volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/>',
      pause: '<rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/>',
      play: '<polygon points="6,4 20,12 6,20"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
      repeat: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
      settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
      chart: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="8"/><rect x="11" y="8" width="3" height="12"/><rect x="16" y="4" width="3" height="16"/>',
      teacher: '<path d="M3 6h18v11H3z"/><path d="M12 17v4M8 21h8"/><path d="M7 10h6M7 13h10"/>',
      shield: '<path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6z"/><path d="M12 8v5M12 16h.01"/>',
      check: '<path d="M5 13l4 4L19 7"/>',
      arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
      leaf: '<path d="M11 20A7 7 0 0 1 4 13C4 7 12 3 20 4c1 8-3 16-9 16z"/><path d="M11 20V11"/>',
      drop: '<path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z"/>',
      bolt: '<polygon points="13,2 4,14 11,14 10,22 20,10 13,10"/>',
      thermometer: '<path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
      eye: '<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    };
    const body = paths[name] || paths.flask;
    return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }

  /* -------------------- High-Contrast Experiment SVGs -------------------- */
  function experimentDiagram(svgKey, stepIndex) {
    const stepLabel = `Step ${stepIndex + 1}`;
    const svgs = {
      plant: `
        <svg viewBox="0 0 320 190" role="img" aria-label="High-contrast diagram showing Cup A with yellow tape in sunlight and Cup B with black tape in shade">
          <rect x="2" y="2" width="316" height="186" rx="12" fill="#0b1220" stroke="#ffd60a" stroke-width="3"/>
          <circle cx="78" cy="36" r="18" fill="#ffd60a"/>
          <text x="78" y="42" text-anchor="middle" fill="#0b1220" font-size="11" font-weight="800">SUN</text>
          <path d="M42 152 L56 84 H100 L114 152 Z" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
          <rect x="48" y="84" width="60" height="16" fill="#ffd60a"/>
          <text x="78" y="96" text-anchor="middle" fill="#0b1220" font-size="11" font-weight="800">CUP A</text>
          <path d="M78 84 V60 M78 72 L64 62 M78 68 L94 58" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
          <rect x="190" y="24" width="96" height="134" rx="8" fill="#05080f" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="238" y="44" text-anchor="middle" fill="#dbe5f5" font-size="12" font-weight="800">SHADE BOX</text>
          <path d="M206 150 L218 90 H258 L270 150 Z" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
          <rect x="212" y="90" width="52" height="16" fill="#000000" stroke="#ffffff" stroke-width="2"/>
          <text x="238" y="102" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">CUP B</text>
          <text x="160" y="176" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">${stepLabel}: Cup A (Light) vs Cup B (Dark)</text>
        </svg>`,
      filter: `
        <svg viewBox="0 0 320 190" role="img" aria-label="Layered water filter diagram showing gravel on top, fine sand in middle, cotton wool plug at neck, and clearer water dripping below">
          <rect x="2" y="2" width="316" height="186" rx="12" fill="#0b1220" stroke="#ffd60a" stroke-width="3"/>
          <path d="M88 24 H188 L156 108 H120 Z" fill="#16233d" stroke="#ffffff" stroke-width="3"/>
          <rect x="96" y="34" width="84" height="22" fill="#94a3b8"/>
          <rect x="108" y="58" width="60" height="22" fill="#ffd60a"/>
          <rect x="120" y="82" width="36" height="22" fill="#ffffff"/>
          <line x1="138" y1="108" x2="138" y2="128" stroke="#5cc8ff" stroke-width="4" stroke-dasharray="4 4"/>
          <rect x="98" y="128" width="80" height="32" rx="4" fill="#112a46" stroke="#5cc8ff" stroke-width="3"/>
          <text x="200" y="49" fill="#ffffff" font-size="13" font-weight="800">1. Gravel (top)</text>
          <text x="200" y="73" fill="#ffd60a" font-size="13" font-weight="800">2. Fine sand</text>
          <text x="200" y="97" fill="#ffffff" font-size="13" font-weight="800">3. Cotton plug</text>
          <text x="200" y="148" fill="#5cc8ff" font-size="13" font-weight="800">Clearer water</text>
          <text x="160" y="177" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">${stepLabel}: Do NOT drink filtered water</text>
        </svg>`,
      circuit: `
        <svg viewBox="0 0 320 190" role="img" aria-label="Simple series electric circuit diagram with 3V battery, ON/OFF switch, and LED bulb connected by red, yellow, and black wires">
          <rect x="2" y="2" width="316" height="186" rx="12" fill="#0b1220" stroke="#ffd60a" stroke-width="3"/>
          <polyline points="72,62 72,38 248,38 248,66" fill="none" stroke="#ff6b6b" stroke-width="5"/>
          <polyline points="248,108 248,140 185,140" fill="none" stroke="#ffd60a" stroke-width="5"/>
          <polyline points="135,140 72,140 72,108" fill="none" stroke="#dbe5f5" stroke-width="5"/>
          <rect x="38" y="62" width="68" height="46" rx="6" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
          <text x="72" y="83" text-anchor="middle" fill="#ffd60a" font-size="12" font-weight="800">3V AA</text>
          <text x="72" y="100" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">+ / −</text>
          <circle cx="248" cy="87" r="24" fill="#ffd60a" stroke="#ffffff" stroke-width="3"/>
          <text x="248" y="92" text-anchor="middle" fill="#0b1220" font-size="12" font-weight="800">LED</text>
          <rect x="130" y="122" width="60" height="34" rx="6" fill="#16233d" stroke="#5cc8ff" stroke-width="3"/>
          <text x="160" y="144" text-anchor="middle" fill="#5cc8ff" font-size="12" font-weight="800">SWITCH</text>
          <text x="160" y="25" text-anchor="middle" fill="#ff8a8a" font-size="12" font-weight="800">RED WIRE (+)</text>
          <text x="160" y="177" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">${stepLabel}: Closed loop lights the LED</text>
        </svg>`,
      matter: `
        <svg viewBox="0 0 320 190" role="img" aria-label="Comparison diagram of blue ice cube melting slowly in air (Bowl 1) versus faster in water (Bowl 2)">
          <rect x="2" y="2" width="316" height="186" rx="12" fill="#0b1220" stroke="#ffd60a" stroke-width="3"/>
          <path d="M36 92 Q36 144 86 144 Q136 144 136 92 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <rect x="66" y="76" width="40" height="38" rx="4" fill="#2563eb" stroke="#0b1220" stroke-width="2"/>
          <text x="86" y="58" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">BOWL 1: AIR</text>
          <text x="86" y="160" text-anchor="middle" fill="#dbe5f5" font-size="11" font-weight="700">Solid melts slowly</text>
          <path d="M184 92 Q184 144 234 144 Q284 144 284 92 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <path d="M192 108 Q194 138 234 138 Q274 138 276 108 Z" fill="#5cc8ff"/>
          <rect x="218" y="92" width="32" height="28" rx="4" fill="#1d4ed8" stroke="#0b1220" stroke-width="2"/>
          <text x="234" y="58" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">BOWL 2: WATER</text>
          <text x="234" y="160" text-anchor="middle" fill="#dbe5f5" font-size="11" font-weight="700">Melts faster (liquid)</text>
          <text x="160" y="179" text-anchor="middle" fill="#ffd60a" font-size="12" font-weight="800">${stepLabel}: No open flame required</text>
        </svg>`,
      acidbase: `
        <svg viewBox="0 0 320 190" role="img" aria-label="Three cups against a white backing card: Cup A pink/red acid, Cup B purple neutral, Cup C blue-green base">
          <rect x="2" y="2" width="316" height="186" rx="12" fill="#0b1220" stroke="#ffd60a" stroke-width="3"/>
          <rect x="26" y="34" width="268" height="114" rx="8" fill="#ffffff"/>
          <rect x="46" y="64" width="60" height="72" rx="6" fill="#ec4899" stroke="#0b1220" stroke-width="3"/>
          <text x="76" y="56" text-anchor="middle" fill="#0b1220" font-size="13" font-weight="800">CUP A</text>
          <text x="76" y="102" text-anchor="middle" fill="#0b1220" font-size="12" font-weight="800">ACID</text>
          <text x="76" y="118" text-anchor="middle" fill="#0b1220" font-size="10" font-weight="700">Pink / Red</text>
          <rect x="130" y="64" width="60" height="72" rx="6" fill="#7c3aed" stroke="#0b1220" stroke-width="3"/>
          <text x="160" y="56" text-anchor="middle" fill="#0b1220" font-size="13" font-weight="800">CUP B</text>
          <text x="160" y="102" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">NEUTRAL</text>
          <text x="160" y="118" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Purple</text>
          <rect x="214" y="64" width="60" height="72" rx="6" fill="#0f766e" stroke="#0b1220" stroke-width="3"/>
          <text x="244" y="56" text-anchor="middle" fill="#0b1220" font-size="13" font-weight="800">CUP C</text>
          <text x="244" y="102" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">BASE</text>
          <text x="244" y="118" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Blue-Green</text>
          <text x="160" y="172" text-anchor="middle" fill="#ffd60a" font-size="13" font-weight="800">${stepLabel}: Labels + Colour + Verbal Check</text>
        </svg>`
    };
    return svgs[svgKey] || svgs.plant;
  }

  /* -------------------- Progress Persistence -------------------- */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) progress = { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    } catch (e) {
      progress = { ...DEFAULT_PROGRESS };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {
      // ignore storage errors
    }
  }

  function getExpById(id) {
    return experiments.find(e => e.id === id) || experiments[0];
  }

  function getCompletedSteps(expId) {
    return Array.isArray(progress.completedSteps[expId]) ? progress.completedSteps[expId] : [];
  }

  function isStepDone(expId, stepIdx) {
    return getCompletedSteps(expId).includes(stepIdx);
  }

  function isExpComplete(exp) {
    return getCompletedSteps(exp.id).length >= exp.steps.length;
  }

  function toggleStepDone(expId, stepIdx) {
    const list = new Set(getCompletedSteps(expId));
    if (list.has(stepIdx)) list.delete(stepIdx);
    else list.add(stepIdx);
    progress.completedSteps[expId] = Array.from(list).sort((a, b) => a - b);
    saveProgress();
    announce(`Step ${stepIdx + 1} marked ${list.has(stepIdx) ? 'complete' : 'incomplete'}.`);
    renderAll();
  }

  function markStepDone(expId, stepIdx) {
    const list = new Set(getCompletedSteps(expId));
    list.add(stepIdx);
    progress.completedSteps[expId] = Array.from(list).sort((a, b) => a - b);
    saveProgress();
  }

  function toggleMaterialChecked(expId, matIdx) {
    const list = new Set(progress.checkedMaterials[expId] || []);
    if (list.has(matIdx)) list.delete(matIdx);
    else list.add(matIdx);
    progress.checkedMaterials[expId] = Array.from(list);
    saveProgress();
  }

  function getStats() {
    let completedExps = 0;
    let totalSteps = 0;
    let doneSteps = 0;
    experiments.forEach(exp => {
      totalSteps += exp.steps.length;
      const done = getCompletedSteps(exp.id).length;
      doneSteps += done;
      if (done >= exp.steps.length) completedExps += 1;
    });
    const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
    return { completedExps, totalExps: experiments.length, doneSteps, totalSteps, pct };
  }

  function announce(msg) {
    const region = document.getElementById('live-announcer');
    if (region) {
      region.textContent = '';
      setTimeout(() => { region.textContent = msg; }, 30);
    }
  }

  /* -------------------- Navigation -------------------- */
  function navigate(viewId, options = {}) {
    activeView = viewId;
    if (options.expId) {
      progress.currentExpId = options.expId;
      if (typeof options.stepIndex === 'number') {
        progress.currentStepIndex = options.stepIndex;
      }
      saveProgress();
    }

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewId}`);
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      if (btn.dataset.nav === viewId) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    // Close mobile nav drawer after navigating
    const navEl = document.getElementById('main-nav');
    const toggleBtn = document.getElementById('nav-toggle');
    if (navEl && navEl.classList.contains('open')) {
      navEl.classList.remove('open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }

    renderAll();

    // Update current speech payload when entering Guide / Details
    const currentExp = getExpById(progress.currentExpId);
    if (viewId === 'guide') {
      const step = currentExp.steps[progress.currentStepIndex] || currentExp.steps[0];
      const text = `${currentExp.title}. Step ${progress.currentStepIndex + 1} of ${currentExp.steps.length}: ${step.title}. ${step.instruction} Safety reminder: ${step.safetyNote}`;
      window.VisionSpeech.setCurrentContent(text, `${currentExp.title} — Step ${progress.currentStepIndex + 1}`);
      if (window.VisionA11y.getPrefs().autoRead) {
        window.VisionSpeech.speak(text, `${currentExp.title} — Step ${progress.currentStepIndex + 1}`);
      }
    } else if (viewId === 'details') {
      const text = `${currentExp.title}. Objective: ${currentExp.objective} Key safety instruction: ${currentExp.safety[0]}`;
      window.VisionSpeech.setCurrentContent(text, `${currentExp.title} — Overview`);
    }

    // Move keyboard focus smoothly to view heading
    const heading = document.querySelector(`#view-${viewId} h1, #view-${viewId} h2`);
    if (heading && !options.skipFocus) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: false });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    announce(`Opened ${heading ? heading.textContent : viewId}`);
  }

  /* -------------------- View Renderers -------------------- */
  function renderDashboard() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;
    const stats = getStats();
    const currentExp = getExpById(progress.currentExpId);
    const doneForCurrent = getCompletedSteps(currentExp.id).length;
    const categories = ['All', ...new Set(experiments.map(e => e.category))];
    const prefsSummary = window.VisionA11y.describeSummary();

    container.innerHTML = `
      <div class="grid grid-3">
        <div class="card">
          <div class="stat-label">${icon('check', 18)} Completed Experiments</div>
          <div class="stat-value">${stats.completedExps} / ${stats.totalExps}</div>
          <p class="clutter-optional" style="margin:0.35rem 0 0;color:var(--text-muted)">Safe secondary-school labs</p>
        </div>
        <div class="card">
          <div class="stat-label">${icon('list', 18)} Steps Finished</div>
          <div class="stat-value">${stats.doneSteps} / ${stats.totalSteps}</div>
          <div class="progress-wrap">
            <div class="progress-track" role="progressbar" aria-valuenow="${stats.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Overall experiment progress">
              <div class="progress-fill" style="width:${stats.pct}%"></div>
            </div>
            <div class="progress-meta"><span>Overall Progress</span><span>${stats.pct}%</span></div>
          </div>
        </div>
        <div class="card">
          <div class="stat-label">${icon('eye', 18)} Active Display Mode</div>
          <p style="font-weight:700;margin:0.5rem 0 0.75rem">${prefsSummary}</p>
          <button type="button" class="btn btn-secondary btn-sm" data-goto="settings">${icon('settings', 18)} Customise Settings</button>
        </div>
      </div>

      <div class="card card-accent section-spacer">
        <span class="eyebrow">${icon('play', 16)} Continue Where You Left Off</span>
        <h2>${currentExp.title}</h2>
        <div class="badge-row">
          <span class="badge">${icon(currentExp.categoryIcon, 16)} ${currentExp.category}</span>
          <span class="badge">${icon('clock', 16)} ${currentExp.duration}</span>
          <span class="badge badge-accent">${doneForCurrent} / ${currentExp.steps.length} steps complete</span>
        </div>
        <p>${currentExp.shortDesc}</p>
        <div class="btn-group">
          <button type="button" class="btn btn-primary" data-start-exp="${currentExp.id}" data-step="${progress.currentStepIndex}">
            ${icon('play', 20)} Continue Step ${progress.currentStepIndex + 1}
          </button>
          <button type="button" class="btn" data-open-details="${currentExp.id}">
            ${icon('info', 20)} View Details &amp; Safety
          </button>
          <button type="button" class="btn btn-secondary" data-speak-text="${escapeAttr(currentExp.title + '. ' + currentExp.shortDesc)}" data-speak-label="${escapeAttr(currentExp.title)}">
            ${icon('volume', 20)} Read Summary
          </button>
        </div>
      </div>

      <section class="section-spacer" aria-labelledby="dash-cat-heading">
        <h2 id="dash-cat-heading">Browse Experiment Categories</h2>
        <div class="grid grid-2">
          ${categories.filter(c => c !== 'All').map(cat => {
            const count = experiments.filter(e => e.category === cat).length;
            return `
              <button type="button" class="card" style="text-align:left;cursor:pointer;color:var(--text)" data-filter-cat="${cat}">
                <span class="eyebrow">${icon('flask', 16)} Subject Category</span>
                <h3 style="margin-bottom:0.25rem;color:var(--accent)">${cat}</h3>
                <p style="margin:0;color:var(--text-muted)">${count} accessible experiment${count === 1 ? '' : 's'} available →</p>
              </button>`;
          }).join('')}
        </div>
      </section>

      <div class="card section-spacer">
        <h2>Quick Accessibility Shortcuts</h2>
        <div class="btn-group">
          <button type="button" class="btn btn-sm" data-quick-size="small">Small Text (16px)</button>
          <button type="button" class="btn btn-sm" data-quick-size="medium">Medium Text (19px)</button>
          <button type="button" class="btn btn-sm" data-quick-size="large">Large Text (23px)</button>
          <button type="button" class="btn btn-sm" data-quick-theme="dark-hc">Dark Navy HC</button>
          <button type="button" class="btn btn-sm" data-quick-theme="black-hc">Pure Black HC</button>
          <button type="button" class="btn btn-sm" data-quick-theme="light">Light Theme</button>
        </div>
      </div>
    `;
  }

  function renderLibrary() {
    const container = document.getElementById('library-grid');
    const chipsContainer = document.getElementById('library-chips');
    if (!container || !chipsContainer) return;

    const categories = ['All', ...new Set(experiments.map(e => e.category))];
    chipsContainer.innerHTML = categories.map(cat => `
      <button type="button" class="chip" aria-pressed="${activeCategory === cat}" data-lib-cat="${cat}">${cat}</button>
    `).join('');

    const q = searchQuery.trim().toLowerCase();
    const filtered = experiments.filter(exp => {
      const catMatch = activeCategory === 'All' || exp.category === activeCategory;
      const qMatch = !q || exp.title.toLowerCase().includes(q) || exp.category.toLowerCase().includes(q) || exp.shortDesc.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="card"><p>No experiments match your search. Try choosing "All" categories or clearing the search box.</p></div>`;
      return;
    }

    container.innerHTML = filtered.map(exp => {
      const done = getCompletedSteps(exp.id).length;
      const complete = done >= exp.steps.length;
      return `
        <article class="card exp-card ${complete ? 'card-accent' : ''}">
          <div>
            <div class="badge-row">
              <span class="badge">${icon(exp.categoryIcon, 16)} ${exp.category}</span>
              <span class="badge clutter-optional">${exp.difficulty}</span>
              ${complete ? `<span class="badge badge-done">${icon('check', 16)} Completed</span>` : ''}
            </div>
            <h3>${exp.title}</h3>
            <p>${exp.shortDesc}</p>
            <p style="font-size:0.92rem;color:var(--text-muted);margin-bottom:0.65rem">
              ${icon('clock', 16)} <strong>Duration:</strong> ${exp.duration} &nbsp;·&nbsp; <strong>Steps:</strong> ${exp.steps.length}
            </p>
            <div class="progress-wrap">
              <div class="progress-meta"><span>Progress</span><span>${done}/${exp.steps.length} steps</span></div>
              <div class="progress-track" role="progressbar" aria-valuenow="${Math.round((done / exp.steps.length) * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="${exp.title} progress">
                <div class="progress-fill" style="width:${Math.round((done / exp.steps.length) * 100)}%"></div>
              </div>
            </div>
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-primary" data-open-details="${exp.id}">
              ${icon('info', 18)} Open Details
            </button>
            <button type="button" class="btn btn-secondary" data-start-exp="${exp.id}" data-step="0">
              ${icon('play', 18)} ${done > 0 ? 'Resume' : 'Start'}
            </button>
          </div>
        </article>`;
    }).join('');
  }

  function renderDetails() {
    const container = document.getElementById('details-content');
    if (!container) return;
    const exp = getExpById(progress.currentExpId);
    const checked = new Set(progress.checkedMaterials[exp.id] || []);
    const doneCount = getCompletedSteps(exp.id).length;

    container.innerHTML = `
      <div class="btn-group" style="margin-bottom:1rem">
        <button type="button" class="btn btn-sm" data-goto="library">${icon('arrowLeft', 18)} Back to Library</button>
        <button type="button" class="btn btn-secondary btn-sm" data-speak-text="${escapeAttr(exp.title + '. Objective: ' + exp.objective + ' Safety reminders: ' + exp.safety.join(' '))}" data-speak-label="${escapeAttr(exp.title + ' Overview')}">
          ${icon('volume', 18)} Read Overview &amp; Safety Aloud
        </button>
      </div>

      <div class="card card-accent">
        <div class="badge-row">
          <span class="badge">${icon(exp.categoryIcon, 16)} ${exp.category}</span>
          <span class="badge">${exp.difficulty}</span>
          <span class="badge">${icon('clock', 16)} ${exp.duration}</span>
          <span class="badge badge-accent">${doneCount}/${exp.steps.length} steps complete</span>
        </div>
        <h1>${exp.title}</h1>
        <h2>Experiment Objective</h2>
        <p class="lead">${exp.objective}</p>

        <div class="callout callout-safety" role="alert">
          <span class="callout-icon">${icon('shield', 28)}</span>
          <div>
            <span class="callout-label">Safety Instructions — Read Before Starting</span>
            <ul style="margin:0.35rem 0 0;padding-left:1.25rem">
              ${exp.safety.map(s => `<li style="margin-bottom:0.35rem">${s}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="grid grid-2 section-spacer">
          <div>
            <h2>Required Materials</h2>
            <p style="font-size:0.92rem;color:var(--text-muted)">Tick each item as you locate it on your workspace:</p>
            <ul class="check-list">
              ${exp.materials.map((m, idx) => `
                <li class="check-item">
                  <input type="checkbox" id="mat-${exp.id}-${idx}" data-mat-exp="${exp.id}" data-mat-idx="${idx}" ${checked.has(idx) ? 'checked' : ''} />
                  <label for="mat-${exp.id}-${idx}">${m}</label>
                </li>
              `).join('')}
            </ul>
          </div>
          <div>
            <h2>Expected Learning Outcomes</h2>
            <ul class="check-list">
              ${exp.outcomes.map(o => `<li class="check-item"><span>${icon('check', 20)}</span><span>${o}</span></li>`).join('')}
            </ul>
            <figure class="step-diagram-box section-spacer" style="margin-bottom:0">
              ${experimentDiagram(exp.svgKey, 0)}
              <figcaption>High-contrast setup preview for ${exp.title}.</figcaption>
            </figure>
          </div>
        </div>

        <div class="btn-group section-spacer">
          <button type="button" class="btn btn-primary btn-lg" data-start-exp="${exp.id}" data-step="${doneCount > 0 && doneCount < exp.steps.length ? doneCount : 0}">
            ${icon('play', 22)} ${doneCount > 0 && doneCount < exp.steps.length ? `Continue Experiment (Step ${doneCount + 1})` : 'Start Step-by-Step Guide'}
          </button>
          <button type="button" class="btn" data-speak-text="${escapeAttr('Materials needed for ' + exp.title + ': ' + exp.materials.join('. '))}" data-speak-label="${escapeAttr(exp.title + ' Materials')}">
            ${icon('volume', 20)} Read Materials List
          </button>
        </div>
      </div>
    `;
  }

  function renderGuide() {
    const container = document.getElementById('guide-content');
    if (!container) return;
    const exp = getExpById(progress.currentExpId);
    const maxIdx = exp.steps.length - 1;
    const idx = Math.max(0, Math.min(progress.currentStepIndex, maxIdx));
    progress.currentStepIndex = idx;
    const step = exp.steps[idx];
    const stepDone = isStepDone(exp.id, idx);
    const doneCount = getCompletedSteps(exp.id).length;
    const pct = Math.round(((idx + 1) / exp.steps.length) * 100);
    const readText = `${exp.title}. Step ${idx + 1} of ${exp.steps.length}: ${step.title}. ${step.instruction} Safety reminder: ${step.safetyNote}`;

    container.innerHTML = `
      <div class="btn-group" style="margin-bottom:0.85rem;justify-content:space-between">
        <button type="button" class="btn btn-sm" data-open-details="${exp.id}">${icon('arrowLeft', 18)} Experiment Details</button>
        <span class="badge badge-accent">${exp.title}</span>
      </div>

      <div class="progress-wrap">
        <div class="progress-meta">
          <span><strong>Step ${idx + 1} of ${exp.steps.length}</strong> (${doneCount} completed)</span>
          <span>${pct}% through guide</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Experiment step progress">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <nav aria-label="Jump to step" class="step-dots">
        ${exp.steps.map((_, i) => `
          <button type="button" class="step-dot-btn ${i === idx ? 'is-current' : ''} ${isStepDone(exp.id, i) ? 'is-done' : ''}" data-jump-step="${i}" aria-label="Step ${i + 1}${isStepDone(exp.id, i) ? ' (Completed)' : ''}" ${i === idx ? 'aria-current="step"' : ''}>
            ${isStepDone(exp.id, i) ? '✓ ' : ''}${i + 1}
          </button>
        `).join('')}
      </nav>

      <article class="step-card">
        <div class="step-layout">
          <div>
            <div class="badge-row">
              <span class="badge badge-accent">ONE INSTRUCTION PER STEP</span>
              ${stepDone ? `<span class="badge badge-done">${icon('check', 16)} Step Completed</span>` : `<span class="badge">In Progress</span>`}
            </div>
            <h1>Step ${idx + 1}: ${step.title}</h1>
            <div class="step-instruction-text">${step.instruction}</div>

            <div class="btn-group" style="margin-bottom:1rem">
              <button type="button" class="btn btn-primary" data-speak-text="${escapeAttr(readText)}" data-speak-label="${escapeAttr(exp.title + ' — Step ' + (idx + 1))}">
                ${icon('volume', 20)} Read Aloud
              </button>
              <button type="button" class="btn" id="guide-repeat-btn" data-speak-text="${escapeAttr(readText)}" data-speak-label="${escapeAttr(exp.title + ' — Step ' + (idx + 1))}">
                ${icon('repeat', 20)} Repeat Instruction
              </button>
              <button type="button" class="btn ${stepDone ? 'btn-secondary' : ''}" data-toggle-step="${idx}">
                ${icon('check', 20)} ${stepDone ? 'Completed (Undo)' : 'Mark Step Complete'}
              </button>
            </div>

            <div class="callout callout-safety">
              <span class="callout-icon">${icon('shield', 24)}</span>
              <div>
                <span class="callout-label">Safety Reminder</span>
                <span>${step.safetyNote}</span>
              </div>
            </div>

            <div class="callout callout-tip clutter-optional">
              <span class="callout-icon">${icon('info', 24)}</span>
              <div>
                <span class="callout-label">Low-Vision Lab Tip</span>
                <span>${step.tip}</span>
              </div>
            </div>
          </div>

          <figure class="step-diagram-box" style="margin:0">
            ${experimentDiagram(exp.svgKey, idx)}
            <figcaption>Visual guide for <strong>${exp.title}</strong>. High-contrast shapes and bold text labels avoid pale colours.</figcaption>
          </figure>
        </div>

        <div class="step-nav-footer">
          <button type="button" class="btn btn-lg" data-step-dir="-1" ${idx === 0 ? 'disabled' : ''}>
            ${icon('arrowLeft', 22)} Previous Step
          </button>
          ${idx < maxIdx
            ? `<button type="button" class="btn btn-primary btn-lg" data-step-dir="1">Next Step ${icon('arrowRight', 22)}</button>`
            : `<button type="button" class="btn btn-primary btn-lg" data-finish-exp="${exp.id}">${icon('check', 22)} Finish &amp; View Progress</button>`
          }
        </div>
      </article>
    `;
  }

  function renderAudioPanel() {
    const container = document.getElementById('audio-content');
    if (!container) return;
    const sp = window.VisionSpeech.getState();
    const exp = getExpById(progress.currentExpId);
    const step = exp.steps[progress.currentStepIndex] || exp.steps[0];
    const prefs = window.VisionA11y.getPrefs();

    const statusText =
      sp.state === 'playing'
        ? 'Audio Playing'
        : sp.state === 'paused'
        ? 'Audio Paused'
        : sp.state === 'unsupported'
        ? 'Speech Not Supported in This Browser'
        : 'Ready to Read';

    container.innerHTML = `
      <div class="card card-accent">
        <div class="badge-row">
          <span class="audio-status-pill ${sp.state === 'playing' ? 'is-playing' : sp.state === 'paused' ? 'is-paused' : ''}">
            <span class="audio-bars" aria-hidden="true"><span></span><span></span><span></span></span>
            <span>${statusText}</span>
          </span>
          <span class="badge">Web Speech API (Free, Local)</span>
        </div>
        <h2>Current Audio Queue</h2>
        <p class="lead" style="margin-bottom:0.4rem"><strong>${sp.currentLabel || exp.title + ' — Step ' + (progress.currentStepIndex + 1)}</strong></p>
        <p style="background:var(--bg-elev);border:2px solid var(--border);border-radius:10px;padding:0.9rem">${sp.currentText || step.instruction}</p>

        <div class="btn-group section-spacer">
          <button type="button" class="btn btn-primary btn-lg" data-audio-action="play">
            ${icon('play', 22)} Play / Read Aloud
          </button>
          <button type="button" class="btn btn-lg" data-audio-action="pause">
            ${icon('pause', 22)} ${sp.state === 'paused' ? 'Resume' : 'Pause'}
          </button>
          <button type="button" class="btn btn-lg" data-audio-action="replay">
            ${icon('repeat', 22)} Replay
          </button>
          <button type="button" class="btn btn-danger btn-lg" data-audio-action="stop">
            ${icon('stop', 22)} Stop
          </button>
        </div>

        <div class="form-field section-spacer" style="max-width:340px">
          <label class="field-label" for="audio-rate-select">Speech Speed</label>
          <select id="audio-rate-select" data-pref-select="speechRate">
            <option value="0.75" ${prefs.speechRate === '0.75' ? 'selected' : ''}>0.75× — Slow &amp; Careful</option>
            <option value="0.95" ${prefs.speechRate === '0.95' ? 'selected' : ''}>0.95× — Clear Default</option>
            <option value="1.0" ${prefs.speechRate === '1.0' ? 'selected' : ''}>1.0× — Normal</option>
            <option value="1.2" ${prefs.speechRate === '1.2' ? 'selected' : ''}>1.2× — Slightly Faster</option>
            <option value="1.4" ${prefs.speechRate === '1.4' ? 'selected' : ''}>1.4× — Fast</option>
          </select>
        </div>

        ${!sp.supported ? `
          <div class="callout callout-safety">
            <span class="callout-icon">${icon('info', 24)}</span>
            <div>
              <span class="callout-label">Browser Limitation</span>
              <span>Your browser does not support Web Speech synthesis. Open this prototype in Google Chrome, Microsoft Edge, or Safari to test live text-to-speech.</span>
            </div>
          </div>` : ''}
      </div>

      <div class="card section-spacer">
        <h2>Quick Read Prompts (${exp.title})</h2>
        <div class="btn-group">
          <button type="button" class="btn" data-speak-text="${escapeAttr('Step ' + (progress.currentStepIndex + 1) + ': ' + step.instruction)}" data-speak-label="${escapeAttr('Current Step')}">
            ${icon('volume', 18)} Read Current Step
          </button>
          <button type="button" class="btn" data-speak-text="${escapeAttr('Safety instructions: ' + exp.safety.join(' '))}" data-speak-label="${escapeAttr('Safety Summary')}">
            ${icon('shield', 18)} Read Safety Summary
          </button>
          <button type="button" class="btn" data-speak-text="${escapeAttr('Required materials: ' + exp.materials.join('. '))}" data-speak-label="${escapeAttr('Materials List')}">
            ${icon('list', 18)} Read Materials List
          </button>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    const container = document.getElementById('settings-content');
    if (!container) return;
    const p = window.VisionA11y.getPrefs();

    container.innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <h2>1. Text Size</h2>
          <p style="color:var(--text-muted)">Adjust reading size across every screen without cutting off buttons or text.</p>
          <div class="option-grid">
            <button type="button" class="option-btn" data-set-pref="textSize" data-value="small" aria-pressed="${p.textSize === 'small'}">
              <span>Small (16px)</span><span style="font-size:0.82rem;font-weight:400">Standard web size</span>
            </button>
            <button type="button" class="option-btn" data-set-pref="textSize" data-value="medium" aria-pressed="${p.textSize === 'medium'}">
              <span>Medium (19px)</span><span style="font-size:0.82rem;font-weight:400">Recommended default</span>
            </button>
            <button type="button" class="option-btn" data-set-pref="textSize" data-value="large" aria-pressed="${p.textSize === 'large'}">
              <span>Large (23px)</span><span style="font-size:0.82rem;font-weight:400">Maximum comfort</span>
            </button>
          </div>
        </div>

        <div class="card">
          <h2>2. Contrast &amp; Theme</h2>
          <p style="color:var(--text-muted)">Choose high-contrast dark, pure black, or accessible light theme.</p>
          <div class="option-grid">
            <button type="button" class="option-btn" data-set-pref="theme" data-value="dark-hc" aria-pressed="${p.theme === 'dark-hc'}">
              <span>Dark Navy HC</span><span style="font-size:0.82rem;font-weight:400">Yellow &amp; white text</span>
            </button>
            <button type="button" class="option-btn" data-set-pref="theme" data-value="black-hc" aria-pressed="${p.theme === 'black-hc'}">
              <span>Pure Black HC</span><span style="font-size:0.82rem;font-weight:400">Ultra contrast</span>
            </button>
            <button type="button" class="option-btn" data-set-pref="theme" data-value="light" aria-pressed="${p.theme === 'light'}">
              <span>Light Theme</span><span style="font-size:0.82rem;font-weight:400">Deep navy on white</span>
            </button>
          </div>
        </div>
      </div>

      <div class="card section-spacer">
        <h2>3. Magnification &amp; Interface Scaling</h2>
        <p style="color:var(--text-muted)">Reflows layout vertically so you do not have to scroll sideways and lose your place.</p>
        <div class="option-grid">
          <button type="button" class="option-btn" data-set-pref="scale" data-value="100" aria-pressed="${p.scale === '100'}"><span>100% Scale</span><span style="font-size:0.82rem;font-weight:400">Standard layout</span></button>
          <button type="button" class="option-btn" data-set-pref="scale" data-value="115" aria-pressed="${p.scale === '115'}"><span>115% Scale</span><span style="font-size:0.82rem;font-weight:400">Gentle enlargement</span></button>
          <button type="button" class="option-btn" data-set-pref="scale" data-value="130" aria-pressed="${p.scale === '130'}"><span>130% Scale</span><span style="font-size:0.82rem;font-weight:400">Large magnification</span></button>
        </div>
        <div class="callout callout-tip" style="margin-bottom:0">
          <span class="callout-icon">${icon('info', 22)}</span>
          <div>
            <span class="callout-label">Browser Zoom Guidance</span>
            <span>You can also press <strong>Ctrl +</strong> (Windows) or <strong>Cmd +</strong> (Mac) up to 200% zoom, and press <strong>Ctrl 0</strong> to reset.</span>
          </div>
        </div>
      </div>

      <div class="card section-spacer">
        <h2>4. Reading &amp; Audio Preferences</h2>
        <label class="toggle-row" for="toggle-spacing">
          <span><strong>Increased Text &amp; Line Spacing</strong><br/><span style="font-size:0.88rem;color:var(--text-muted)">Adds extra space between lines, words, and cards to reduce crowding.</span></span>
          <input class="switch-input" type="checkbox" id="toggle-spacing" data-toggle-pref="spacing" ${p.spacing ? 'checked' : ''} />
        </label>
        <label class="toggle-row" for="toggle-clutter">
          <span><strong>Reduced Visual Clutter (Focus Mode)</strong><br/><span style="font-size:0.88rem;color:var(--text-muted)">Hides optional badges and extra tips so instructions stay simple.</span></span>
          <input class="switch-input" type="checkbox" id="toggle-clutter" data-toggle-pref="reducedClutter" ${p.reducedClutter ? 'checked' : ''} />
        </label>
        <label class="toggle-row" for="toggle-autoread">
          <span><strong>Auto-Read Each Step Aloud</strong><br/><span style="font-size:0.88rem;color:var(--text-muted)">Automatically triggers audio assistance when moving to a new step.</span></span>
          <input class="switch-input" type="checkbox" id="toggle-autoread" data-toggle-pref="autoRead" ${p.autoRead ? 'checked' : ''} />
        </label>
        <div class="form-field" style="max-width:340px;margin-top:0.75rem">
          <label class="field-label" for="settings-rate">Default Voice Speed</label>
          <select id="settings-rate" data-pref-select="speechRate">
            <option value="0.75" ${p.speechRate === '0.75' ? 'selected' : ''}>0.75× — Slow &amp; Careful</option>
            <option value="0.95" ${p.speechRate === '0.95' ? 'selected' : ''}>0.95× — Clear Default</option>
            <option value="1.0" ${p.speechRate === '1.0' ? 'selected' : ''}>1.0× — Normal</option>
            <option value="1.2" ${p.speechRate === '1.2' ? 'selected' : ''}>1.2× — Slightly Faster</option>
            <option value="1.4" ${p.speechRate === '1.4' ? 'selected' : ''}>1.4× — Fast</option>
          </select>
        </div>
      </div>

      <div class="card card-accent section-spacer">
        <h2>Live Readability Preview</h2>
        <p style="font-size:1.15em;font-weight:700;margin-bottom:0.4rem">Step 1: Place the two cups inside the flat tray.</p>
        <p style="margin-bottom:0.85rem">Safety reminder: Keep liquids away from the desk edge. All settings are automatically saved in your browser's LocalStorage.</p>
        <div class="btn-group">
          <button type="button" class="btn btn-primary" data-speak-text="Step 1: Place the two cups inside the flat tray. Safety reminder: Keep liquids away from the desk edge." data-speak-label="Settings Preview">
            ${icon('volume', 18)} Test Voice Output
          </button>
          <button type="button" class="btn btn-danger" id="reset-prefs-btn">Reset to Default Settings</button>
        </div>
      </div>
    `;
  }

  function renderProgress() {
    const container = document.getElementById('progress-content');
    if (!container) return;
    const stats = getStats();
    const currentExp = getExpById(progress.currentExpId);

    container.innerHTML = `
      <div class="grid grid-3">
        <div class="card">
          <div class="stat-label">${icon('check', 18)} Completed Experiments</div>
          <div class="stat-value">${stats.completedExps} / ${stats.totalExps}</div>
        </div>
        <div class="card">
          <div class="stat-label">${icon('list', 18)} Completed Steps</div>
          <div class="stat-value">${stats.doneSteps} / ${stats.totalSteps}</div>
        </div>
        <div class="card">
          <div class="stat-label">${icon('chart', 18)} Overall Completion</div>
          <div class="stat-value">${stats.pct}%</div>
        </div>
      </div>

      <div class="card section-spacer">
        <h2>Experiment-by-Experiment Tracker</h2>
        <div class="grid">
          ${experiments.map(exp => {
            const done = getCompletedSteps(exp.id).length;
            const pct = Math.round((done / exp.steps.length) * 100);
            const complete = done >= exp.steps.length;
            return `
              <div style="border:2px solid ${complete ? 'var(--success-border)' : 'var(--border)'};border-radius:12px;padding:1rem;background:var(--bg-elev)">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;align-items:center">
                  <div>
                    <h3 style="margin:0 0 0.2rem">${exp.title}</h3>
                    <span style="font-size:0.88rem;color:var(--text-muted)">${exp.category} · ${exp.duration}</span>
                  </div>
                  ${complete ? `<span class="badge badge-done">${icon('check', 16)} Completed</span>` : exp.id === currentExp.id ? `<span class="badge badge-accent">Current</span>` : `<span class="badge">Not finished</span>`}
                </div>
                <div class="progress-wrap">
                  <div class="progress-meta"><span>${done} of ${exp.steps.length} steps complete</span><span>${pct}%</span></div>
                  <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${exp.title} completion">
                    <div class="progress-fill" style="width:${pct}%"></div>
                  </div>
                </div>
                <div class="btn-group">
                  <button type="button" class="btn btn-sm btn-primary" data-start-exp="${exp.id}" data-step="${done < exp.steps.length ? done : 0}">
                    ${icon('play', 16)} ${complete ? 'Review Steps' : done > 0 ? 'Continue' : 'Start'}
                  </button>
                  <button type="button" class="btn btn-sm" data-open-details="${exp.id}">View Details</button>
                </div>
              </div>`;
          }).join('')}
        </div>
        <div class="btn-group section-spacer">
          <button type="button" class="btn btn-danger" id="reset-progress-btn">Reset All Prototype Progress</button>
        </div>
      </div>
    `;
  }

  function renderTeacher() {
    const container = document.getElementById('teacher-content');
    if (!container) return;
    const stats = getStats();
    const currentExp = getExpById(progress.currentExpId);

    container.innerHTML = `
      <div class="callout callout-tip">
        <span class="callout-icon">${icon('info', 24)}</span>
        <div>
          <span class="callout-label">Prototype Demonstration Notice</span>
          <span>The table below combines <strong>your local session progress</strong> with <strong>illustrative demonstration rows</strong> (not real student records). VISIONLAB is an academic HCI prototype without a school database or login system.</span>
        </div>
      </div>

      <div class="card card-accent">
        <h2>Current Session Activity Preview</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Entry Label</th>
                <th>Current Experiment</th>
                <th>Steps Done</th>
                <th>Accessibility Profile</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Active Browser Session</strong> (Live)</td>
                <td>${currentExp.title}</td>
                <td>${stats.doneSteps} / ${stats.totalSteps}</td>
                <td>${window.VisionA11y.describeSummary()}</td>
                <td>${stats.pct}% overall</td>
              </tr>
              <tr>
                <td>Demo Profile A (Role-Play Persona)</td>
                <td>Simple Electric Circuit</td>
                <td>4 / 6</td>
                <td>Pure Black HC · Large text · 0.95× audio</td>
                <td>In progress (illustrative)</td>
              </tr>
              <tr>
                <td>Demo Profile B (Sample)</td>
                <td>Water Filtration Demonstration</td>
                <td>6 / 6</td>
                <td>Light Theme · Medium text · Wide spacing</td>
                <td>Completed (illustrative)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid grid-2 section-spacer">
        <div class="card">
          <h2>Suggested Classroom Use</h2>
          <ol style="padding-left:1.3rem;margin:0">
            <li style="margin-bottom:0.55rem"><strong>Pre-lab briefing (5 min):</strong> Let students open Experiment Details and listen to Safety Instructions at their own pace.</li>
            <li style="margin-bottom:0.55rem"><strong>Equipment setup:</strong> Use high-contrast tape (yellow/black), dark rubber mats behind clear glassware, and tactile bump stickers for key terminals.</li>
            <li style="margin-bottom:0.55rem"><strong>Paired equal participation:</strong> Assign hands-on tasks to low-vision students instead of limiting them to passive observation.</li>
            <li><strong>Teacher check-ins:</strong> Verbally confirm colour changes, measurements, and hazard boundaries without taking over the student's work.</li>
          </ol>
        </div>

        <div class="card">
          <h2>Accessibility Recommendations</h2>
          <ul class="check-list">
            <li class="check-item">${icon('check', 20)}<span>Ask each student what visual setup works best — residual vision needs differ greatly.</span></li>
            <li class="check-item">${icon('check', 20)}<span>Offer digital large-text/audio guidance as a choice alongside Braille, never forcing one format.</span></li>
            <li class="check-item">${icon('check', 20)}<span>Avoid pale marker colours (light yellow/green/blue) on whiteboards; verbalise written steps.</span></li>
            <li class="check-item">${icon('check', 20)}<span>Prefer low-hazard, non-flame experiments or close supervision when heat/chemicals are present.</span></li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderAudioDock(spState) {
    const dock = document.getElementById('audio-dock-status');
    const label = document.getElementById('audio-dock-label');
    const pauseBtn = document.getElementById('dock-pause-btn');
    if (!dock || !label) return;

    const textMap = {
      playing: 'Playing',
      paused: 'Paused',
      unsupported: 'No TTS',
      ready: 'Ready'
    };
    dock.className = `audio-status-pill ${spState.state === 'playing' ? 'is-playing' : spState.state === 'paused' ? 'is-paused' : ''}`;
    dock.innerHTML = `<span class="audio-bars" aria-hidden="true"><span></span><span></span><span></span></span><span>${textMap[spState.state] || 'Ready'}</span>`;
    label.textContent = spState.currentLabel || 'VISIONLAB Audio Ready';
    if (pauseBtn) {
      pauseBtn.innerHTML = spState.state === 'paused'
        ? `${icon('play', 18)} Resume`
        : `${icon('pause', 18)} Pause`;
    }
  }

  function renderAll() {
    renderDashboard();
    renderLibrary();
    renderDetails();
    renderGuide();
    renderAudioPanel();
    renderSettings();
    renderProgress();
    renderTeacher();
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* -------------------- Event Delegation -------------------- */
  function bindEvents() {
    document.addEventListener('click', e => {
      const target = e.target.closest('button, a');
      if (!target) return;

      if (target.dataset.nav) {
        navigate(target.dataset.nav);
        return;
      }
      if (target.dataset.goto) {
        navigate(target.dataset.goto);
        return;
      }
      if (target.dataset.filterCat) {
        activeCategory = target.dataset.filterCat;
        navigate('library');
        return;
      }
      if (target.dataset.libCat) {
        activeCategory = target.dataset.libCat;
        renderLibrary();
        return;
      }
      if (target.dataset.openDetails) {
        navigate('details', { expId: target.dataset.openDetails });
        return;
      }
      if (target.dataset.startExp) {
        const stepIdx = parseInt(target.dataset.step || '0', 10);
        navigate('guide', { expId: target.dataset.startExp, stepIndex: stepIdx });
        return;
      }
      if (target.dataset.jumpStep !== undefined) {
        progress.currentStepIndex = parseInt(target.dataset.jumpStep, 10);
        saveProgress();
        renderGuide();
        const exp = getExpById(progress.currentExpId);
        const s = exp.steps[progress.currentStepIndex];
        window.VisionSpeech.setCurrentContent(`${exp.title}. Step ${progress.currentStepIndex + 1}: ${s.instruction}`, `${exp.title} — Step ${progress.currentStepIndex + 1}`);
        if (window.VisionA11y.getPrefs().autoRead) window.VisionSpeech.speak();
        return;
      }
      if (target.dataset.stepDir) {
        const dir = parseInt(target.dataset.stepDir, 10);
        const exp = getExpById(progress.currentExpId);
        if (dir > 0) markStepDone(exp.id, progress.currentStepIndex);
        const nextIdx = Math.max(0, Math.min(exp.steps.length - 1, progress.currentStepIndex + dir));
        progress.currentStepIndex = nextIdx;
        saveProgress();
        renderGuide();
        const s = exp.steps[nextIdx];
        const msg = `${exp.title}. Step ${nextIdx + 1} of ${exp.steps.length}: ${s.title}. ${s.instruction} Safety reminder: ${s.safetyNote}`;
        window.VisionSpeech.setCurrentContent(msg, `${exp.title} — Step ${nextIdx + 1}`);
        if (window.VisionA11y.getPrefs().autoRead) window.VisionSpeech.speak(msg, `${exp.title} — Step ${nextIdx + 1}`);
        announce(`Moved to step ${nextIdx + 1} of ${exp.steps.length}`);
        return;
      }
      if (target.dataset.toggleStep !== undefined) {
        toggleStepDone(progress.currentExpId, parseInt(target.dataset.toggleStep, 10));
        return;
      }
      if (target.dataset.finishExp) {
        const exp = getExpById(target.dataset.finishExp);
        markStepDone(exp.id, exp.steps.length - 1);
        navigate('progress');
        return;
      }
      if (target.dataset.speakText) {
        window.VisionSpeech.speak(target.dataset.speakText, target.dataset.speakLabel || 'Instruction');
        return;
      }
      if (target.dataset.audioAction) {
        const act = target.dataset.audioAction;
        const exp = getExpById(progress.currentExpId);
        const s = exp.steps[progress.currentStepIndex] || exp.steps[0];
        if (!window.VisionSpeech.getState().currentText) {
          window.VisionSpeech.setCurrentContent(`${exp.title}. Step ${progress.currentStepIndex + 1}: ${s.instruction}`, `${exp.title} — Step ${progress.currentStepIndex + 1}`);
        }
        if (act === 'play') window.VisionSpeech.speak();
        if (act === 'pause') window.VisionSpeech.pauseOrResume();
        if (act === 'replay') window.VisionSpeech.replay();
        if (act === 'stop') window.VisionSpeech.stop();
        return;
      }
      if (target.dataset.setPref) {
        window.VisionA11y.update(target.dataset.setPref, target.dataset.value);
        announce(`Updated ${target.dataset.setPref} to ${target.dataset.value}`);
        renderAll();
        return;
      }
      if (target.dataset.quickSize) {
        window.VisionA11y.update('textSize', target.dataset.quickSize);
        renderAll();
        return;
      }
      if (target.dataset.quickTheme) {
        window.VisionA11y.update('theme', target.dataset.quickTheme);
        renderAll();
        return;
      }
      if (target.id === 'reset-prefs-btn') {
        window.VisionA11y.reset();
        announce('Accessibility settings reset to default.');
        renderAll();
        return;
      }
      if (target.id === 'reset-progress-btn') {
        progress = { ...DEFAULT_PROGRESS, completedSteps: {}, checkedMaterials: {} };
        saveProgress();
        announce('All prototype progress reset.');
        renderAll();
        return;
      }
      if (target.id === 'nav-toggle') {
        const nav = document.getElementById('main-nav');
        const expanded = nav.classList.toggle('open');
        target.setAttribute('aria-expanded', String(expanded));
      }
    });

    document.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.togglePref) {
        window.VisionA11y.update(t.dataset.togglePref, t.checked);
        announce(`${t.dataset.togglePref} ${t.checked ? 'enabled' : 'disabled'}`);
        renderAll();
      } else if (t.dataset.prefSelect) {
        window.VisionA11y.update(t.dataset.prefSelect, t.value);
        announce(`Speech speed set to ${t.value} times`);
        renderAll();
      } else if (t.dataset.matExp) {
        toggleMaterialChecked(t.dataset.matExp, parseInt(t.dataset.matIdx, 10));
      }
    });

    document.addEventListener('input', e => {
      if (e.target.id === 'library-search') {
        searchQuery = e.target.value;
        renderLibrary();
      }
    });

    // Keyboard shortcuts: Alt+R read, Alt+N next step, Alt+P prev step, Alt+A settings
    document.addEventListener('keydown', e => {
      if (!e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'r') {
        e.preventDefault();
        window.VisionSpeech.replay();
      } else if (k === 'a') {
        e.preventDefault();
        navigate('settings');
      } else if (k === 'n' && activeView === 'guide') {
        e.preventDefault();
        const btn = document.querySelector('[data-step-dir="1"]');
        if (btn && !btn.disabled) btn.click();
      } else if (k === 'p' && activeView === 'guide') {
        e.preventDefault();
        const btn = document.querySelector('[data-step-dir="-1"]');
        if (btn && !btn.disabled) btn.click();
      }
    });
  }

  /* -------------------- Init -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    window.VisionA11y.load();
    loadProgress();

    const firstExp = getExpById(progress.currentExpId);
    const firstStep = firstExp.steps[progress.currentStepIndex] || firstExp.steps[0];
    window.VisionSpeech.setCurrentContent(
      `${firstExp.title}. Step ${progress.currentStepIndex + 1}: ${firstStep.instruction}`,
      `${firstExp.title} — Step ${progress.currentStepIndex + 1}`
    );

    window.VisionSpeech.setStatusCallback(state => {
      renderAudioDock(state);
      if (activeView === 'audio') renderAudioPanel();
    });

    bindEvents();
    renderAll();
  });
})();
