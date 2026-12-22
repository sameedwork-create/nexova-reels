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

## Day 27 (Dec 22, 2026): Meta KPI 2, CPM, CTR, CPC (Hinglish KINETIC, second use of this style)
- reel_src_day27_kinetic_hinglish_cpm_ctr_cpc.js: new palette (blue #2a4cff, yellow #ffd93a, ink, bone), same helpers (field, words, small, hookLine, bar). One authored moment: a split screen (blue top, yellow panel rising from the bottom via _clip) comparing 100 clicks and 50 clicks at the same $5 CPM. The first word of every scene is timed at the cut, so no empty field after a cut. Words may appear up to about 0.5 s before they are spoken to avoid static holds over 1 s (freezedetect n=-55dB d=1.0).
- build_audio_day27.py: SFX map (clicks and bass hits only inside silent gaps, checked against the voice's own silence, not only word times). day27_vo_lines.json / day27_vo_words.json: rows and word times from ElevenLabs "Hina" take 1 (tts_eleven_ts.py, pauses 0.40,0.30,0.30,0.38,0.32,0.38,0.35).
- Voice check that worked: ElevenLabs Scribe (creative_attach_reference_file with the take URL, then creative_transcribe_audio on the same flow) transcribed the take word for word. Whisper small misses some Urdu words; Scribe is the better check.
- Render: python3 engine/render.py video d27 39.4 8.4 17.46 24.08 30.3 33.72, then python3 engine/audio2.py d27.
