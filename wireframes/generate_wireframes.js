// Generates 8 individual grayscale low-fidelity mobile wireframe SVGs
// plus a combined 4x2 board wireframes/wireframes.svg
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'individual');
fs.mkdirSync(outDir, { recursive: true });

const W = 280;
const H = 540;

function shell(num, title, subtitle, inner, annotations = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + 54}" width="${W}" height="${H + 54}" font-family="Arial, Helvetica, sans-serif">
  <!-- Background -->
  <rect x="0" y="0" width="${W}" height="${H + 54}" fill="#ffffff"/>
  <!-- Screen Label above frame -->
  <rect x="0" y="0" width="${W}" height="38" fill="#f3f3f3" stroke="#333333" stroke-width="1.5"/>
  <text x="10" y="16" font-size="11" font-weight="bold" fill="#111111">SCREEN ${num} — LOW-FIDELITY</text>
  <text x="10" y="31" font-size="12" font-weight="bold" fill="#222222">${title}</text>
  <!-- Mobile Frame -->
  <rect x="8" y="46" width="${W - 16}" height="${H}" rx="18" fill="#ffffff" stroke="#111111" stroke-width="2.5"/>
  <!-- Status bar -->
  <rect x="10" y="48" width="${W - 20}" height="24" rx="14" fill="#e6e6e6"/>
  <rect x="10" y="60" width="${W - 20}" height="12" fill="#e6e6e6"/>
  <text x="24" y="64" font-size="9" fill="#333333">9:41</text>
  <rect x="${W / 2 - 24}" y="53" width="48" height="8" rx="4" fill="#777777"/>
  <text x="${W - 46}" y="64" font-size="9" fill="#333333">100%</text>
  <line x1="8" y1="72" x2="${W - 8}" y2="72" stroke="#222222" stroke-width="1.5"/>
  <!-- Inner Wireframe Body (y: 72..536) -->
  ${inner}
  <!-- Bottom Home Indicator -->
  <line x1="8" y1="${H + 14}" x2="${W - 8}" y2="${H + 14}" stroke="#999999" stroke-width="1" stroke-dasharray="4 3"/>
  <rect x="${W / 2 - 44}" y="${H + 30}" width="88" height="5" rx="2.5" fill="#444444"/>
  <!-- Footer Caption -->
  <text x="${W / 2}" y="${H + 25}" text-anchor="middle" font-size="8.5" fill="#555555">${subtitle}</text>
  ${annotations}
</svg>`;
}

function imgPlaceholder(x, y, w, h, label = 'IMAGE / ICON') {
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f0f0f0" stroke="#444444" stroke-width="1.5"/>
  <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y + h}" stroke="#777777" stroke-width="1"/>
  <line x1="${x + w}" y1="${y}" x2="${x}" y2="${y + h}" stroke="#777777" stroke-width="1"/>
  <rect x="${x + w / 2 - 42}" y="${y + h / 2 - 9}" width="84" height="18" fill="#ffffff" stroke="#444444" stroke-width="1"/>
  <text x="${x + w / 2}" y="${y + h / 2 + 3.5}" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#222222">${label}</text>`;
}

function btn(x, y, w, h, label, filled = false) {
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${filled ? '#333333' : '#e5e5e5'}" stroke="#111111" stroke-width="1.8"/>
  <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="bold" fill="${filled ? '#ffffff' : '#111111'}">${label}</text>`;
}

function navBar(activeIdx = 0) {
  const items = ['Home', 'Labs', 'Audio', 'A11y'];
  const bw = (W - 20) / 4;
  let s = `<rect x="10" y="${H - 38}" width="${W - 20}" height="52" fill="#f2f2f2" stroke="#222222" stroke-width="1.5"/>`;
  items.forEach((it, i) => {
    const x = 10 + i * bw;
    const act = i === activeIdx;
    if (act) s += `<rect x="${x + 4}" y="${H - 32}" width="${bw - 8}" height="40" rx="4" fill="#333333"/>`;
    s += `<rect x="${x + bw / 2 - 8}" y="${H - 25}" width="16" height="14" fill="none" stroke="${act ? '#ffffff' : '#333333'}" stroke-width="1.5"/>`;
    s += `<text x="${x + bw / 2}" y="${H + 3}" text-anchor="middle" font-size="9" font-weight="bold" fill="${act ? '#ffffff' : '#222222'}">${it}</text>`;
  });
  return s;
}

function headerBar(title, hasBack = false, hasA11y = true) {
  let s = `<rect x="10" y="74" width="${W - 20}" height="42" fill="#dcdcdc" stroke="#222222" stroke-width="1.5"/>`;
  if (hasBack) {
    s += `<rect x="18" y="83" width="44" height="24" rx="4" fill="#ffffff" stroke="#222222" stroke-width="1.2"/>`;
    s += `<text x="40" y="99" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#111111">&lt; Back</text>`;
    s += `<text x="${W / 2 + 8}" y="99" text-anchor="middle" font-size="12" font-weight="bold" fill="#111111">${title}</text>`;
  } else {
    s += `<text x="22" y="100" font-size="12.5" font-weight="bold" fill="#111111">${title}</text>`;
  }
  if (hasA11y) {
    s += `<rect x="${W - 60}" y="83" width="42" height="24" rx="4" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>`;
    s += `<text x="${W - 39}" y="99" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#111111">Aa</text>`;
  }
  return s;
}

