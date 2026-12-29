# -*- coding: utf-8 -*-
"""生成拼音字母的示范音。用法：python tools/yuwen_letters.py <输出目录>，任务从 stdin 读。

任务：{"字母": "示范字", ...}。声母念呼读音（b 念「玻」），都要念成又高又平的第一声。
佛、特、日这些字本身不是第一声，用 Praat 把音高拉平；eng、ong 没有对应的字，
从「灯、东」里切掉开头的 d。
"""
import asyncio, json, os, subprocess, sys, tempfile
import edge_tts, parselmouth
from parselmouth.praat import call

VOICE = dict(voice="zh-CN-XiaoxiaoNeural", pitch="+20Hz", rate="-20%")
FLAT = 330          # 和衣、乌这些第一声字的实测音高一致
ONSET = {"eng": .045, "ong": .045}


async def fetch(jobs, tmp):
    sem = asyncio.Semaphore(8)
    async def one(k, c):
        async with sem:
            for n in range(3):
                try:
                    return await edge_tts.Communicate(c, **VOICE).save(f"{tmp}/{ord(k[0])}{k[1:]}.mp3".replace("ü", "v"))
                except Exception:
                    if n == 2: raise
                    await asyncio.sleep(1)
    await asyncio.gather(*(one(k, c) for k, c in jobs.items()))


def main():
    out = sys.argv[1]
    jobs = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    with tempfile.TemporaryDirectory() as tmp:
        asyncio.run(fetch(jobs, tmp))
        for k, c in jobs.items():
            src = f"{tmp}/{ord(k[0])}{k[1:]}.mp3".replace("ü", "v")
            wav = src + ".wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", "-ar", "24000", wav], check=True)
            snd = parselmouth.Sound(wav)
            f0 = snd.to_pitch(0.01, 150, 600)
            t = [x for x, v in zip(f0.xs(), f0.selected_array["frequency"]) if v > 0]
            if k in ONSET:
                snd = snd.extract_part(t[0] + ONSET[k], snd.xmax)
            m = call(snd, "To Manipulation", 0.01, 150, 600)
            tier = call("Create PitchTier", "flat", snd.xmin, snd.xmax)
            call(tier, "Add point", (snd.xmin + snd.xmax) / 2, FLAT)
            call([tier, m], "Replace pitch tier")
            call(m, "Get resynthesis (overlap-add)").save(wav, "WAV")
            name = "py-" + k.replace("ü", "v") + ".mp3"
            trim = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", f"afade=d=0.012,{trim},areverse,{trim},areverse,loudnorm=I=-18",
                            "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-q:a", "4", os.path.join(out, name)], check=True)


main()
