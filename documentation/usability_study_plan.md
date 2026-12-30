# VISIONLAB — Usability Study Plan (25%)

> **Important Status Notice:** This is a **proposed usability evaluation plan**. **No real participants have been recruited, tested, or scored yet.** All numerical targets below are **proposed evaluation benchmarks**, not actual study results.

---

## A. Target Participants (Proposed Recruitment Targets)

Following standard formative usability testing guidance (typically 5–8 representative users uncover the majority of core usability issues; Nielsen Norman Group) and teacher stakeholder coverage:

| Participant Group | Proposed Count | Role / Recruitment Criteria | Recruitment Note |
| :--- | :---: | :--- | :--- |
| **Low-Vision Secondary School Students** | **5–8 students** | Ages 13–17 (Form 1–5) with varying degrees of residual vision; able to read enlarged text and/or use audio support. | Subject to school permission, ethics approval, and parental/guardian consent. |
| **Science Teachers** | **2–3 teachers** | Currently teaching secondary-school Biology, Chemistry, Physics, or general Science practicals. | Evaluate classroom feasibility, safety clarity, and curriculum fit. |
| **Special Education Teachers** | **1–2 teachers** | Experienced supporting students with visual impairments / IEPs in inclusive classrooms. | Evaluate accessibility flexibility and pedagogical accommodations. |

---

## B. Proposed Testing Methods

Four complementary evaluation methods are planned:
1. **Task-Based Usability Testing:** Participants perform seven realistic core tasks using the VISIONLAB prototype while a facilitator observes quietly without intervening unless safety/frustration requires help.
2. **Concurrent Think-Aloud Protocol:** Participants verbalise what they see, expect, and feel confused about while navigating screens (audio recorded only with explicit consent).
3. **Post-Test Questionnaire:** Adapted, accessible **System Usability Scale (SUS)** (Brooke, 1996) plus short Likert items on contrast comfort, audio clarity, and perceived confidence — delivered in large print, high-contrast digital form, or read aloud.
4. **Short Semi-Structured Debrief Interview:** 5–10 minute conversation probing favourite features, remaining visual/audio frustrations, and classroom safety concerns.

---

## C. Standardized Testing Tasks

| Task ID | Task Description Given to Participant | Primary Module(s) Tested |
| :---: | :--- | :--- |
| **T1** | *Find a science experiment about plants or electricity.* | Dashboard, Experiment Library, Search/Filter |
| **T2** | *Read the experiment's objectives, required materials, and safety instructions.* | Experiment Details, Checklist, Safety Box |
| **T3** | *Start the step-by-step experiment guide.* | Experiment Details → Step-by-Step Guide |
| **T4** | *Use the audio assistant to listen to the instruction and replay it at a slower speed.* | Step Guide, Audio Assistant, Dock |
| **T5** | *Change the text size to Large and switch the contrast/theme to one that feels most comfortable.* | Accessibility Settings, Live Preview |
| **T6** | *Complete at least three steps and mark them done using Previous/Next controls.* | Step-by-Step Guide, Progress State |
| **T7** | *Check your overall experiment progress.* | Progress Tracker |

---

## D. Evaluation Metrics Framework

| Dimension | Specific Metric | How It Is Measured |
| :--- | :--- | :--- |
| **Effectiveness** | Task completion rate; number of completed tasks (out of 7); errors made (wrong clicks, missed safety info, dead ends). | Facilitator observation checklist + session notes. |
| **Efficiency** | Time taken per task (seconds); number of navigation steps vs optimal path; frequency of facilitator assistance required. | Timed task log (with generous low-vision allowance; no pressure). |
| **Satisfaction** | Post-test SUS score (0–100); perceived ease of use (1–5); perceived confidence rating (1–5). | Accessible adapted SUS + Likert questionnaire (Brooke, 1996). |
| **Accessibility** | Text readability rating; contrast suitability; audio clarity & pacing; keyboard-only (`Tab`/`Enter`) operability; screen reader check (NVDA/TalkBack). | Accessibility audit checklist + participant qualitative feedback. |

