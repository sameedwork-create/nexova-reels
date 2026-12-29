HAND (whiteboard marker) template, Day 22 "Same 3 questions every day".
Files: reel_src_day22_hand.js (copy to dN/reel.js; it reuses lines 1-30 of the kit's styles/style-hand.js, then 5 panels, camera pans, black-paper end card),
vo_day22.txt (engine/tts2.py row syntax), audio2_day22.json (whooshes only inside row gaps).
Render: python3 engine/render.py video dN 32.0 8.4 16.2 26.0 ; python3 engine/audio2.py dN
Lessons: ink() clips text to its w, so give long Caveat labels a wide w (Caveat bold about 0.45 em, Permanent Marker about 0.6 em per character).
Colour code: blue = you typing, green = fix / chatbot, red = the pain. Bubbles = bub(), identical replies = squig() with one seed.
Keep a spoken step and the on-screen step identical to the source page (quick reply lands in the message box, then tap Send).

## Day 34 (Hinglish HAND, "Ad ka click kahan jaye?")
- vo_day34.txt: the 9 voice rows (Urdu script with Latin English words), made with ElevenLabs "Hina" (eleven_v4) and assembled by tools/hinglish/tts_eleven_ts.py.
- reel_src_day34_hand_hinglish_body.js: the 6-panel board (6480 px world) with placeholders __WORDS__ __TOTAL__ __PANS__ __CARD__.
- build_day34.py TAKE_DIR: fills the placeholders from the word times, adds the first 30 lines of reel_src_day22_hand.js (world widened to 6480), writes reel.js and audio2.json (whooshes only in row gaps, bass impact at the end-card rise).
- audio2_day34.json: the SFX list that run produced (example).
