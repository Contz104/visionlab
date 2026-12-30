# VISIONLAB — Interaction Design Documentation (15%)

This document explains the HCI principles, task flows, navigation architecture, interface type comparison, and WCAG 2.2 AA accessibility justifications implemented in **VISIONLAB**.

---

## 1. Applied HCI & Interaction Design Principles

Grounded in Nielsen's Usability Heuristics (Nielsen, 1994/2020) and W3C cognitive/visual accessibility guidance (W3C, 2023; Seeman-Horwitz et al., 2021):

| # | Principle | Application in VISIONLAB | Benefit for Low-Vision Students |
| :--- | :--- | :--- | :--- |
| 1 | **Visibility of System Status** | Step progress bar (`Step 2 of 6`), completion badges (`✓ Completed`), live `Audio Playing / Paused / Ready` status pill with animated bars, and `aria-live` announcements. | Students always know where they are in the lab and whether audio is active. |
| 2 | **Consistency and Standards** | Identical header, navigation bar, persistent bottom audio dock, and button hierarchy across every view; standard icons always paired with text labels. | Predictable screen layouts eliminate re-learning on every page. |
| 3 | **Recognition Rather Than Recall** | Resume card on Dashboard, interactive materials checklist, visible step-jump buttons (`1..6`), and icons paired with explicit labels (`Read Aloud`, `Safety`). | Minimises working-memory load while juggling physical lab equipment. |
| 4 | **User Control and Freedom** | Back/Previous/Next buttons, undoable step-complete toggle, Stop/Pause/Replay audio buttons, and `Reset to Default Settings` button. | Students move at their own pace without fear of getting stuck. |
| 5 | **Error Prevention** | Safety instructions displayed prominently **before** the Start button; tactile/high-contrast warnings on clear liquids; confirmation-style non-flame experiment designs; disabled Previous button on Step 1. | Reduces accidental spills, burns, or misread lab materials. |
| 6 | **Flexibility and Efficiency** | Quick accessibility buttons on Dashboard, `Alt+R`/`Alt+N`/`Alt+P`/`Alt+A` keyboard shortcuts, auto-read toggle, and direct step-jump pills. | Supports both first-time learners and experienced returning users. |
| 7 | **Simple and Minimalist Design** | Strictly **one instruction per step**, spacious cards, generous margins, and an optional **Reduced Visual Clutter** toggle hiding secondary tips/badges. | Prevents visual crowding and keeps focus on the active action. |
| 8 | **Accessibility & Inclusive Design** | Three high-contrast themes, 3 text sizes, responsive vertical reflow scaling (no horizontal scroll), large ≥52px touch targets, visible `:focus-visible` outlines, and dual visual + audio feedback. | Directly satisfies WCAG 2.2 AA and supports diverse residual-vision needs. |

---

## 2. Task Flows & Navigation Diagrams

All diagrams are generated as vector SVGs inside `VISIONLAB/diagrams/`:

1. **Main Student Task Flow** — [`diagrams/user-flow.svg`](../diagrams/user-flow.svg)  
   `Welcome → Dashboard → Experiment Library → Experiment Details → Safety Instructions → Experiment Guide → Listen to Instructions → Complete Steps → Progress Tracker`
2. **Accessibility Settings Flow** — [`diagrams/accessibility-flow.svg`](../diagrams/accessibility-flow.svg)  
   `Any Screen → [Aa] / Alt+A → Text Size / Theme / Scale / Spacing / Audio Rate → Live Preview → LocalStorage Save → Return to Learning`
3. **Navigation & Information Architecture** — [`diagrams/navigation-flow.svg`](../diagrams/navigation-flow.svg)  
   Shallow 2-level structure: persistent top header (`Welcome`, `Dashboard`, `Experiments`, `Step Guide`, `Audio Assistant`, `Settings`, `Progress`, `Teacher Info`) + persistent bottom audio dock.

---

## 3. Interface Type Comparison: GUI vs. VUI vs. Audio-Assisted Interaction

To address Learning Outcome 3 (*"Compare and justify the use of different types of user interfaces for accessibility"*), three interaction paradigms were evaluated for a secondary school science laboratory setting:

