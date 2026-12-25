# PAPER style, Day 22 (Dec 17, 2026): "On Google Ads, a bigger bid isn't a guarantee."

Built from the kit template styles/style-paper.js (look, helpers, motion unchanged). Pages 2 and 3 carry words and boxes instead of bars because the fact has no data series.
- reel_src_day22_paper.js: copy to reel/dN/reel.js. SPEC holds every word and time (times come from vo_words.json). Pages: front page (headline slams, typed search bar, three ad slips), THE BID (quote slip with hand-drawn underlines and ring, stamp), six-factor grid, three-row checklist with drawn ticks, black end card. Needs logo.png in the reel dir.
- vo_day22.txt: tts2.py rows (af_heart). audio2_day22.json: whooshes on page tosses, one bass impact on the stamp, one click; every event sits in a gap between spoken rows.
- Notes: svgLayer for ticks must be created AFTER the boxes it overlays (DOM order). Measure inline spans with getBoundingClientRect at build time (before renderAt) to place underlines and rings. A whole-page slow zoom plus a lin write() for each typed line keeps freezedetect (n=-55dB, d=1.0) under 1.2 s.

## Day 30 (Fri 25 Dec 2026): Hinglish PAPER, "Aaj chhutti hai. Leads ki nahi."
- reel_src_day30_paper.js: same newspaper front page as Day 22, three pages (front, "The fix" with the away-message slip, black end card). Total 17.4 s. Cuts at 5.8 and 11.6 for render.py.
- vo_day30.txt: six rows, Urdu script plus Latin English words. Voice: ElevenLabs "Hina" (eleven_v4), one call, two takes, take 2 used. Never retry (credits).
- audio2_day30.json and build_audio_day30.py: 7 SFX placed only in real silent gaps of the voice (script checks overlap, 0 overlaps).
- Source for the fact: WhatsApp Help Center "How to use away messages" (re-read 25 Dec 2026).
