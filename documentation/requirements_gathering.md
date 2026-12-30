# VISIONLAB — Requirements Gathering Report (20%)

**Project Title:** Designing an Accessible Science Experiment Application for Low-Vision Secondary School Students  
**Institution:** Universiti Teknikal Malaysia Melaka (UTeM) — Computer Science (HCI PBL Group Assignment)  
**Team Members:**
1. Husam Abdulatef Ahmed Yousef Harpah (`B032320128`) — Team Leader (`B032320128@student.utem.edu.my`)
2. Nur Damia Binti Kamaruddin (`B032510596`) — Member (`B032510598@student.utem.edu.my`) *(Verify ID vs email digits before submission)*
3. Dzul Wan Adha Bin Mat Nasir (`B032510592`) — Member (`B032510592@student.utem.edu.my`)
4. Ahmad Haziq Mirza Bin Muhamad Zulkifli (`B032410508`) — Member (`B032410508@student.utem.edu.my`)

> **Academic Integrity Statement:** No real-world interviews with human secondary school students, classroom observations, questionnaires, or usability tests have been conducted yet. This report strictly distinguishes **(1) proposed research methods**, **(2) the team's assumed role-play design scenario**, and **(3) expected requirements/findings**.

---

## A. Introduction & Problem Statement

Secondary school science education relies heavily on visual artefacts: printed lab worksheets with small fonts, fine graduations on measuring cylinders, clear glassware against white tables, pastel colour-coded indicators, whiteboard notes, and dense diagrams. For students with **low vision** (residual sight that cannot be fully corrected with standard spectacles), these barriers frequently force them into passive observer roles during laboratory practicals (Supalo et al., 2016).

**Problem Statement:** Low-vision secondary school students often cannot independently read experiment instructions, verify laboratory safety labels, or follow multi-step procedures at the same pace as sighted peers. Standard zoom features frequently distort page layout and cause horizontal scrolling ("losing place"), while uncustomised screen readers can be overly verbose or speak too rapidly.

**Main Objective:** To design **VISIONLAB**, an accessible, low-friction web application prototype combining high-contrast visual presentation, adjustable typography and spacing, single-step guidance, and Web Speech API audio assistance to help secondary school students with low vision conduct safe science experiments with greater independence, confidence, and usability.

---

## B. Proposed HCI Requirement Gathering Methods

Following human-centred design principles (ISO 9241-210:2019), four complementary methods are **proposed** for gathering verified user requirements prior to full-scale development:

| Method | Purpose | Target Participants | Information to Collect | Advantages | Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Literature Review** | Establish evidence-based accessibility standards and prior assistive-tech findings. | Secondary sources: WCAG 2.2, W3C COGA, ISO 9241-210, peer-reviewed STEM studies. | Contrast thresholds, font sizing, tactile/audio lab supports, common usability barriers. | Fast, low-cost, scientifically grounded, requires no ethics clearance. | Does not capture local Malaysian school lab constraints directly. |
| **2. Semi-Structured Interviews** | Deeply understand real daily classroom struggles, safety fears, and emotional impacts **without leading with app solutions**. | 5–8 low-vision students (with guardian consent), 2–3 science teachers, 1–2 special education teachers. | Reading barriers, equipment recognition issues, lab anxiety, coping strategies, supervision needs. | Rich qualitative insight; flexible probing; surfaces unexpected needs. | Time-consuming; requires parental/school approval; risk of leading questions if poorly scripted. |
| **3. Contextual Observation** | Observe actual behaviour and environmental friction during real science practicals. | Science classes including low-vision learners and lab assistants. | Lighting glare, glassware contrast, desk clutter, teacher verbalisation habits, workflow pacing. | Reveals tacit behaviours users forget to mention in interviews. | Hawthorne effect (participants alter behaviour when observed); strict safety/privacy protocols needed. |
| **4. Questionnaire** | Quantify preferences and accessibility challenges across a broader sample. | Larger pool of secondary students (low-vision & teachers across schools). | Preferred reading format (digital vs large print vs Braille), audio use frequency, top lab hazards. | Scalable, anonymous, easy to summarise statistically. | Less nuanced; surveys must themselves be fully accessible (large print / audio / digital). |

### Role-Play Exercise & Lecturer Feedback Integration

During the PBL preparation phase, the team drafted a **semi-structured role-play interview guide** and simulated a **persona scenario ("Farid", 15 years old, Form 3, SMK Temenggong — monocular residual vision)**.  
Crucially, **Miss Sherry (course lecturer)** reviewed the draft interview sheet (`CamScanner 12-14-2026 18.52.pdf`) and provided key HCI methodology feedback:
- **Removed solution-biased framing:** The draft name (*"VisionMate"*) and opening pitch describing a mobile app were struck out so interviews explore the **problem space** rather than validating a pre-chosen solution.
- **Removed feature-preference questions:** Questions asking what app features or input modes users preferred (`c.2–c.11`) were removed from problem-discovery interviews.
- **Retained consent protocol:** Clear briefing, voluntary participation, skip/stop rights, and recording permission were commended and retained.