| Criterion | Graphical User Interface (GUI) | Voice User Interface (VUI) | Audio-Assisted Interaction (Hybrid GUI + TTS) |
| :--- | :--- | :--- | :--- |
| **Core Mechanism** | Visual screens, buttons, cards, typography, icons. | Spoken voice commands and spoken responses (hands-free). | Structured high-contrast GUI paired with user-controlled Text-to-Speech (`Read Aloud`, `Pause`, `Replay`). |
| **Strengths** | Precise visual overview; easy scanning; leverages residual vision; works reliably in noisy rooms. | Hands-free operation when hands are wet or holding glassware; zero visual acuity required. | Combines residual vision with auditory reinforcement; user chooses **when** to listen; zero speech-recognition errors; works offline/locally via Web Speech API. |
| **Weaknesses** | Standard layouts strain eyes, shrink labels, or lose place under magnification. | Fails in noisy school labs (25+ students talking); privacy/embarrassment speaking aloud; accents/dialect recognition errors; poor for reviewing dense lists. | Requires tapping a large button or shortcut (`Alt+R`); voice quality depends on browser OS voices; does not capture spoken lab notes. |
| **Accessibility Benefit for Low Vision** | **High** when custom-designed with dark high contrast, large text, and reflow scaling. | **Moderate–High** for completely blind users, but fragile in active group classrooms. | **Highest** for low-vision secondary learners who retain partial sight and want control without overwhelming noise or robotic screen readers. |

### Justification of Chosen Hybrid Approach

VISIONLAB intentionally adopts a **Hybrid GUI + Audio-Assisted Interface** (rather than pure VUI or visual-only GUI):
- **Respects residual vision:** Students who prefer using their remaining sight (mirroring the role-play persona Farid) can read high-contrast, enlarged, clutter-free instructions without being forced into audio-only or Braille-only modes.
- **Reduces eye fatigue:** Optional TTS (`Web Speech API`) lets learners rest their eyes while keeping instructions accurate, paced, and repeatable.
- **Practical for real classrooms:** Unlike microphone-based VUI, button-triggered audio works reliably in lively science labs with zero paid cloud speech-recognition APIs, while preserving full keyboard/switch accessibility.
- **Future extension:** Full hands-free VUI commands could be evaluated later as an optional add-on for wet-hand scenarios once noise-robust local speech recognition is tested.

---

## 4. Accessibility Guidelines Justification (WCAG 2.2 AA & Prototype Limitations)

| WCAG 2.2 Guideline | Success Criterion | How VISIONLAB Complies |
| :--- | :--- | :--- |
| **Perceivable** | **1.4.3 Contrast (Minimum)** & **1.4.11 Non-text Contrast** | Dark navy (`#0b1220`) with white (`#ffffff`, ~18:1) and yellow (`#ffd60a`, ~13:1); pure black HC (`21:1`); accessible light theme (`#0f172a` on `#f4f6fa`, >15:1). |
| **Perceivable** | **1.4.1 Use of Color** | Every status, category, safety warning, and progress badge combines **icon + text label** (never colour alone). |
| **Perceivable** | **1.4.4 Resize Text** & **1.4.10 Reflow** | Text sizes (16/19/23px) and interface scaling (100/115/130%) reflow vertically into single columns with no horizontal scrolling. |
| **Operable** | **2.1.1 Keyboard** & **2.4.7 Focus Visible** | All controls are native `<button>`, `<a>`, `<input>`, `<select>` elements with 4px high-contrast `:focus-visible` outlines and skip link. |
| **Operable** | **2.5.8 Target Size (Minimum)** | Buttons enforce `min-height: 48–60px` (far exceeding WCAG 2.2 AA's 24×24 CSS px minimum). |
| **Understandable** | **3.1.1 Language** & **3.2.3 Consistent Navigation** | Clear `<html lang="en">`, plain-language lab steps, and consistent top navigation across all views. |
| **Robust** | **4.1.2 Name, Role, Value** & **4.1.3 Status Messages** | Semantic landmarks (`header`, `nav`, `main`, `aside`, `footer`), `role="progressbar"`, `aria-pressed`, `aria-current`, and `aria-live="polite"`. |

**Documented Prototype Limitations:**
- Web Speech API voice clarity and language packs vary across browsers/operating systems.
- Formal testing with assistive screen readers (NVDA, JAWS, TalkBack, VoiceOver) is planned in the Usability Study Plan but **has not yet been executed**.
- Custom SVG diagrams include `role="img"` and `aria-label`, though physical tactile/braille equivalents are outside software scope.
