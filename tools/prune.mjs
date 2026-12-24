// 清掉没人引用的配音和听力包，并同步收缩 voice-map.json 缓存。
// 改过书稿重建后跑一次：node tools/prune.mjs（加 --dry 只看不删）
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { ROOT, ASSETS, CACHE } from './lib.mjs'

const dry = process.argv.includes('--dry')
// 只清构建产物，不动仓库里已提交的文件——那些是别人的东西，要删得单独说
const tracked = new Set(execFileSync('git', ['ls-files', 'assets/english-3a'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n').map(l => path.basename(l.trim())).filter(Boolean))
// 引用来源：壳页面 + 课件 js（voices 里写着 mp3 路径，listen json 名字也在 js 里）
const ref = [...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, f)),
             ...fs.readdirSync(ASSETS).filter(f => f.endsWith('.js')).map(f => path.join(ASSETS, f))]
  .map(f => fs.readFileSync(f, 'utf8')).join('\n')
// 正则抓到的是裸 hash（mp3 就长这样），听力包的文件名还带 listen- 前缀，
// 两种写法都放进集合，否则听力包会被当成孤儿全删掉。
const used = new Set((ref.match(/[0-9a-f]{16}\.(?:mp3|json)/g) || [])
  .flatMap(h => [h, 'listen-' + h]))

let n = 0, bytes = 0
const sweep = (dir, pred) => {
  for (const f of fs.readdirSync(dir)) {
    if (!pred(f) || used.has(f) || tracked.has(f)) continue
    bytes += fs.statSync(path.join(dir, f)).size
    n++
    if (!dry) fs.unlinkSync(path.join(dir, f))
  }
}
sweep(ASSETS, f => /^listen-[0-9a-f]{16}\.json$/.test(f))
sweep(path.join(ASSETS, 'voice'), f => /^[0-9a-f]{16}\.mp3$/.test(f))

const bank = JSON.parse(fs.readFileSync(CACHE, 'utf8'))
const kept = Object.fromEntries(Object.entries(bank).filter(([, p]) => used.has(path.basename(p))))
const dropped = Object.keys(bank).length - Object.keys(kept).length
if (!dry) fs.writeFileSync(CACHE, JSON.stringify(kept, null, 1))

console.log(`${dry ? '[试运行] ' : ''}删掉 ${n} 个孤儿文件，省下 ${(bytes / 1048576).toFixed(1)}MB；缓存去掉 ${dropped} 条，还剩 ${Object.keys(kept).length} 条`)