### Assumed Design Insights (From Role-Play Persona "Farid" — *Not Empirical Data*)
- Prefers digital materials over printed books because text can enlarge and dark backgrounds reduce glare/strain, **but** standard zooming creates horizontal scrolling and lost place.
- Struggles with pale/pastel colours (light yellow, light blue, pale green), thin labels, clear glassware on white tables, and crowded menus.
- Desires **one step at a time**, clear **audio read-aloud with pause/repeat and adjustable speed**, and **safety warnings** before starting.
- Wants to **participate hands-on independently** (with teacher nearby for safety) using residual vision by choice rather than being forced into Braille exclusively.

---

## C. Stakeholder Analysis

| Stakeholder | Core Needs | Key Design Implications in VISIONLAB |
| :--- | :--- | :--- |
| **Low-Vision Secondary Students** | Readable large text; high contrast; audio assistance; simple predictable navigation; independent hands-on learning; reduced anxiety. | Default dark navy + yellow high-contrast theme; 3 text sizes + scaling without horizontal scroll; one-step-per-screen guide; Web Speech API controls. |
| **Science Teachers** | Clear, structured experiment instructions; curriculum-safe procedures; quick progress visibility; easy classroom integration. | 5 safe secondary-school labs; objective/materials/safety structure; Teacher Information module with classroom tips and sample progress table. |
| **Special Education Teachers** | Flexible individualised accessibility settings; adaptable pacing; multimodal support (visual + audio + tactile lab tips). | Customisable theme/text/spacing/clutter/speed saved in LocalStorage; low-vision lab setup guidance (yellow/black tape, dark mats, tactile bumps). |
| **School Administrators** | Accessible, equitable STEM resources; practical low-cost deployment; zero backend maintenance; student privacy. | Free HTML/CSS/JS prototype running locally in any modern browser; no paid APIs, no login, no external data collection. |

---

## D. Functional Requirements (FR)

| ID | Requirement Title | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR01** | Accessible Welcome & Onboarding | Provide a clear landing screen introducing VISIONLAB with a prominent Start action, quick accessibility shortcut, and listen-to-intro button. | High |
| **FR02** | Dashboard & Resume Access | Display active experiment continuation, subject category shortcuts, quick accessibility controls, and overall progress summary. | High |
| **FR03** | Experiment Library & Filtering | Present at least five safe secondary-school experiments with subject category, duration, difficulty, description, search, and category filter chips. | High |
| **FR04** | Experiment Details & Safety Checklist | Display experiment objective, learning outcomes, interactive materials checklist, and prominent safety instructions **before** launching the guide. | High |
| **FR05** | Step-by-Step Experiment Guide | Present exactly **one instruction per step** with large typography, Previous/Next buttons, step-jump indicator, progress bar, safety reminder, and completion toggle. | High |
| **FR06** | Audio Assistant (TTS) | Read instructions, materials, and safety notes aloud using Web Speech API with Play, Pause/Resume, Replay, Stop, speech speed control, and visible playback state. | High |
| **FR07** | Accessibility Customisation | Allow users to adjust text size (Small/Medium/Large), contrast theme (Dark Navy HC / Pure Black HC / Light), interface scale (100/115/130%), spacing, reduced clutter, and auto-read. | High |
| **FR08** | Local Progress Persistence | Save completed steps, checked materials, active experiment, and accessibility preferences automatically using browser `LocalStorage`. | Medium |
| **FR09** | Teacher Information Section | Provide suggested classroom integration tips, low-vision accommodation guidance, and a demonstration progress review table. | Medium |
| **FR10** | Keyboard Shortcut Navigation | Support `Tab`, `Enter`/`Space`, skip-to-content link, and shortcuts (`Alt+R` Read, `Alt+A` Settings, `Alt+N/P` Next/Prev step). | Medium |

---

## E. Non-Functional Requirements (NFR)

| ID | Category | Requirement Specification | Reference / Target |
| :--- | :--- | :--- | :--- |
| **NFR01** | Accessibility | Conform to core WCAG 2.2 AA principles: high contrast (≥4.5:1 text, ≥3:1 UI), non-colour-only indicators, semantic HTML, visible focus indicators, and ≥44–52px touch targets. | W3C (2023) |
| **NFR02** | Usability | Shallow 2-level navigation with consistent labels and plain secondary-school English so tasks can be completed with minimal training. | Nielsen (1994/2020) |
| **NFR03** | Performance | Local static assets load instantaneously (<1 s offline) with zero network API latency for core navigation and settings updates. | Local browser |
| **NFR04** | Reliability | Graceful fallback when Web Speech API or `LocalStorage` is unavailable; clear status message displayed instead of silent failure. | Defensive UX |
| **NFR05** | Compatibility | Responsive layout supporting mobile portrait (≥360px), tablet, and desktop viewports across modern Chrome, Edge, Firefox, and Safari. | Cross-device |
| **NFR06** | Privacy | Zero login, zero server upload, zero third-party tracking; all prototype state remains strictly inside the user's local browser storage. | Privacy by design |
| **NFR07** | Maintainability | Modular separation across `experiments.js`, `speech.js`, `accessibility.js`, `app.js`, and CSS custom properties for themes. | Clean architecture |
| **NFR08** | Learnability | New users can locate an experiment, enable audio, and adjust display contrast without reading an external manual. | Intuitive UI |
