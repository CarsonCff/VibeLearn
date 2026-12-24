# -*- coding: utf-8 -*-
"""批量合成配音。读 stdin 的 JSON 任务表，并发调 edge-tts，再用一次 ffmpeg 统一转码。

任务表：[{"text":"...","voice":"...","pitch":"+10Hz","rate":"-8%","raw":"<临时mp3路径>"}, ...]
输出：每行一个 JSON {"i":序号,"ok":true} 或 {"i":序号,"ok":false,"why":"..."}

一条一条起 Python 进程太慢（每条约 1 秒纯开销），12 册三千多条受不了。
"""
import asyncio, json, sys

CONCURRENCY = 8
RETRIES = 3


async def one(sem, job, i, out):
    import edge_tts
    async with sem:
        for attempt in range(RETRIES):
            try:
                await edge_tts.Communicate(job["text"], job["voice"],
                                           rate=job["rate"], pitch=job["pitch"]).save(job["raw"])
                out.append({"i": i, "ok": True})
                return
            except Exception as e:
                why = "%s: %s" % (type(e).__name__, e)
                await asyncio.sleep(0.6 * (attempt + 1))
        out.append({"i": i, "ok": False, "why": why})


async def main():
    # Windows 上 sys.stdin 默认是 GBK，中文会被打成代理对，必须按字节读再解 UTF-8。
    jobs = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    sem = asyncio.Semaphore(CONCURRENCY)
    out = []
    await asyncio.gather(*(one(sem, j, i, out) for i, j in enumerate(jobs)))
    for r in sorted(out, key=lambda r: r["i"]):
        print(json.dumps(r, ensure_ascii=False))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    asyncio.run(main())
