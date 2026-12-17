import os
import math
import wave
import struct
import subprocess

ROOT = r"d:\semester-video"
IMG_DIR = os.path.join(ROOT, "assets", "images")
AUD_DIR = os.path.join(ROOT, "assets", "audio")
VID_DIR = os.path.join(ROOT, "assets", "video")

os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(AUD_DIR, exist_ok=True)
os.makedirs(VID_DIR, exist_ok=True)

svgs = {
    "img_icon_fb.svg": "<svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'><circle cx='50' cy='50' r='44' fill='#38bdf8' opacity='0.2'/><path d='M58 26h-8c-8 0-12 5-12 13v7h-8v12h8v24h12V58h10l2-12H50v-6c0-3 1-4 4-4h6V26z' fill='#7dd3fc'/></svg>",
    "img_icon_tt.svg": "<svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'><circle cx='50' cy='50' r='44' fill='#c4b5fd' opacity='0.2'/><path d='M56 22v36a14 14 0 1 1-10-13v11a4 4 0 1 0 3 4V22h7c2 8 8 13 16 14v9c-7 0-12-3-16-7z' fill='#c4b5fd'/></svg>",
    "img_icon_yt.svg": "<svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'><circle cx='50' cy='50' r='44' fill='#fb7185' opacity='0.2'/><rect x='18' y='28' width='64' height='44' rx='12' fill='#fda4af'/><polygon points='44,40 64,50 44,60' fill='#0f172a'/></svg>",
    "img_icon_ig.svg": "<svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'><circle cx='50' cy='50' r='44' fill='#fbbf24' opacity='0.2'/><rect x='24' y='24' width='52' height='52' rx='15' fill='none' stroke='#fde68a' stroke-width='6'/><circle cx='50' cy='50' r='13' fill='none' stroke='#fde68a' stroke-width='6'/><circle cx='66' cy='34' r='4' fill='#fde68a'/></svg>",
    "img_clock_waste.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><circle cx='60' cy='60' r='46' fill='none' stroke='#fda4af' stroke-width='7'/><path d='M60 32v30l20 12' fill='none' stroke='#fde68a' stroke-width='7' stroke-linecap='round'/></svg>",
    "img_fakenews.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='24' width='80' height='72' rx='12' fill='none' stroke='#fda4af' stroke-width='6'/><path d='M60 40v26' stroke='#fbbf24' stroke-width='7' stroke-linecap='round'/><circle cx='60' cy='78' r='4.5' fill='#fbbf24'/></svg>",
    "img_stress.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><circle cx='60' cy='60' r='44' fill='none' stroke='#c4b5fd' stroke-width='6'/><circle cx='45' cy='50' r='5' fill='#c4b5fd'/><circle cx='75' cy='50' r='5' fill='#c4b5fd'/><path d='M42 78q18-14 36 0' fill='none' stroke='#fda4af' stroke-width='6' stroke-linecap='round'/></svg>",
    "img_cyberbully.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><path d='M22 30h76v46H52l-18 16V76H22z' fill='none' stroke='#fda4af' stroke-width='6' stroke-linejoin='round'/><path d='M48 44l24 20M72 44L48 64' stroke='#fb7185' stroke-width='6' stroke-linecap='round'/></svg>",
    "img_factcheck.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><circle cx='52' cy='52' r='30' fill='none' stroke='#0ea5e9' stroke-width='7'/><path d='M74 74l24 24' stroke='#6366f1' stroke-width='8' stroke-linecap='round'/><path d='M38 52l10 10 18-20' fill='none' stroke='#10b981' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/></svg>",
    "img_timer.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><circle cx='60' cy='64' r='36' fill='none' stroke='#f59e0b' stroke-width='7'/><path d='M46 18h28M60 64V44l14 10' fill='none' stroke='#0ea5e9' stroke-width='7' stroke-linecap='round'/></svg>",
    "img_shield.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><path d='M60 16l36 14v28c0 24-16 40-36 48-20-8-36-24-36-48V30l36-14z' fill='none' stroke='#10b981' stroke-width='7'/><path d='M44 60l12 12 22-24' fill='none' stroke='#0ea5e9' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/></svg>",
    "img_study_desk.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><rect x='22' y='30' width='76' height='50' rx='8' fill='none' stroke='#7dd3fc' stroke-width='6'/><path d='M16 88h88' stroke='#fde68a' stroke-width='7' stroke-linecap='round'/></svg>",
    "img_happy_students.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><circle cx='60' cy='60' r='42' fill='none' stroke='#fde68a' stroke-width='6'/><circle cx='46' cy='52' r='5' fill='#fde68a'/><circle cx='74' cy='52' r='5' fill='#fde68a'/><path d='M42 70q18 16 36 0' fill='none' stroke='#7dd3fc' stroke-width='6' stroke-linecap='round'/></svg>",
    "img_creative_work.svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'><polygon points='60,16 72,44 102,46 78,66 86,96 60,80 34,96 42,66 18,46 48,44' fill='none' stroke='#c4b5fd' stroke-width='6' stroke-linejoin='round'/></svg>",
}