---

## E. Testing Procedure (Step-by-Step Session — ~35–45 Minutes)

1. **Participant Briefing:** Welcome participant warmly; explain we are testing the **application**, never the student; explain right to pause, skip, or stop anytime.
2. **Consent & Accessibility Needs Check:** Confirm signed informed consent (and parent/guardian consent for minors). Ask preferred screen distance, lighting, device (mobile/laptop), zoom level, and headphones.
3. **Prototype Introduction (2–3 min):** Show the Welcome Screen briefly and confirm whether this session tests the low-fidelity wireframe walkthrough or interactive web prototype.
4. **Task Execution (15–20 min):** Present Tasks T1–T7 one at a time in plain spoken/written form using think-aloud.
5. **Observation & Recording:** Log task completion (`Success / Partial / Failed`), time, navigation detours, errors, and notable quotes using anonymised IDs (`P01`, `P02`, ...).
6. **Post-Test Questionnaire (5 min):** Administer adapted SUS & confidence ratings in the participant's preferred accessible format.
7. **Short Interview (5–10 min):** Ask open-ended questions on confusion points, emotional comfort, and classroom integration.
8. **Analysis & Reporting:** Aggregate completion rates, mean times, SUS scores, and thematic pain points to prioritise iterative redesign (ISO 9241-210:2019).

---

## F. Ethical Considerations

- **Informed Consent & Assent:** Written/accessible informed consent from adult participants, plus **parental/guardian consent and student assent** for all minors (<18 years).
- **Voluntary Participation & Right to Withdraw:** Clear statement that declining or withdrawing at any point carries **zero academic or social penalty**.
- **Privacy & Anonymisation:** Replace all names with participant codes (`P01–P08`, `T01–T03`); store notes securely; delete recordings after analysis.
- **Accessible Testing Materials:** Provide consent forms, task cards, and questionnaires in large high-contrast print, digital format, and/or audio read-aloud.
- **Supervision & Lab Safety:** Conduct tests in a calm, well-lit, barrier-free environment with teacher/guardian proximity; use software walkthroughs only (no hazardous chemicals handled during software testing).

---

## G. Evaluation Metrics & Proposed Targets Table

*(All target values are **proposed benchmarks** to evaluate success after real testing — NOT actual findings.)*

| Metric | Measurement Method | Proposed Target *(Not Actual Result)* | Purpose |
| :--- | :--- | :--- | :--- |
| Task Completion Rate | Observation checklist (T1–T7) | ≥ 85% unassisted or minor hint | Verify core tasks are achievable. |
| Critical Safety Visibility | Did user notice Safety box in T2? | 100% recall safety rule before start | Confirm hazard prevention works. |
| Error Rate | Count of wrong taps / backtracking | ≤ 1 minor error per task | Identify confusing labels or flows. |
| Task Efficiency (T1–T7) | Stopwatch / session log | Median ≤ 45–60 s per core task | Ensure low navigation friction. |
| System Usability Scale (SUS) | Post-test 10-item questionnaire | Mean score ≥ 70 / 100 | Benchmark overall perceived usability. |
| Confidence & Ease Rating | 5-point Likert scale | Mean ≥ 4.0 / 5.0 | Assess emotional comfort & readiness. |
| Text & Contrast Readability | Low-vision participant rating | ≥ 85% rate "Clear / Comfortable" | Validate visual accessibility choices. |
| Audio Clarity & Control | Observation + Likert item | ≥ 4.0 / 5.0 clarity; Play/Replay understood | Validate Web Speech API UX. |
| Keyboard Navigation | Technical audit (`Tab` / `Alt` keys) | 100% interactive controls reachable | Confirm WCAG 2.2 AA operability. |
