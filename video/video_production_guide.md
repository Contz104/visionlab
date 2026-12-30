# VISIONLAB — Video Production Guide

## Technical Specifications
- **Duration:** Exactly **60 seconds** (00:58–01:00 acceptable; do not exceed 01:00 if lecturer checks strictly).
- **Resolution & Aspect Ratio:** `1920 × 1080` (1080p Full HD), **16:9 landscape**.
- **Frame Rate:** `30 fps`, MP4 (H.264 video + AAC audio).
- **Captions:** Burned-in or closed English captions (high-contrast white text on semi-opaque dark box, bottom safe margin).
- **Music (Optional):** Soft royalty-free ambient track (e.g., YouTube Audio Library) mixed at **-24 dB** below voiceover. Avoid copyrighted music.

## Recommended Free Tools
- **Screen Recording:** OBS Studio (Windows/Mac) or Xbox Game Bar (`Win+G`).
- **Editing & Captions:** CapCut Desktop, DaVinci Resolve (free), or Clipchamp (built into Windows).
- **Visual Assets:** Open `VISIONLAB/wireframes/wireframes.html` (zoom browser to ~125%) OR import each crisp SVG/PNG from `VISIONLAB/wireframes/individual/` directly onto a clean light slide canvas (Canva / PowerPoint).

## Step-by-Step Production Workflow
1. **Prepare clean display:** Hide desktop clutter, taskbar notifications, and browser bookmarks bar.
2. **Record visual walkthrough:** Follow `video_shot_list.md` smoothly, holding each wireframe for the exact target duration. Use deliberate, slow mouse movements (no jitter).
3. **Record voiceover:** Read `video_script.md` in a quiet room using a phone/headset mic ~15 cm from mouth. Record in one calm take or sentence-by-sentence.
4. **Assemble & sync:** Place wireframes/recordings on timeline, match durations to storyboard (00:00–01:00), add simple slide/fade transitions only.
5. **Add captions:** Paste each line from `video_script.md` as high-contrast large captions (minimum 36 px font on 1080p).
6. **Optional quick preview clip:** You may briefly show a 1–2 s corner thumbnail of the interactive website during Scene 8, keeping 95%+ focused on the **low-fidelity prototype** as required by the Task Brief.
7. **Export & check:** Export MP4 (`1080p`, `30 fps`), play once with sound ON and once muted (verifying captions work standalone).

## Manual YouTube Upload Steps (Required by Task Owner)
> **Important:** Antigravity cannot upload videos to YouTube automatically. The project team must perform the upload manually.

1. Sign in to YouTube Studio (`https://studio.youtube.com`).
2. Click **Create → Upload videos** and select the exported 60-second MP4.
3. Title: `VISIONLAB — Low-Fidelity Prototype Demonstration (HCI Group Project)`
4. Visibility: **Unlisted** (recommended so lecturers with the link can view without public listing) or **Public**.
5. Copy the generated YouTube URL (`https://youtu.be/...`).
6. Replace `[INSERT YOUTUBE URL AFTER UPLOAD]` on **Page 6** of `VISIONLAB_HCI_Final_Report.pdf` (by updating `exports/report_source.html` and re-exporting via Chrome) and in `README.md`.
