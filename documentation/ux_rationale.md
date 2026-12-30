# VISIONLAB — User Experience (UX) Rationale (15%)

This rationale explains how **VISIONLAB's** design choices directly support usability, engagement, confidence, independence, and positive emotional/motivational outcomes for secondary school students with low vision.

> **Transparency Note:** Because formal usability testing with real students has not yet occurred, these points explain the **intended UX rationale** grounded in HCI guidelines (ISO 9241-210:2019; W3C, 2023; Seeman-Horwitz et al., 2021) and insights from the team's assumed role-play persona (*Farid*).

---

## A. Usability

Usability focuses on **ease of learning, predictable navigation, and efficient interaction**:
- **Shallow architecture:** All eight primary views sit one tap away in the persistent header, avoiding buried menus that frustrate low-vision learners.
- **One instruction per step:** Eliminates wall-of-text worksheets and prevents horizontal scrolling or "losing one's place" during screen magnification.
- **Oversized interactive targets:** Primary controls use `min-height: 52–60px`, bold borders, and clear spacing to reduce mis-taps during hands-on lab work.
- **Instant personalisation:** Adjustments to text size (Small/Medium/Large), theme (Dark Navy HC / Pure Black HC / Light), and spacing take effect immediately and persist via `LocalStorage`.

## B. Engagement

Sustained engagement requires making science feel approachable, structured, and rewarding:
- **Curated experiment categories:** Organising five safe labs across Biology, Chemistry, Physics, and Environmental Science lets students browse topics aligned with school lessons.
- **Visible progress feedback:** Overall completion bars, step-jump indicators (`1..6`), and `✓ Completed` badges transform abstract lab handouts into achievable milestones.
- **Interactive preparation:** Checking off materials one by one before starting keeps students actively involved instead of passively waiting for peers.

## C. Confidence

Many low-vision students hesitate in laboratories due to fear of spilling liquids, misreading small scales, or being embarrassed by mistakes (Supalo et al., 2016):
- **Safety-first flow:** Prominent `[!]` **Safety Instructions** appear before the Start button and repeat concise **Safety Reminders** inside each individual step, removing guesswork about hazards.
- **Non-flame, high-contrast lab adaptations:** Practical tips recommend dark rubber mats, bold yellow/black tape labels, tinted blue ice inside white bowls, and low-voltage 3 V circuits.
- **Audio confirmation:** The `Read Aloud`, `Repeat Instruction`, and adjustable speed (`0.75×–1.4×`) controls let students double-check measurements and instructions silently or via headphones without repeatedly interrupting the teacher.

## D. Independence

A core goal of accessible educational technology is shifting students from passive dependency toward **autonomous participation**:
- **Self-directed pacing:** Students control when to play, pause, replay, or advance to the next step rather than struggling to keep up with the fastest classmate.
- **User-owned accessibility profile:** Allowing learners to choose between high-contrast dark, pure black, or light themes—and between visual reading, audio assistance, or both—respects personal residual vision rather than imposing a single rigid accommodation.
- **Reduced reliance on peers for reading:** Clear, enlarged typography and TTS remove the need to ask a desk partner *"What does this say?"* for every line.

## E. Emotional and Motivational Factors

| Emotional / Motivational Factor | Problem Addressed | VISIONLAB Feature Connection |
| :--- | :--- | :--- |
| **Confidence** | Fear of errors, spills, or looking foolish in front of peers. | Pre-lab Safety box, per-step reminders, `Repeat Instruction`, and optional Audio Guide. |
| **Frustration Reduction** | Eye strain, tiny fonts, pale colours, crowded menus, lost scroll position. | Default Dark Navy HC theme, Large text (`23px`), vertical reflow scaling, Reduced Clutter toggle. |
| **Sense of Achievement** | Being relegated to an observer role with no hands-on completion. | Interactive materials checklist, step completion toggles, and Progress Tracker (`%` & labs done). |
| **Learning Motivation** | Giving up quickly on dense text-heavy science worksheets. | Clean single-step cards, engaging safe experiments, high-contrast custom SVG visual previews. |
| **Inclusion & Dignity** | Feeling "different" or left out (*"terpinggir"*) during group labs. | Mainstream modern interface design empowering equal hands-on roles alongside sighted peers. |
| **Independence** | Always waiting for a friend or teacher to read labels aloud. | Persistent `LocalStorage` settings, self-paced TTS playback, and keyboard-accessible navigation. |
