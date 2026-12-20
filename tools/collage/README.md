# COLLAGE template (Day 25, Hinglish, "Likes bohat hain, orders kahan hain?")

Type-only paper-scrap "ransom note" look, stop-motion at 12 fps, smash cuts with a board colour change.

Files
- reel_src_day25_collage_hinglish.js: the generated reel.js (SPEC block on top, then the style-collage.js engine, with one tweak: no tape on the small SKIT tag scraps).
- build_day25.py: writes the SPEC block into style-collage.js (from the reel kit, styles/) and saves d25/reel.js. Edit the screens list for a new day.
- audio2_day25.json: SFX map for engine/audio2.py (clicks on card pops, three bass hits on the stakes, none on a spoken word).
- script_day25.txt: the 8 spoken rows in Roman Urdu. vo_lines_day25.json / vo_words_day25.json: the Urdu-script rows sent to ElevenLabs "Hina" and the word times (take 2).

SPEC line format: {t, w:[[text, fontKey, scrapColour, inkColour]], max}. Word i of a line lands at t + i*0.2. A line with t:-1 makes frame 0 the cover. Safe zone x 120 to 888, y 288 to 1248. Use max:100 on end-card lines so the last line clears the logo.

Voice: one creative_generate_speech call (voice qdco8xGXiMJZ4OMhnmh8, eleven_v4), rows joined with [pause], then tools/hinglish/tts_eleven_ts.py.
Render: python3 engine/render.py video d25 31.6 8 16 24, then python3 engine/audio2.py d25.
