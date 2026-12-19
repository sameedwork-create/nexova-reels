# VECTOR diagram template (Day 24, Dec 19 2026): Google Ads KPI 1, impressions / clicks / CTR / average CPC (English)

Second VECTOR sub-variant, no character: a DIAGRAM built from flat colour scenes.
LOOK: one flat colour per scene (lilac hook, black table, sky impressions, lime clicks, pink CTR, butter avg. CPC, black check, #070b1f end card), ink #16131f 8 px outlines and hard shadows, colour wipe behind an ink band between scenes, slow 1.04 push per scene. Display font Bricolage Grotesque 800, numbers and sources in Space Mono 700. One icon family, drawn in code (eye, cursor, coin, bookmark). A 10 x 10 dot grid (100 people, 5 clicked) opens the reel and returns for the CTR. Each metric has its own colour and the same colour in the report table (IMPR sky, CLICKS lime, CTR pink, AVG. CPC butter).
SOUND: clicks and whooshes only inside gaps between voice rows (checked with silencedetect), one bass impact before the CPC scene and one before the end card. No music.

Files
- reel_src_day24_vector_diagram.js: reel.js with placeholders __ANCH__ (old word index to time) and __CUTS__ (scene cut times). Helpers: T, box, ico, pill, mono, source, report (the 4-column table), adCard, dotGrid, ring, scene (wipe + band + push).
- build_day24.py: reads vo_words.json and vo_lines.json, fills the placeholders, writes reel.js. The map M links the indexes used in the source to the current word list: re-check it by eye after every new voice take (Parakeet may merge "A hundred" into "100").
- vo_day24.txt: voice rows for engine/tts2.py (af_heart). audio2_day24.json: SFX plan for engine/audio2.py.

Setup
1. `npm i @fontsource/bricolage-grotesque @fontsource/space-mono` in a scratch folder, copy latin 800/700 (Bricolage) and 400/700 (Space Mono) woff2 into /home/claude/fonts and add @font-face lines to /home/claude/fonts/fonts.css (file:// URLs).
2. Copy reel_src to /home/claude/reel/dN/reel_src.js, run tts2.py, run build_day24.py (edit its paths and M), render stills, then `python3 engine/render.py video dN <total> <cuts>`, then `python3 engine/audio2.py dN`.
3. Final: `ffmpeg -i final.mp4 -af alimiter=limit=0.79:level=disabled -c:v libx264 ... dayNN.mp4` (see the playbook), true peak stays under -1 dBFS.
Lessons: whole safe-zone layouts need the last line (source) at y 1176 to 1241; two-line sources at 26 px fit 46 characters; a long scene with one box needs a second diagram step (the CPC scene got a fraction diagram) or it looks empty for 5 s.