for name, content in svgs.items():
    with open(os.path.join(IMG_DIR, name), "w", encoding="utf-8") as f:
        f.write(content)

sr = 44100


def write_wav(path, samples):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        data = bytearray()
        for s in samples:
            v = max(-32767, min(32767, int(s * 32767)))
            data += struct.pack("<h", v)
        wf.writeframes(data)


# Dreamy City-Pop / Lo-fi pad progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
chords = [
    [174.61, 220.00, 261.63, 329.63],
    [164.81, 196.00, 246.94, 293.66],
    [146.83, 174.61, 220.00, 261.63],
    [130.81, 164.81, 196.00, 246.94],
]
bgm_dur = 100.0
bgm_samples = []
for n in range(int(sr * bgm_dur)):
    t = n / sr
    ci = int(t // 4.0) % 4
    ct = t % 4.0
    env = min(1.0, ct / 0.6) * min(1.0, (4.0 - ct) / 0.6)
    fade = min(1.0, t / 2.0) * min(1.0, (bgm_dur - t) / 3.0)
    val = sum(math.sin(2 * math.pi * f * t) for f in chords[ci]) * 0.14 * env * fade
    bgm_samples.append(val)

bgm_wav = os.path.join(AUD_DIR, "_bgm.wav")
write_wav(bgm_wav, bgm_samples)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", bgm_wav, "-b:a", "160k", os.path.join(AUD_DIR, "bgm_tech.mp3")], check=True)
os.remove(bgm_wav)

pop = [math.sin(2 * math.pi * (520 - 300 * (i / (sr * 0.18))) * (i / sr)) * math.exp(-i / (sr * 0.04)) * 0.6 for i in range(int(sr * 0.25))]
chime = [(math.sin(2 * math.pi * 880 * (i / sr)) + 0.5 * math.sin(2 * math.pi * 1318.5 * (i / sr))) * math.exp(-i / (sr * 0.3)) * 0.4 for i in range(int(sr * 0.9))]
whoosh = [math.sin(2 * math.pi * (180 + 240 * (i / (sr * 0.8))) * (i / sr)) * math.sin(math.pi * (i / (sr * 0.8))) * 0.35 for i in range(int(sr * 0.8))]

for fname, samps in [("sfx_pop.mp3", pop), ("sfx_chime.mp3", chime), ("sfx_whoosh_1.mp3", whoosh), ("sfx_whoosh_2.mp3", whoosh)]:
    wavp = os.path.join(AUD_DIR, "_" + fname + ".wav")
    mp3p = os.path.join(AUD_DIR, fname)
    write_wav(wavp, samps)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wavp, "-b:a", "128k", mp3p], check=True)
    os.remove(wavp)

print("Generated 14 SVGs, bgm_tech.mp3, and 4 SFX mp3s!")
