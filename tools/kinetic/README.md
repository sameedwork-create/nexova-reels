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

## Day 31 (Dec 26, 2026): Google KPI 2, conversions, conversion rate, cost per conversion (English KINETIC, third use of this style)
- reel_src_day31_kinetic_english_google_conversions.js: new palette (riso teal #0b7a75, riso pink #ff6b9a, cream, ink), same helpers plus a global DY offset that moves light scenes down into the middle of the safe zone, a push-in (scale 1.035) on every field so nothing freezes, and a shape-drawn division sign. One authored moment: a circular pink flood from the numeral when "5%" lands (clip-path circle with EASE.expo). Frame 0 is the claim (inverse-video hook). Keep big numerals inside x 120 to 888 (5% at 460 px, not 560).
- build_audio_day31.py: SFX map with the overlap check against the voice envelope. day31_vo.txt (tts2.py rows, af_heart) and day31_vo_words.json (Parakeet word times).
- Render: python3 engine/render.py video d31 38.4 1.90 4.04 5.88 11.24 15.50 19.46 23.80 26.62 28.20 33.30, then python3 engine/audio2.py d31. Final mix -14 LUFS, true peak -1.1 dBFS after the AAC encode.
- Checks that mattered: the end-card descriptor line must stay on one line (two lines collided with the contact line); ASR of the final mix read every word.

## Day 37 (Jan 1, 2027): cost per real customer (English KINETIC, fourth use of this style)
- reel_src_day37_kinetic_english_cost_per_customer.js: new palette (lilac #bba7ff, signal green #17b26a, cream, ink), same helpers plus strike() (a bar that draws left to right across a word) and per-scene DY offsets. Authored moment: a lilac circular flood from the numeral when "2,000" lands. No sourced number: the example (Rs 10,000 / 5 customers = Rs 2,000) is labelled "Our example. Not a client result."
- build_audio_day37.py: SFX map (cut ticks in silent gaps, strike ticks, two bass hits) with the overlap check against the voice envelope. day37_vo.txt (tts2.py rows, af_heart) and day37_vo_words.json (Parakeet word times).
- Render: python3 engine/render.py video d37 19.9 1.98 3.90 7.16 11.38 14.44 16.10 17.94, then python3 engine/audio2.py d37. Final mix -14.0 LUFS, true peak -1.1 dBFS after the AAC encode, no freeze of 1.0 s or more.

### Day 37 v2 (Jan 1, 2027, the version that was approved): clarity cut
- Sameed asked for it to be clearer. Changes: one idea (cost per customer), hook = plain question with a promise ("What did each customer cost you? Work it out in 3 steps."), three numbered step cards with a 3-segment progress bar, the name of the number, then the example as a stacked labelled sum (Rs 10,000 / 5 = Rs 2,000) and a plain restatement. The circular flood was dropped for a simple wipe-in answer block.
- reel_src_day37_v2_kinetic_english_cost_per_customer_3_steps.js, build_audio_day37_v2.py, day37_v2_vo.txt, day37_v2_vo_words.json.
- Render: python3 engine/render.py video d37b 27.4 3.70 6.02 8.56 11.38 13.42 17.55 21.00 23.95 25.45, then python3 engine/audio2.py d37b. Final mix -14.0 LUFS, true peak -1.2 dBFS, no freeze of 1.0 s or more.
- Lesson: give each scene its first word (or a progress bar plus the word within 0.02 s) at the cut; keep content inside y 250 to 1500.
