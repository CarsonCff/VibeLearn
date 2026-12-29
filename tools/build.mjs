// 从 books/<slug>.js（只有数据，没有配音）生成一册可上线的课件：
//   assets/english-3a/<slug>-<hash>.js    数据块 + 共用引擎
//   assets/english-3a/<slug>-<hash>.css   共用样式 + 这册地图的低清占位图
//   assets/english-3a/listen-<hash>.json  每单元一个内联音频包
//   <slug>.html                           壳页面
// 缺的配音用 edge-tts 补，已有的直接复用老音频。
//
// 用法：node tools/build.mjs yl4b
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { ROOT, ASSETS, TEMPLATE_JS, TEMPLATE_CSS, split, evalData, derivedKeys, engineKeys, voiceBank, saveCache, TINTS, PICTURES } from './lib.mjs'
import { fill } from './synth.mjs'

const slug = process.argv[2]
if (!slug) throw new Error('用法：node tools/build.mjs <slug>')

const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16)
const rel = p => path.relative(ROOT, p).replaceAll('\\', '/')

// ---- 1. 读书稿 --------------------------------------------------------------
const bookSrc = fs.readFileSync(path.join(ROOT, 'books', slug + '.js'), 'utf8')
const book = evalData(bookSrc + '\nconst voices={},packs=[]')
const { units, volume } = book
if (!volume?.map) throw new Error('books/' + slug + '.js 的 volume 里要写 map（地图文件名）')
console.log(`${slug}：${units.length} 单元 · ${volume.title} · ${volume.grade}`)

// ---- 2. 配音 ----------------------------------------------------------------
const bank = voiceBank()
const need = new Set([...derivedKeys(units), ...engineKeys()])
const missing = [...need].filter(k => !bank.has(k))
console.log(`  需要配音 ${need.size} 条，其中 ${missing.length} 条要新合成`)
if (missing.length) {
  let made = 0
  try { made = fill(missing, bank, m => console.log(m)) }
  finally { if (made) console.log(`  新合成 ${made} 条，缓存共 ${saveCache(bank)} 条`) }
}
const voices = Object.fromEntries([...need].sort().map(k => [k, bank.get(k)]))

// ---- 3. 每单元的内联音频包 ---------------------------------------------------
// 与引擎里的 wordBank() 同一套规则，顺序也要一致。
function wordBank(u) {
  const out = [], seen = new Set()
  const alias = { mum: 'mother', dad: 'father', grandfather: 'grandpa', grandmother: 'grandma' }
  for (const pair of [...u.words, ...u.finds.map(f => f.slice(2, 4)), ...u.letters.map(l => l.slice(1))]) {
    const [w, cn] = pair, k = alias[w] || w
    if (!voices[w] || seen.has(k) || seen.has(cn)) continue
    seen.add(k); seen.add(cn); out.push(pair)
  }
  return out
}
const packs = units.map(u => {
  const data = {}
  for (const [w] of wordBank(u)) {
    const bytes = fs.readFileSync(path.join(ROOT, voices[w]))
    data[w] = 'data:audio/mpeg;base64,' + bytes.toString('base64')
  }
  const text = JSON.stringify(data)
  const name = `listen-${hash(text)}.json`
  fs.writeFileSync(path.join(ASSETS, name), text)
  return 'assets/english-3a/' + name
})
console.log(`  音频包 ${packs.length} 个`)

// ---- 4. 样式：共用样式 + 这册地图的低清占位图 ---------------------------------
let mapFile = volume.map
let mapAbs = path.join(ASSETS, mapFile)
if (!fs.existsSync(mapAbs)) throw new Error('地图不存在：' + volume.map)
// 同一张地图多册共用时，按 volume.tint 调出一张专属色调的副本
if (volume.tint) {
  if (!TINTS[volume.tint]) throw new Error('没有这个色调：' + volume.tint)
  mapFile = volume.map.replace(/\.webp$/, `-${volume.tint}.webp`)
  const out = path.join(ASSETS, mapFile)
  if (!fs.existsSync(out))
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mapAbs, '-vf', TINTS[volume.tint],
      '-q:v', '82', out], { stdio: 'pipe' })
  mapAbs = out
}
const tiny = path.join(ROOT, 'tools', '_tiny.webp')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mapAbs, '-vf', 'scale=84:-1',
  '-q:v', '38', tiny], { stdio: 'pipe' })
const tinyUri = 'data:image/webp;base64,' + fs.readFileSync(tiny).toString('base64')
fs.rmSync(tiny, { force: true })

let css = fs.readFileSync(path.join(ASSETS, TEMPLATE_CSS), 'utf8')
css = css.replace(/--map:url\(data:image\/webp;base64,[A-Za-z0-9+/=]+\)/,
  () => `--map:url(${tinyUri})`)

