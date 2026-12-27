#!/usr/bin/env python3
"""Day 32 build: fills reel_src.js (placeholders __WORDS__, __ENV__, __CUTS__) -> reel.js and writes audio2.json.
Run inside the reel dir (needs vo.wav, vo_words.json, vo_lines.json, reel_src.js).
The mouth envelope (ENV) is the voice loudness at 30 fps, so the host's mouth follows the actual take.
SFX are placed only inside the gaps between spoken words (quiet clicks, short whooshes at the slat-sweep cuts)."""
import json, subprocess, numpy as np

SR = 48000
CUTS = [3.45, 6.88, 13.11, 25.68, 29.80, 35.15]
END = 40.0

W = json.load(open('vo_words.json'))
L = json.load(open('vo_lines.json'))


def read(path, sr=SR):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype='<f4').astype(np.float64)


x = read('vo.wav', 16000)
n = int((END + 1) * 30)
env = []
for i in range(n):
    c = i / 30
    a, b = int((c - .02) * 16000), int((c + .02) * 16000)
    seg = x[max(0, a):max(0, b)]
    rms = float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0
    d = 20 * np.log10(rms + 1e-6)
    env.append(min(1.0, max(0.0, (d + 42) / 22)))
env = np.convolve(np.pad(env, 1, mode='edge'), [.25, .5, .25], mode='valid')
env = [round(float(v), 2) for v in env]

src = open('reel_src.js').read()
cuts = CUTS + [END]
src = src.replace('__WORDS__', json.dumps(W, ensure_ascii=False)).replace('__ENV__', json.dumps(env)).replace('__CUTS__', json.dumps(cuts))
open('reel.js', 'w').write(src)
json.dump(cuts, open('cuts.json', 'w'))

words = [(w[1], w[2]) for w in W]


def gap_before(t):
    for i, (s, e) in enumerate(words):
        if s >= t - .02:
            gs = words[i - 1][1] if i else 0.0
            return gs, s
    return None


def gap_around(t):
    for i in range(len(words) - 1):
        if words[i][1] <= t <= words[i + 1][0]:
            return words[i][1], words[i + 1][0]
    return None


LIB = '/home/claude/reel/sfxlib/wav/'


def info(wav, mx):
    y = read(LIB + wav, SR)[:int(mx * SR)]
    env_ = np.convolve(np.abs(y), np.ones(int(.01 * SR)) / int(.01 * SR), mode='same')
    return len(y) / SR, float(np.argmax(env_)) / SR


ev = []
# whooshes at the slat-sweep cuts, wholly inside the row gap that holds the cut (a different pair from Day 21)
WH = ['SFX_20_Cinematic_Whooshes_pack_04.wav', 'SFX_20_Cinematic_Whooshes_pack_14.wav']
for i, c in enumerate(CUTS):
    gs, ge = gap_around(c)
    mx = round(min(.42, ge - gs - .06), 2)
    ln, pk = info(WH[i % 2], mx)
    start = min(max(c - pk, gs + .03), ge - .02 - ln)
    ev.append({'t': round(start + pk - .033, 3), 'wav': WH[i % 2], 'db': -22, 'max': mx, 'fade': .1, 'align': 'peak', 'kind': 'whoosh', 'gap': [gs, ge]})

# quiet clicks just before a visual pop, only where the gap before the word is wide enough and no cut is in it
CL = ['SFX_50_Mobile_UI_Clicks_pack_16.wav', 'SFX_50_Mobile_UI_Clicks_pack_30.wav', 'SFX_50_Mobile_UI_Clicks_pack_12.wav', 'SFX_50_Mobile_UI_Clicks_pack_34.wav']
pops = [2.56, 8.49, 10.33, 16.56, 19.43, 22.45, 26.52, 28.23, 30.84, 32.40, 36.28]
k = 0
for tv in pops:
    g = gap_before(tv)
    if not g or g[1] - g[0] < .09:
        print('skip click', tv, g)
        continue
    gs, ge = g
    if any(gs - .05 <= c <= ge + .05 for c in CUTS):
        print('skip click (cut in gap)', tv)
        continue
    ln, pk = info(CL[k % 4], .06)
    start = max(gs + .02, ge - .02 - ln)
    ev.append({'t': round(start + pk - .033, 3), 'wav': CL[k % 4], 'db': -23, 'max': .06, 'fade': .03, 'align': 'peak', 'kind': 'click', 'gap': [gs, ge]})
    k += 1
ev.sort(key=lambda e: e['t'])

bad = []
for e in ev:
    ln, pk = info(e['wav'], e['max'])
    s0 = e['t'] + .033 - pk
    s1 = s0 + ln
    for (ws, we) in words:
        if s0 < we - .005 and s1 > ws + .005:
            bad.append((e['wav'], round(s0, 3), round(s1, 3), (ws, we)))
print('sfx events', len(ev), 'clicks', k, 'overlaps with speech:', bad)
out = {'total': END, 'music': None, 'sfx': [{kk: v for kk, v in e.items() if kk not in ('kind', 'gap')} for e in ev], 'silence': [], 'sfx_duck_db': -4, 'vo_gain': 1.0}
json.dump(out, open('audio2.json', 'w'), indent=1)
print('cuts', cuts)
