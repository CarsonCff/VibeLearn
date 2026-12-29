// 用 edge-tts 补齐语音库里没有的词句，输出格式与现有 mp3 一致（24kHz 单声道、去掉首尾静音）。
//
// 音色是从现有课件音频反推出来的：
//   英文              en-US-AnaNeural   pitch +10Hz  rate -8%
//   英文游戏提示(@)    en-US-AnaNeural   pitch +15Hz  rate -4%
//   中文讲解          zh-CN-XiaoxiaoNeural  pitch +20Hz  rate -3%
// 依据：拿课件原始 mp3 和候选音色念同一句，比时长与基频分布，
//       英文 1.800s/326.5Hz vs 1.797s/326.5Hz，中文 7.224s/266.7Hz vs 7.259s/271.2Hz。
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { ROOT, isChinese } from './lib.mjs'

const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,' +
             'areverse,' +
             'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,' +
             'areverse'
const BATCH = 60   // 一批交给 Python 并发跑，太大了出错不好定位

export function voiceFor(text) {
  if (isChinese(text)) return { voice: 'zh-CN-XiaoxiaoNeural', pitch: '+20Hz', rate: '-3%' }
  if (text.startsWith('@')) return { voice: 'en-US-AnaNeural', pitch: '+15Hz', rate: '-4%' }
  return { voice: 'en-US-AnaNeural', pitch: '+10Hz', rate: '-8%' }
}

/** 把一批合成好的原始 mp3 转成课件要的格式，按内容哈希落盘，返回相对路径（过短的为 null）。
 *  一次 ffmpeg 处理整批：每条单独起进程，光启动就要一秒。 */
function finish(raws, dir = 'assets/english-3a/voice/') {
  const outs = raws.map(r => r + '.out.mp3')
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...raws.flatMap(r => ['-i', r]),
    ...outs.flatMap((o, i) => ['-map', i + ':a', '-af', TRIM,
      '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-q:a', '4', o])], { stdio: 'pipe' })
  return raws.map((raw, i) => {
    const bytes = fs.readFileSync(outs[i])
    fs.rmSync(raw, { force: true }); fs.rmSync(outs[i], { force: true })
    if (bytes.length < 1200) return null
    const rel = dir + crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 16) + '.mp3'
    const abs = path.join(ROOT, rel)
    if (!fs.existsSync(abs)) fs.writeFileSync(abs, bytes)
    return rel
  })
}

/** 合成一条（给单测和零星补漏用）。 */
export function synth(text) {
  const raw = path.join(os.tmpdir(), 'vl_' + crypto.randomBytes(6).toString('hex') + '.mp3')
  const { voice, pitch, rate } = voiceFor(text)
  const spoken = text.startsWith('@') ? text.slice(1) : text
  execFileSync('python', ['-m', 'edge_tts', '--voice', voice,
    `--pitch=${pitch}`, `--rate=${rate}`, '--text', spoken, '--write-media', raw], { stdio: 'pipe' })
  const [rel] = finish([raw])
  if (!rel) throw new Error('合成结果过短：' + text)
  return rel
}

/** 批量补齐；bank 会被就地补上新条目。返回新合成的条数。 */
export function fill(keys, bank, log = () => {}, dir) {
  const todo = [...keys].filter(k => !bank.has(k))
  let made = 0
  for (let at = 0; at < todo.length; at += BATCH) {
    const chunk = todo.slice(at, at + BATCH)
    const jobs = chunk.map(text => {
      const { voice, pitch, rate } = voiceFor(text)
      return { text: text.startsWith('@') ? text.slice(1) : text, voice, pitch, rate,
               raw: path.join(os.tmpdir(), 'vl_' + crypto.randomBytes(8).toString('hex') + '.mp3') }
    })
    const res = execFileSync('python', [path.join(ROOT, 'tools', 'synth_batch.py')],
      { input: JSON.stringify(jobs), maxBuffer: 1 << 24 }).toString()
    const okFlags = new Map(res.trim().split('\n').filter(Boolean)
      .map(l => JSON.parse(l)).map(r => [r.i, r]))
    chunk.forEach((text, i) => {
      const r = okFlags.get(i)
      if (!r?.ok) throw new Error(`「${text}」合成失败：${r?.why || '没有结果'}`)
    })
    finish(jobs.map(j => j.raw), dir).forEach((rel, i) => {
      if (!rel) throw new Error(`「${chunk[i]}」合成结果过短`)
      bank.set(chunk[i], rel); made++
    })
    log(`  已合成 ${made}/${todo.length} 条`)
  }
  return made
}

if ((process.argv[1] || '').endsWith('synth.mjs')) {
  const rel = synth(process.argv[2] || 'hello')
  console.log(rel, fs.statSync(path.join(ROOT, rel)).size, 'bytes')
}
