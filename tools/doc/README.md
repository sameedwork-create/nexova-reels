DOC (documentary) template, built for Day 19 (Dec 14, 2026): "how Google finds your site".
- reel_src_day19_doc.js: time-driven reel.js for engine/render.py (plates on a dark desk, handheld rig, camera pans between plates, source lower-thirds, grain, one authored moment: the stamp).
- vo_day19.txt: voice rows for engine/tts2.py (af_heart). audio2_day19.json: SFX plan for engine/audio2.py (SFX only in gaps between voice rows).
- Render: python3 engine/render.py video d19 36.3 9 18 27, then python3 engine/audio2.py d19.
- Lessons: lower-thirds sit over the plate's bottom margin (y 1158 to 1244), so keep plate content above plate y 880; centre end-card lines by measuring text width, not text-align (typed text would jitter).

## Day 23 (Dec 18, 2026): Hinglish DOC, "Meta Pixel kya hai"
- reel_src_day23_doc_hinglish.js: full reel.js (shared preamble plus plates A to D and end card). Four plates, one handheld camera, 12 fps grain, amber lower-third source labels, one stamp slam with a bass hit. Plate content stays above plate y 820 so the lower-third never covers it.
- vo_day23_hinglish.txt: voice rows (Urdu script with Latin words), ElevenLabs Hina, one call with [pause] between rows, assembled with tools/hinglish/tts_eleven_ts.py.
- audio2_day23.json: whooshes only in voice gaps, no music.
- Check notes: Whisper small can loop on one row of the final mix depending on the lead-in (row 0 looped with 0 to 300 ms, read fine with 500 ms); the pre-mix voice read fine, so it is a decoder quirk. Encode with alimiter limit 0.79 before AAC to keep true peak under -1 dBFS (plain AAC gave -0.7).
