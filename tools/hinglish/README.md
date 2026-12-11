# Hinglish voice and VECTOR template (built Dec 11, 2026, Day 16)

Reel engine is restored from the project kit (claude/reel-engine/nexova-reel-kit.b64). These files add the Hinglish (Urdu/English mix) voice on top of it.

## Files
- tts_mix.py: copy to /home/claude/reel/engine/. Usage: python3 engine/tts_mix.py dN hm_omega. Reads dN/vo.txt, writes vo.wav, vo_lines.json, vo_words.json (row times exact, word times inside a row estimated).
- vo_day16_example.txt: row syntax `text ||pause_s ||speed`. Urdu words in Urdu script (the voice speaks them), English words in Latin letters. On-screen text is Roman Urdu or English and is written separately in the reel script.
- reel_src_day16_vector.js + build_day16.py: the Day 16 VECTOR 2D reel (Montserrat 900, 8px ink outlines, hard shadows, colour wipes). reel_src has __WORDS__ and __CUTS__ placeholders that build_day16.py fills from vo_words.json and vo_lines.json, and it also writes audio2.json (click SFX on words, whoosh on cuts). Reuse the helpers; rewrite the scenes.
- ur_asr.py: Whisper-small check (language ur) of a finished mix, row by row. Pad the clip with 3 s of silence first and never slice with a negative index.

## Setup (Kokoro is already in the kit; voices-v1.0.bin includes the Hindi voices)
1. Voice: Kokoro has no Urdu voice. Urdu-script words are phonemised with espeak 'ur' (kokoro tokenizer.phonemize(word,'ur')) and spoken by the Hindi voice hm_omega (also tried: hf_alpha, hf_beta, hm_psi). English words use en-us phonemes. Fixes already in tts_mix.py: ص sound s, retroflex d for loan words (ایڈ, لیڈز, آڈیئنس), "Meta" spoken with t.
2. Whisper check (optional, 640 MB): curl -L -o whisper-small.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2, extract to /home/claude/tts/sherpa-onnx-whisper-small. Whisper reads Urdu-script words only roughly; use it to confirm every row is intelligible, not for exact spelling.
3. Honest limit: nobody here can hear the audio. The voice is a Hindi TTS voice speaking Urdu and English words. If Sameed records his own voice, rebuild with the same visuals.

## ElevenLabs voice (Day 16, chosen by Sameed)
Voice: "Hina" (female Urdu, Pakistani accent, voice_id qdco8xGXiMJZ4OMhnmh8), model eleven_v4, ONE generation for all rows with a `[pause]` tag between rows, text in Urdu script with Latin words (floor, Campaign, Leads...) kept as written.
1. Generate via the ElevenLabs connector (creative_generate_speech, generations_count 2, never retry), download the take mp3.
2. `ffmpeg -i take.mp3 -af silencedetect=noise=-38dB:d=0.22 -f null -` gives row bounds; write them to rows.json ([[a,b],...], see rows_day16_example.json).
3. `python3 engine/tts_eleven.py DIR take.mp3 rows.json` (DIR/vo_el.txt = rows with `||pause`, see vo_day16_elevenlabs_example.txt) writes vo.wav, vo_lines.json, vo_words.json (keys = the word itself; Urdu-script keys for the reel lookups).
4. build.py, engine/render.py, engine/audio2.py as before. Day 16 final: 37.4 s, -14.0 LUFS, TP -1.2.
