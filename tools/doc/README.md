DOC (documentary) template, built for Day 19 (Dec 14, 2026): "how Google finds your site".
- reel_src_day19_doc.js: time-driven reel.js for engine/render.py (plates on a dark desk, handheld rig, camera pans between plates, source lower-thirds, grain, one authored moment: the stamp).
- vo_day19.txt: voice rows for engine/tts2.py (af_heart). audio2_day19.json: SFX plan for engine/audio2.py (SFX only in gaps between voice rows).
- Render: python3 engine/render.py video d19 36.3 9 18 27, then python3 engine/audio2.py d19.
- Lessons: lower-thirds sit over the plate's bottom margin (y 1158 to 1244), so keep plate content above plate y 880; centre end-card lines by measuring text width, not text-align (typed text would jitter).
