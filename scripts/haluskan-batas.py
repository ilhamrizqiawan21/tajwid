#!/usr/bin/env python3
"""Haluskan batas kata di src/timing.json agar potongan tidak berhenti di tengah bunyi.

Timestamp dari Quran.com hanya perkiraan dan pada beberapa ayat lebih pendek daripada
rekaman EveryAyah. Skrip ini mendeteksi rentang suara sebenarnya, menskalakan bila perlu,
memperbaiki segmen sempit, lalu mencari titik paling sepi di sekitar tiap batas kata.
Butuh python3, numpy, dan ffmpeg. Pakai: python3 scripts/haluskan-batas.py
"""
import json, subprocess, pathlib
import numpy as np

root = pathlib.Path(__file__).resolve().parent.parent
timing = json.loads((root / 'src/timing.json').read_text())
verses = json.loads((root / 'src/verses.json').read_text())
SR, FR = 16000, 5
HOP = SR * FR // 1000

def energy(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    n = len(x) // HOP
    e = np.sqrt((x[:n * HOP].reshape(n, HOP) ** 2).mean(axis=1))
    return np.convolve(e, np.ones(3) / 3, mode='same'), int(len(x) / SR * 1000)

out, moved = {}, []
for ref, segs in timing.items():
    e, dur_ms = energy(root / 'public/audio' / verses[ref]['file'])
    peak = float(e.max()) or 1e-6
    n = len(e)
    active = np.where(e / peak > 0.035)[0]
    first_ms = max(0, int(active[0]) * FR - 25) if len(active) else 0
    last_ms = min(dur_ms, (int(active[-1]) + 1) * FR + 80) if len(active) else dur_ms

    s = [list(x) for x in segs]
    b0, b1 = s[0][2], s[-1][3]
    scale = (last_ms - first_ms) / max(1, b1 - b0)
    def avg_at(ms):
        idx = min(n - 1, max(0, int(ms // FR)))
        return float(e[max(0, idx - 5):min(n, idx + 6)].mean()) / peak

    if len(s) > 1 and scale > 1.18:
        raw_sum = sum(avg_at((s[j][3] + s[j + 1][2]) / 2) for j in range(len(s) - 1))
        scl_sum = sum(avg_at(first_ms + ((s[j][3] + s[j + 1][2]) / 2 - b0) * scale) for j in range(len(s) - 1))
        if scl_sum < raw_sum * 0.85:
            for seg in s:
                seg[2] = int(round(first_ms + (seg[2] - b0) * scale))
                seg[3] = int(round(first_ms + (seg[3] - b0) * scale))

    for j in range(len(s)):
        d = s[j][3] - s[j][2]
        if d < 150 and len(s) > 1:
            need = 160 - d
            prev_d = s[j - 1][3] - s[j - 1][2] if j > 0 else 0
            next_d = s[j + 1][3] - s[j + 1][2] if j < len(s) - 1 else 0
            if prev_d >= next_d and j > 0 and prev_d > 250:
                s[j][2] -= need; s[j - 1][3] -= need
            elif j < len(s) - 1 and next_d > 250:
                s[j][3] += need; s[j + 1][2] += need

    s[0][2] = min(s[0][2], first_ms)
    s[-1][3] = min(dur_ms, max(s[-1][3], last_ms))
    min_durs = [min(x[3] - x[2], max(140, int(round((x[3] - x[2]) * 0.65)))) for x in s]

    for j in range(len(s) - 1):
        anchor = int(round((s[j][3] + s[j + 1][2]) / 2))
        e_anchor = float(e[min(n - 1, max(0, anchor // FR))]) / peak
        win = 280 if e_anchor > 0.25 else 180
        lo = max(anchor - win, s[j][2] + min_durs[j])
        hi = min(anchor + win, s[j + 1][3] - min_durs[j + 1])
        best = anchor
        if lo < hi:
            best_score = float('inf')
            for k in range(max(0, lo // FR), min(n - 1, hi // FR) + 1):
                ms = k * FR + 2
                if lo <= ms <= hi:
                    score = float(e[k]) / peak + 0.08 * abs(ms - anchor) / win
                    if score < best_score:
                        best_score, best = score, ms
        moved.append(abs(best - anchor))
        s[j][3] = s[j + 1][2] = int(best)
    out[ref] = s

(root / 'src/timing-halus.json').write_text(json.dumps(out, separators=(',', ':')))
m = np.array(moved)
print(f'{len(out)} ayat, {len(m)} batas; geser rata-rata {m.mean():.0f} ms, terjauh {m.max():.0f} ms')