// ---- 5. 引擎：按册替换版本名、返回锚点、小游戏顺序 -----------------------------
let engine = split(TEMPLATE_JS).engine
const edition = volume.edition || '苏教译林版'
const anchor = volume.anchor || 'english-yilin'
engine = engine
  .replaceAll("index.html#english-yilin", `index.html#${anchor}`)
  .replaceAll("${yilin?'苏教译林版':'人教 PEP'}", edition)
  .replace(/\{"map":"assets\/english-3a\/map-[a-z0-9]+\.webp"/,
    `{"map":"assets/english-3a/${mapFile}"`)
// 页码是按旧版版式推算的公式，新版教材对不上，宁可不显示。
// volume.pages 给了就按给的来。
engine = engine.replace(
  /<small>课本第 \$\{startPage\}[^<]*<\/small>/,
  volume.pages ? `<small>课本第 ${'${'}(${JSON.stringify(volume.pages)})[i]}<\/small>` : '')
if (volume.modes) {
  const list = volume.modes.join(',')
  if (!/const journeyModes=/.test(engine)) throw new Error('引擎里找不到 journeyModes')
  engine = engine.replace(/const journeyModes=[^\n]*/, `const journeyModes=[${list}]`)
}
// 创作工坊分两组，前后各半册，和 account.js 的锁对齐：译林 4+4，人教 3+3。
// 模板里的标题和提示写的是译林四上的内容，换成各册通用的。
const half = Math.ceil(units.length / 2)
const sub = (from, to) => {
  if (engine.split(from).length !== 2) throw new Error('引擎里找不到：' + from)
  engine = engine.replace(from, () => to)
}
sub('units.slice(mode*4,mode*4+4)', `units.slice(mode*${half},mode*${half}+${half})`)
sub('const n=i+4*mode,', `const n=i+${half}*mode,`)
sub('projects(Math.floor(n/4))', `projects(Math.floor(n/${half}))`)
sub(engine.match(/const \[title,task\]=[\s\S]*?\)\[mode\]/)?.[0],
  "const title=['前半册小剧场','后半册小剧场'][mode],task='给每个单元选一段对话，和伙伴轮流扮演角色。'")
// 看图猜：补上各册单词的图。图多了以后，高手挑战一局最多 9 题。
sub('const picturesByWord={', 'const picturesByWord={...' + JSON.stringify(PICTURES) + ',')
sub('filter(([w])=>picturesByWord[w]))', 'filter(([w])=>picturesByWord[w])).slice(0,9)')

// ---- 6. 落盘 ----------------------------------------------------------------
const data = bookSrc.trimEnd() + '\n' +
  'const voices=' + JSON.stringify(voices) + ';\n' +
  'const packs=' + JSON.stringify(packs) + ';'
const js = data + '\n' + engine
const jsName = `${slug}-${hash(js)}.js`
const cssName = `${slug}-${hash(css)}.css`
fs.writeFileSync(path.join(ASSETS, jsName), js)
fs.writeFileSync(path.join(ASSETS, cssName), css)

// 封面：从地图上截一块 16:9，和现有四册的封面同一个路数
const cover = `${slug}-cover.webp`
if (!fs.existsSync(path.join(ASSETS, cover))) {
  const [cx, cy] = volume.coverCrop || [units[0].crop[0], units[0].crop[1]]
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mapAbs,
    '-vf', `crop=640:360:${Math.max(0, Math.min(1032, cx))}:${Math.max(0, Math.min(581, cy))},scale=640:360`,
    '-q:v', '72', path.join(ASSETS, cover)], { stdio: 'pipe' })
}

// 壳页面照 yl4a.html 改标题和资源名
let shell = fs.readFileSync(path.join(ROOT, 'yl4a.html'), 'utf8')
shell = shell
  .replace(/<title>[^<]*<\/title>/, `<title>${volume.title} · ${volume.grade}</title>`)
  .replace(/assets\/english-3a\/yl4a-[a-z0-9]+\.css/, 'assets/english-3a/' + cssName)
  .replace(/assets\/english-3a\/yl4a-[a-z0-9]+\.js/, 'assets/english-3a/' + jsName)
  .replaceAll('yl4a.html', slug + '.html')
  .replace(/<h2>[^<]*<\/h2>/, `<h2>${volume.title}</h2>`)
  .replace(/<p>译林版 · [^<]*<\/p>/, `<p>${edition} · ${volume.grade}</p>`)
  .replace(/index\.html#english-yilin/g, `index.html#${anchor}`)
  .replace(/<b>[^<]*<\/b><h2>/, `<b>${volume.icon}</b><h2>`)
fs.writeFileSync(path.join(ROOT, slug + '.html'), shell)

console.log(`  -> ${jsName}  ${(js.length / 1024 | 0)}KB`)
console.log(`  -> ${cssName} ${(css.length / 1024 | 0)}KB`)
// 换过内容后旧的 hash 文件就没人引用了，顺手清掉
for (const f of fs.readdirSync(ASSETS)) {
  if (new RegExp(`^${slug}-[0-9a-f]{16}\\.(js|css)$`).test(f) && f !== jsName && f !== cssName)
    fs.unlinkSync(path.join(ASSETS, f))
}
console.log(`  -> ${slug}.html`)
console.log(`  -> ${cover}`)
