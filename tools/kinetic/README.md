# KINETIC (Hinglish) template, from Day 20 (Dec 15, 2026)

Poster-style kinetic type: flat colour fields (lime, cream, orange, ink), Anton display type, hard cuts on the spoken word,
plate-offset text shadow, static seeded print grain, inverse-video hook so frame 0 already shows the claim.

Files
- reel_src_day20_kinetic_hinglish.js : reel.js for the engine (helpers field, words, small, hookLine, bar). Word times come from vo_words.json.
- build_audio_day20.py : writes audio2.json and checks that no SFX overlaps a spoken word (clicks only in word gaps, bass hits at the numbers).
- day20_vo_lines.json : the voice rows (Urdu script with Latin words) and their times in the assembled voice.

Build (engine restored from claude/reel-engine/nexova-reel-kit.b64)
  python3 engine/render.py video dN <total_s> <scene cut times>
  python3 engine/audio2.py dN
Voice: ElevenLabs "Hina" (see tools/hinglish/README.md), word times from tts_eleven_ts.py.
Checks that mattered: hand-check every scene start has a word on screen (no empty field after a cut), keep small text clear of the big numerals.