const screens = [
  {
    file: '01-welcome.svg',
    num: '01',
    title: 'Welcome Screen',
    subtitle: 'Entry point · Branding · Start &amp; A11y shortcut',
    inner: `
      ${headerBar('VISIONLAB', false, true)}
      ${imgPlaceholder(50, 134, 180, 108, 'APP LOGO / ICON')}
      <text x="${W / 2}" y="270" text-anchor="middle" font-size="16" font-weight="bold" fill="#111111">VISIONLAB</text>
      <rect x="34" y="282" width="212" height="10" fill="#cfcfcf"/>
      <rect x="48" y="298" width="184" height="10" fill="#cfcfcf"/>
      <rect x="64" y="314" width="152" height="10" fill="#cfcfcf"/>
      <text x="${W / 2}" y="338" text-anchor="middle" font-size="9" fill="#444444">[Accessible science guide intro text]</text>
      ${btn(26, 356, 228, 46, '[ START EXPLORING ]', true)}
      ${btn(26, 412, 228, 40, 'Accessibility Settings (Aa)', false)}
      ${btn(26, 462, 228, 36, '(Audio) Listen to Intro', false)}
      <rect x="26" y="508" width="228" height="32" fill="#f5f5f5" stroke="#555555" stroke-dasharray="4 2" stroke-width="1.2"/>
      <text x="${W / 2}" y="527" text-anchor="middle" font-size="8.5" fill="#333333">[WCAG 2.2 AA &amp; prototype notice]</text>
    `
  },
  {
    file: '02-dashboard.svg',
    num: '02',
    title: 'Dashboard',
    subtitle: 'Categories · Continue · Quick A11y · Progress',
    inner: `
      ${headerBar('Dashboard', false, true)}
      <text x="22" y="136" font-size="11.5" font-weight="bold" fill="#111111">Welcome, Student</text>
      <rect x="20" y="144" width="240" height="72" rx="6" fill="#efefef" stroke="#222222" stroke-width="1.8"/>
      <text x="32" y="162" font-size="9.5" font-weight="bold" fill="#333333">CONTINUE EXPERIMENT</text>
      <rect x="32" y="170" width="140" height="10" fill="#bdbdbd"/>
      <rect x="32" y="186" width="160" height="8" fill="#d9d9d9" stroke="#555555" stroke-width="1"/>
      <rect x="32" y="186" width="80" height="8" fill="#444444"/>
      <text x="200" y="194" font-size="8.5" font-weight="bold" fill="#222222">3/6</text>
      ${btn(178, 152, 72, 26, 'Resume', true)}
      <text x="22" y="238" font-size="10.5" font-weight="bold" fill="#111111">Experiment Categories</text>
      <rect x="20" y="246" width="114" height="58" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.5"/>
      <text x="77" y="272" text-anchor="middle" font-size="10" font-weight="bold" fill="#111111">Biology</text>
      <text x="77" y="288" text-anchor="middle" font-size="8.5" fill="#555555">[1 lab]</text>
      <rect x="146" y="246" width="114" height="58" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.5"/>
      <text x="203" y="272" text-anchor="middle" font-size="10" font-weight="bold" fill="#111111">Chemistry</text>
      <text x="203" y="288" text-anchor="middle" font-size="8.5" fill="#555555">[2 labs]</text>
      <rect x="20" y="314" width="114" height="58" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.5"/>
      <text x="77" y="340" text-anchor="middle" font-size="10" font-weight="bold" fill="#111111">Physics</text>
      <text x="77" y="356" text-anchor="middle" font-size="8.5" fill="#555555">[1 lab]</text>
      <rect x="146" y="314" width="114" height="58" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.5"/>
      <text x="203" y="338" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#111111">Environment</text>
      <text x="203" y="354" text-anchor="middle" font-size="8.5" fill="#555555">[1 lab]</text>
      <rect x="20" y="384" width="240" height="54" rx="6" fill="#f5f5f5" stroke="#444444" stroke-dasharray="4 2" stroke-width="1.4"/>
      <text x="30" y="401" font-size="9" font-weight="bold" fill="#222222">QUICK ACCESSIBILITY BAR</text>
      ${btn(28, 408, 66, 24, 'A-', false)}
      ${btn(107, 408, 66, 24, 'A+', false)}
      ${btn(186, 408, 66, 24, 'Contrast', false)}
      <rect x="20" y="448" width="240" height="44" rx="6" fill="#ffffff" stroke="#333333" stroke-width="1.5"/>
      <text x="32" y="467" font-size="9.5" font-weight="bold" fill="#222222">Progress Overview: 1 / 5 Done</text>
      <rect x="32" y="476" width="216" height="8" fill="#d9d9d9" stroke="#333333" stroke-width="1"/>
      <rect x="32" y="476" width="76" height="8" fill="#333333"/>
      ${navBar(0)}
    `
  },
  {
    file: '03-library.svg',
    num: '03',
    title: 'Experiment Library',
    subtitle: 'Search · Subject filter chips · 5 experiment cards',
    inner: `
      ${headerBar('Experiments', true, true)}
      <rect x="20" y="128" width="240" height="34" rx="6" fill="#f7f7f7" stroke="#222222" stroke-width="1.5"/>
      <text x="32" y="149" font-size="10" fill="#555555">[Search experiments...]</text>
      <rect x="20" y="170" width="44" height="24" rx="12" fill="#333333"/>
      <text x="42" y="185" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">All</text>
      <rect x="70" y="170" width="58" height="24" rx="12" fill="#e6e6e6" stroke="#333333"/>
      <text x="99" y="185" text-anchor="middle" font-size="9" fill="#111">Biology</text>
      <rect x="134" y="170" width="60" height="24" rx="12" fill="#e6e6e6" stroke="#333333"/>
      <text x="164" y="185" text-anchor="middle" font-size="9" fill="#111">Physics</text>
      <rect x="200" y="170" width="60" height="24" rx="12" fill="#e6e6e6" stroke="#333333"/>
      <text x="230" y="185" text-anchor="middle" font-size="9" fill="#111">Chem</text>
      ${[
        { y: 204, name: '1. Plant Growth Observation', meta: 'Biology · 15 min · Beginner' },
        { y: 298, name: '2. Water Filtration Demo', meta: 'Env. Sci · 20 min · Beginner' },
        { y: 392, name: '3. Simple Electric Circuit', meta: 'Physics · 20 min · Interm.' }
      ].map(c => `
        <rect x="20" y="${c.y}" width="240" height="84" rx="6" fill="#ffffff" stroke="#222222" stroke-width="1.6"/>
        <text x="30" y="${c.y + 18}" font-size="10.5" font-weight="bold" fill="#111111">${c.name}</text>
        <text x="30" y="${c.y + 33}" font-size="8.5" fill="#444444">${c.meta}</text>
        <rect x="30" y="${c.y + 41}" width="160" height="7" fill="#d4d4d4"/>
        <rect x="30" y="${c.y + 54}" width="110" height="22" rx="4" fill="#333333"/>
        <text x="85" y="${c.y + 68}" text-anchor="middle" font-size="9" font-weight="bold" fill="#ffffff">Open Details</text>
        <rect x="148" y="${c.y + 54}" width="102" height="22" rx="4" fill="#e5e5e5" stroke="#222222"/>
        <text x="199" y="${c.y + 68}" text-anchor="middle" font-size="9" font-weight="bold" fill="#111111">Start</text>
      `).join('')}
      <text x="${W / 2}" y="492" text-anchor="middle" font-size="8.5" fill="#555555">↓ Scroll for 4. States of Matter &amp; 5. Acid/Base</text>
      ${navBar(1)}
    `
  },
  {
    file: '04-details.svg',
    num: '04',
    title: 'Experiment Details',
    subtitle: 'Objective · Safety warning · Materials · Start CTA',
    inner: `
      ${headerBar('Details', true, true)}
      <text x="22" y="138" font-size="12.5" font-weight="bold" fill="#111111">Plant Growth Observation</text>
      <rect x="22" y="146" width="66" height="18" rx="9" fill="#e6e6e6" stroke="#333"/>
      <text x="55" y="158" text-anchor="middle" font-size="8.5" font-weight="bold">Biology</text>
      <rect x="94" y="146" width="68" height="18" rx="9" fill="#e6e6e6" stroke="#333"/>
      <text x="128" y="158" text-anchor="middle" font-size="8.5" font-weight="bold">15 min</text>
      <text x="22" y="182" font-size="10" font-weight="bold" fill="#111111">OBJECTIVE</text>
      <rect x="22" y="188" width="236" height="9" fill="#cfcfcf"/>
      <rect x="22" y="201" width="198" height="9" fill="#cfcfcf"/>
      <rect x="20" y="220" width="240" height="72" rx="6" fill="#efefef" stroke="#111111" stroke-width="2.2"/>
      <text x="32" y="238" font-size="10" font-weight="bold" fill="#111111">[!] SAFETY INSTRUCTIONS</text>
      <rect x="32" y="246" width="210" height="8" fill="#bdbdbd"/>
      <rect x="32" y="260" width="192" height="8" fill="#bdbdbd"/>
      <rect x="32" y="274" width="160" height="8" fill="#bdbdbd"/>
      <text x="22" y="312" font-size="10" font-weight="bold" fill="#111111">REQUIRED MATERIALS (Checklist)</text>
      ${[322, 344, 366, 388].map(y => `
        <rect x="22" y="${y}" width="14" height="14" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
        <rect x="44" y="${y + 3}" width="196" height="8" fill="#cccccc"/>
      `).join('')}
      <text x="22" y="422" font-size="9.5" font-weight="bold" fill="#333333">EXPECTED OUTCOMES</text>
      <rect x="22" y="428" width="220" height="8" fill="#d8d8d8"/>
      ${btn(20, 446, 240, 42, '[ START STEP-BY-STEP GUIDE ]', true)}
      ${navBar(1)}
    `
  },
  {
    file: '05-step-guide.svg',
    num: '05',
    title: 'Step-by-Step Guide',
    subtitle: 'One instruction per step · Audio · Prev/Next',
    inner: `
      ${headerBar('Step Guide', true, true)}
      <text x="22" y="135" font-size="10" font-weight="bold" fill="#111111">Step 2 of 6</text>
      <text x="226" y="135" font-size="9.5" fill="#333333">33%</text>
      <rect x="22" y="142" width="236" height="10" rx="5" fill="#e0e0e0" stroke="#222222"/>
      <rect x="22" y="142" width="78" height="10" rx="5" fill="#333333"/>
      <rect x="20" y="162" width="240" height="122" rx="8" fill="#f7f7f7" stroke="#111111" stroke-width="2.2"/>
      <text x="32" y="182" font-size="9" font-weight="bold" fill="#444444">ONE INSTRUCTION PER STEP</text>
      <rect x="32" y="192" width="214" height="13" fill="#bcbcbc"/>
      <rect x="32" y="212" width="204" height="13" fill="#bcbcbc"/>
      <rect x="32" y="232" width="174" height="13" fill="#bcbcbc"/>
      <text x="32" y="268" font-size="8.5" fill="#444444">[Large readable instruction text block]</text>
      ${imgPlaceholder(20, 294, 240, 62, 'STEP DIAGRAM')}
      <rect x="20" y="366" width="240" height="36" rx="5" fill="#efefef" stroke="#111111" stroke-width="1.6"/>
      <text x="30" y="388" font-size="9.5" font-weight="bold" fill="#111111">[!] Safety Reminder Box</text>
      ${btn(20, 412, 114, 34, '(Audio) Read', false)}
      ${btn(146, 412, 114, 34, 'Repeat', false)}
      ${btn(20, 456, 114, 40, '&lt; Previous', false)}
      ${btn(146, 456, 114, 40, 'Next Step &gt;', true)}
      ${navBar(1)}
    `
  },
  {
    file: '06-audio-assistant.svg',
    num: '06',
    title: 'Audio Assistant',
    subtitle: 'TTS status · Play/Pause/Replay · Speech speed',
    inner: `
      ${headerBar('Audio Assistant', true, true)}
      <rect x="78" y="132" width="124" height="26" rx="13" fill="#333333"/>
      <text x="140" y="149" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ffffff">[●] AUDIO PLAYING</text>
      <circle cx="${W / 2}" cy="212" r="42" fill="#efefef" stroke="#111111" stroke-width="2.2"/>
      <path d="M126 198 L142 198 L152 188 L152 236 L142 226 L126 226 Z" fill="#333333"/>
      <path d="M160 202 Q168 212 160 222" fill="none" stroke="#111111" stroke-width="2.5"/>
      <rect x="24" y="268" width="232" height="58" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.4"/>
      <text x="34" y="286" font-size="9" font-weight="bold" fill="#222222">NOW READING: Step 2 of 6</text>
      <rect x="34" y="294" width="204" height="8" fill="#cccccc"/>
      <rect x="34" y="308" width="170" height="8" fill="#cccccc"/>
      ${btn(24, 340, 110, 42, 'Play', true)}
      ${btn(146, 340, 110, 42, 'Pause', false)}
      ${btn(24, 392, 110, 38, 'Replay', false)}
      ${btn(146, 392, 110, 38, 'Stop', false)}
      <text x="26" y="454" font-size="10" font-weight="bold" fill="#111111">SPEECH SPEED</text>
      <rect x="24" y="462" width="232" height="32" rx="6" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <text x="36" y="482" font-size="10" fill="#111111">0.95x — Clear Default        [ v ]</text>
      ${navBar(2)}
    `
  },
  {
    file: '07-settings.svg',
    num: '07',
    title: 'Accessibility Settings',
    subtitle: 'Text size · Contrast · Theme · Spacing · Audio',
    inner: `
      ${headerBar('Settings (A11y)', true, false)}
      <text x="22" y="136" font-size="10" font-weight="bold" fill="#111111">1. TEXT SIZE</text>
      ${btn(20, 144, 74, 34, 'Small', false)}
      ${btn(103, 144, 74, 34, 'Medium', true)}
      ${btn(186, 144, 74, 34, 'Large', false)}
      <text x="22" y="200" font-size="10" font-weight="bold" fill="#111111">2. CONTRAST / THEME</text>
      ${btn(20, 208, 76, 34, 'Dark HC', true)}
      ${btn(102, 208, 76, 34, 'Black HC', false)}
      ${btn(184, 208, 76, 34, 'Light', false)}
      <text x="22" y="264" font-size="10" font-weight="bold" fill="#111111">3. INTERFACE SCALE (ZOOM)</text>
      ${btn(20, 272, 74, 32, '100%', true)}
      ${btn(103, 272, 74, 32, '115%', false)}
      ${btn(186, 272, 74, 32, '130%', false)}
      <text x="22" y="328" font-size="10" font-weight="bold" fill="#111111">4. READING &amp; AUDIO TOGGLES</text>
      ${[
        { y: 336, label: 'Increased Spacing', on: true },
        { y: 374, label: 'Reduced Clutter', on: false },
        { y: 412, label: 'Auto-Read Steps', on: true }
      ].map(t => `
        <rect x="20" y="${t.y}" width="240" height="32" rx="6" fill="#f7f7f7" stroke="#333333" stroke-width="1.3"/>
        <text x="30" y="${t.y + 20}" font-size="9.5" font-weight="bold" fill="#111111">${t.label}</text>
        <rect x="210" y="${t.y + 7}" width="38" height="18" rx="9" fill="${t.on ? '#333333' : '#dddddd'}" stroke="#111111"/>
        <circle cx="${t.on ? 239 : 219}" cy="${t.y + 16}" r="6" fill="${t.on ? '#ffffff' : '#555555'}"/>
      `).join('')}
      <rect x="20" y="454" width="240" height="40" rx="6" fill="#efefef" stroke="#333333" stroke-dasharray="4 2"/>
      <text x="${W / 2}" y="472" text-anchor="middle" font-size="9" font-weight="bold" fill="#111111">LIVE PREVIEW BOX</text>
      <text x="${W / 2}" y="485" text-anchor="middle" font-size="8.5" fill="#444444">Sample high-contrast step text</text>
      ${navBar(3)}
    `
  },
  {
    file: '08-progress.svg',
    num: '08',
    title: 'Progress Tracker',
    subtitle: 'Completed labs · Active lab · Step overview',
    inner: `
      ${headerBar('Progress Tracker', true, true)}
      <rect x="20" y="128" width="114" height="58" rx="6" fill="#efefef" stroke="#111111" stroke-width="1.6"/>
      <text x="77" y="154" text-anchor="middle" font-size="18" font-weight="bold" fill="#111111">2 / 5</text>
      <text x="77" y="172" text-anchor="middle" font-size="9" fill="#333333">Labs Done</text>
      <rect x="146" y="128" width="114" height="58" rx="6" fill="#efefef" stroke="#111111" stroke-width="1.6"/>
      <text x="203" y="154" text-anchor="middle" font-size="18" font-weight="bold" fill="#111111">50%</text>
      <text x="203" y="172" text-anchor="middle" font-size="9" fill="#333333">Total Steps</text>
      <text x="22" y="210" font-size="10" font-weight="bold" fill="#111111">EXPERIMENT PROGRESS</text>
      ${[
        { y: 220, name: 'Plant Growth', pct: 100, status: 'DONE ✓' },
        { y: 278, name: 'Water Filtration', pct: 100, status: 'DONE ✓' },
        { y: 336, name: 'Simple Circuit', pct: 50, status: '3 / 6' },
        { y: 394, name: 'States of Matter', pct: 0, status: '0 / 6' }
      ].map(r => `
        <rect x="20" y="${r.y}" width="240" height="48" rx="6" fill="#ffffff" stroke="#222222" stroke-width="1.4"/>
        <text x="30" y="${r.y + 18}" font-size="10" font-weight="bold" fill="#111111">${r.name}</text>
        <text x="248" y="${r.y + 18}" text-anchor="end" font-size="9" font-weight="bold" fill="#222222">${r.status}</text>
        <rect x="30" y="${r.y + 28}" width="220" height="9" rx="4" fill="#e0e0e0" stroke="#333333" stroke-width="1"/>
        <rect x="30" y="${r.y + 28}" width="${Math.round(220 * r.pct / 100)}" height="9" rx="4" fill="#333333"/>
      `).join('')}
      ${btn(20, 456, 240, 38, 'Resume Current Experiment', true)}
      ${navBar(0)}
    `
  }
];

