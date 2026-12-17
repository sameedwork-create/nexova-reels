# STICKER style (Day 22, Dec 17 2026): "On Google Ads, a bigger bid isn't a guarantee."

First reel built through the reel-art-direction gate. Grammar borrowed from a saved reference (reference-joanna-stoffregen.md); nothing copied.

LOOK: paper ground #eee8da, one blue halftone corner that changes page to page, ink #14141c, accent blue #2f5bff. Phosphor "fill" icons only, as paper stickers (8 white drop-shadows 4 to 5 px, hard offset shadow, 3 to 9 degree tilt). Anton (display), Inter Tight (labels), Instrument Serif italic (ONE accent word per page). Black zigzag tape labels. End card on near-black #070b1f.
SOUND MAP: whoosh = page toss, pop = tape label landing (in a gap between spoken rows), tick = checklist tick, one bass impact = the stamp; icons land on their word with no sound (deliberate silence); typed text and strokes silent.

Build:
1. `npm i @iconify-json/ph @iconify/utils @fontsource/anton @fontsource/inter-tight @fontsource/instrument-serif` in a scratch folder; `node icons.mjs` writes icons.js (names are in the `want` list: add any Phosphor name, "-fill" or "-duotone").
2. Copy woff2 files (anton 400, inter-tight 600/700/800, instrument-serif 400 italic) to /home/claude/fonts and add @font-face lines to /home/claude/fonts/fonts.css (file:// URLs).
3. `cat icons.js reel_src_day22_sticker.js > reel/dN/reel.js`; edit the SPEC-like times from vo_words.json (icons land 40 to 190 ms before the word that names them; tape labels and page tosses go in the gaps between rows in vo_lines.json). Needs logo.png in the reel dir.
4. Stills first: `python3 engine/render.py still dN 0 3 6 ...` and overlay the safe zone (x 120 to 888, y 288 to 1248). Then `python3 engine/render.py video dN 33 <cuts>`, `python3 engine/audio2.py dN` (audio2_day22.json is the sound-map example), final `ffmpeg -c:v copy -c:a aac`.
Notes: frame 0 shows the whole hook composition (a 1.07 scale settle over 0.38 s), so it works as the cover. Marker highlight = svg rect in the page layer with multiply-free rgba tint. The page layer for strokes must be created AFTER the element it overlays.
