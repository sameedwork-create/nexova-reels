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

## Day 33 (Dec 28, 2026): English DOC, "how the Meta ad auction picks which ad shows"
- reel_src_day33_doc_meta_auction.js: reel.js with six ledger-paper plates on a navy cutting-mat blotter (hook, auction, total value, ad quality, "who wins?" bars with the paddle moment, the check), amber source lower-thirds, end card. Differs from Day 19 (desk, paper, palette, paddle instead of stamp). vo_day33.txt: voice rows (af_heart, tts2.py). audio2_day33.json plus build_audio_day33.py: SFX plan with an automatic check that no SFX overlaps the voice envelope.
- Render: python3 engine/render.py video d33 36.9 9 18 27, then python3 engine/audio2.py d33. The final mix measured -14.1 LUFS, true peak -1.8 dBFS after the encode (alimiter 0.79 before AAC).
- Lessons: lib2.js write() clips the last glyph of Caveat notes at 100%; the template redefines write() with a small negative right inset. Measure text width before placing pen ellipses (Special Elite is about 0.53 em per character). Show the whole hook claim on frame 0, do not type its last word.