screens.forEach(sc => {
  const svg = shell(sc.num, sc.title, sc.subtitle, sc.inner);
  fs.writeFileSync(path.join(outDir, sc.file), svg, 'utf8');
});

// Build combined 4x2 SVG sheet
const cols = 4, rows = 2;
const pad = 28;
const cellW = W;
const cellH = H + 54;
const totalW = pad + cols * (cellW + pad);
const totalH = 96 + rows * (cellH + pad);

let board = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" font-family="Arial, Helvetica, sans-serif">
  <rect width="${totalW}" height="${totalH}" fill="#ffffff"/>
  <text x="${pad}" y="42" font-size="24" font-weight="bold" fill="#111111">VISIONLAB — Low-Fidelity Mobile Wireframes (8 Core Screens)</text>
  <text x="${pad}" y="66" font-size="13" fill="#444444">Monochrome concept sketches demonstrating layout, hierarchy, large touch targets, step-by-step guidance, audio assistant, and accessibility controls.</text>
  <line x1="${pad}" y1="78" x2="${totalW - pad}" y2="78" stroke="#111111" stroke-width="2"/>
`;

screens.forEach((sc, idx) => {
  const c = idx % cols;
  const r = Math.floor(idx / cols);
  const x = pad + c * (cellW + pad);
  const y = 94 + r * (cellH + pad);
  const innerSvg = shell(sc.num, sc.title, sc.subtitle, sc.inner)
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');
  board += `<g transform="translate(${x}, ${y})">${innerSvg}</g>\n`;
});

board += `</svg>`;
fs.writeFileSync(path.join(__dirname, 'wireframes.svg'), board, 'utf8');
console.log('Generated 8 individual SVGs + wireframes.svg');
