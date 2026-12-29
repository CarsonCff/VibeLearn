// 语文一册的构建：校验内容 → 补配音 → 补笔顺数据。
// 用法：node tools/yuwen.mjs yw3a          全部构建
//       node tools/yuwen.mjs yw3a --check  只校验，不联网、不写文件
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { execFileSync } from 'node:child_process'
import { ROOT } from './lib.mjs'
import { fill } from './synth.mjs'

const slug = process.argv[2], onlyCheck = process.argv.includes('--check')
if (!slug) throw new Error('用法：node tools/yuwen.mjs <册> [--check]')
const DIR = path.join(ROOT, 'assets', 'yuwen'), VOICE = 'assets/yuwen/voice/'
const at = f => path.join(DIR, f)

const box = vm.createContext({})
for (const f of [slug + '.js', 'engine.js']) vm.runInContext(fs.readFileSync(at(f), 'utf8'), box)
const { book } = box, { prepare, voiceKeys, isHan, toneOf, bare, plain } = box.yuwen
const data = prepare(book)
const load = (f, name) => fs.existsSync(at(f)) ? vm.runInNewContext(fs.readFileSync(at(f), 'utf8') + ';' + name) : {}

// ---- 1. 校验 ----
const errs = [], bad = (ok, msg) => { if (!ok) errs.push(msg) }
const han = s => [...s].filter(isHan)
const all = new Set(data.chars.map(e => e.c)), pens = book.units.flatMap(u => u.pens), write = pens.map(e => e.c)
// 课本书末标的 [识字量（另有多音字）, 写字量]
const SIZE = { yw1a: [280, 100], yw1b: [410, 200], yw2a: [460, 250], yw2b: [450, 250], yw3a: [250, 250], yw3b: [250, 250], yw4a: [250, 250], yw4b: [250, 250], yw5a: [200, 220], yw5b: [200, 180], yw6a: [180, 180], yw6b: [120, 120] }[slug]
bad(all.size >= SIZE[0], `识字 ${all.size} 个，课本是 ${SIZE[0]}`)
bad(write.length === SIZE[1] && new Set(write).size === SIZE[1], `写字 ${write.length} 个，课本是 ${SIZE[1]}`)
const w = book.world
for (const k of ['hello', 'boss', 'bossDone', 'end', 'fight', 'daily', 'skins', 'album', 'albumTip', 'count']) bad(w[k], `world 缺 ${k}`)
bad(!w.spots || w.spots.length === book.units.length, 'world.spots 的个数和单元数不一样')
for (const e of [...data.chars, ...pens]) {
  bad(e.py && e.word?.includes(e.c), `「${e.c}」缺拼音，或者词语里没有这个字`)
  bad(toneOf(e.py) >= 0 || '了的着地们么个得啊吧呢吗哪呀啦哇哦头子裳嘛匙卜呵哩啰夫瘩臂'.includes(e.c), `「${e.c}」的拼音没有声调`)
}
if (slug === 'yw1a') for (const e of data.chars) bad(e.u || e.pic, `第一单元还没学拼音，「${e.c}」必须配图`)
const three = (o, n) => bad(o?.length === 3 && new Set(o).size === 3, `${n} 选项要正好三个、不重复`)
const uniq = (list, n) => bad(new Set(list).size === list.length, `${n} 有重复：${list.filter((x, i) => list.indexOf(x) !== i)}`)
const GAME = {
  pairs(g, n) { const l = g.list.map(s => s.split('|')); bad(l.length >= 4 && l.every(x => x.length === 2), n + ' 至少四对，每对用 | 分开'); uniq(l.flat(), n) },
  order(g, n) { bad(g.lines.length > 2 && g.lines.length < 8, n + ' 要 3 到 7 条'); uniq(g.lines, n) },
  line(g, n) { for (const s of g.list) { const k = s.split(' ').length; bad(k > 2 && k < 9, `${n}「${s}」要切成 3 到 8 块`) } },
  sort(g, n) { const l = g.items.map(s => s.split('|')); uniq(l.map(x => x[0]), n); bad(l.every(x => g.bins[x[1]]), n + ' 有卡片的筐号不对'); bad(g.bins.length > 1 && g.bins.length < 5 && g.bins.every((_, i) => l.some(x => +x[1] === i)), n + ' 要 2 到 4 个筐，每个筐都要有东西') },
  curve(g, n) { GAME.sort(g, n) },
  typo(g, n) { for (const s of g.list) { const [t, f = ''] = s.split('|'); bad(f[1] === '>' && t.split(f[0]).length === 2 && new Set(f.replace('>', '')).size === f.length - 1 && f.length > 3, `${n}「${s}」要写成 句子|错>对干扰，错字在句子里只出现一次`) } },
  trim(g, n) { for (const s of g.list) bad(/\[.+?\]/.test(s) && /[^\]\s][^\[]*$|^[^\[]/.test(s), `${n}「${s}」没有用 [ ] 标出能去掉的部分`) },
  cut(g, n) { for (const s of g.list) bad(/[\u4e00-\u9fff]\/[\u4e00-\u9fff]/.test(s) && !/[^\u4e00-\u9fff]\/|\/[^\u4e00-\u9fff]/.test(s), `${n}「${s}」的 / 要放在两个字中间`) },
  predict(g, n) { bad(g.parts.length > 1 && g.end, n + ' 至少两段，还要有 end'); for (const p of g.parts) { three(p.o, `${n}「${p.q}」`); bad(p.t && p.why, n + ' 每段要有 t 和 why') } },
  race(g, n) { bad(han(g.text.join('')).length > 150, n + ' 文章太短'); for (const r of g.asks) three(r.o, `${n}「${r.q}」`) },
  quiz(g, n) { for (const r of g.list) { three(r.o, `${n}「${r.q}」`); bad(r.why, `${n}「${r.q}」缺讲解 why`) } },
  duel(g, n) { const l = g.list.map(s => s.split('|')); bad(l.length > 3 && l.every(x => x[1]), n + ' 至少四组'); uniq(l.map(x => x[1]), n) },
  fam(g, n) { const l = g.list.map(s => s.split('|')); bad(new Set(l.map(x => x[1])).size > 2 && l.every(x => x[2]?.includes('□')), n + ' 至少三种部首，句子里要有 □'); uniq(l.map(x => x[0]), n) },
  seek(g, n) { g.zi ? bad([...g.zi].length > 3 && [...g.zi].every(c => all.has(c)), n + ' 的字要在本册识字表里，至少四个') : bad(g.list.length > 3 && g.list.every(s => /^.\|.\|\d+\|.+/.test(s)), n + ' 要写成 字|部首|剩几画|词语') },
  horse() {},
}
for (const l of data.letters) bad(book.letters[l.s], `字母 ${l.s} 没有讲解`)
const seen = new Set()
book.units.forEach((u, i) => {
  const n = `第${i + 1}单元`
  for (const [t, p] of [...u.poems.flatMap(p => p.lines), ...(book.quiet || !u.story ? [] : u.story.lines)]) bad(han(t).length === p.split(' ').length, `${n}「${t}」${han(t).length} 个字，拼音 ${p.split(' ').length} 个`)
  for (const p of u.poems) for (const g of p.gaps) {
    const line = p.lines[g.line]?.[0] || ''
    bad(line.includes(g.c), `${n}《${p.name}》填空「${g.c}」不在第 ${g.line + 1} 句`)
    bad(new Set(g.opts).size === g.opts.length && g.opts.length >= 3, `${n}《${p.name}》填空「${g.c}」选项重复或不足`)
  }
  for (const a of u.story?.asks || []) a.o ? three(a.o, `${n}阅读题「${a.q}」`) : bad(u.story.lines[a.line], `${n}阅读题「${a.q}」行号不对`)
  if (u.story?.order) uniq(u.story.order, n + '故事排序')
  for (const g of u.games || []) { const t = `${n}〔${g.name}〕`; bad(g.icon && g.name && g.say, t + ' 缺 icon、name 或 say'); bad(GAME[g.type], `${t} 没有 ${g.type} 这种玩法`); GAME[g.type]?.(g, t) }
  if (slug !== 'yw1a') { bad(u.prize?.icon && u.prize.name && u.prize.text, n + '缺收藏卡 prize'); bad(u.name && u.place && [...u.seal].length === 1, n + '缺 name、place 或一个字的 seal'); for (const r of u.rules || []) three(r.o, `${n}规则题「${r.q}」`) }
  if (u.craft) bad(u.craft.title && u.craft.tip && u.craft.slots.length > 2 && u.craft.slots.every(x => x.q && x.o.length > 2), n + '习作拼盘要至少三步，每步三个选项')
  for (const l of u.lessons) {
    for (const r of l.du || []) { three(r.o, `${n}${l.name}「${r.q}」`); bad(r.why, `${n}${l.name}「${r.q}」缺讲解 why`) }
    for (const x of l.uses) bad(x.word && x.text.split('【').length === 2 && u.lessons.flatMap(y => y.uses).length > 2, `${n}${l.name}「${x.text}」要用【】标一个词，一个单元至少三句`)
  }
  for (const b of u.parts) bad(all.has(b.c) && b.parts.length === 2, `${n}拼字「${b.c}」不对`)
  for (const s of u.pairs?.list || []) bad(s.split(' ').length === 2, `${n}配对「${s}」不对`)
  const flat = (u.pairs?.list || []).flatMap(s => s.split(' '))
  bad(new Set(flat).size === flat.length, `${n}配对里有重复的字，一个字会对上两个`)
  u.lessons.forEach(l => { l.letters.forEach(s => seen.add(s)); for (const p of l.pins) {
    const known = [...seen], fin = p.fin
    bad(known.includes(p.ini), `${n}${l.name} 拼读 ${p.py}：声母 ${p.ini} 还没学`)
    bad(known.includes(fin) || (fin.length > 1 && 'iuü'.includes(fin[0]) && known.includes(fin.slice(1))), `${n}${l.name} 拼读 ${p.py}：韵母 ${fin} 还没学`)
    const joined = p.ini + ('jqx'.includes(p.ini) ? fin.replace('ü', 'u') : fin)
    bad(bare(p.py) === joined && toneOf(p.py) === p.tone, `${n}${l.name} 拼读 ${p.ini}+${fin} 和 ${p.py} 对不上`)
  } })
})
uniq(data.uses.map(x => x.word), '词语句子')
uniq(data.holes.map(x => x.id), '诗文填空')
console.log(`${slug}：识字 ${all.size}，写字 ${write.length}，字母 ${data.letters.length}，诗文填空 ${data.holes.length}，词语句子 ${data.uses.length}，招牌玩法 ${book.units.flatMap(u => u.games || []).length}`)
if (errs.length) { console.log(errs.map(e => '  ❌ ' + e).join('\n')); process.exit(1) }

// ---- 2. 配音 ----
// 别册已经配过的句子直接拿来用
const old = Object.assign({}, ...fs.readdirSync(DIR).filter(f => f.endsWith('-voice.js')).map(f => load(f, 'voices'))), need = [...voiceKeys(book, data)]
const bank = new Map(Object.entries(old).filter(([, f]) => fs.existsSync(at('voice/' + f))))
const missing = need.filter(k => !bank.has(k))
console.log(`配音 ${need.length} 条，缺 ${missing.length} 条`)
const strokes = load(slug + '-strokes.js', 'strokes'), noStroke = write.filter(c => !strokes[c])
console.log(`笔顺 ${write.length} 字，缺 ${noStroke.length} 字`)
if (onlyCheck) process.exit(missing.length || noStroke.length ? 1 : 0)

fs.mkdirSync(at('voice'), { recursive: true })
const flush = () => fs.writeFileSync(at(slug + '-voice.js'), 'const voices=' + JSON.stringify(Object.fromEntries(need.filter(k => bank.has(k)).map(k => [k, bank.get(k)])), null, 0).replaceAll('","', '",\n"') + '\n')
const letters = missing.filter(k => k[0] === '@')
if (letters.length) {
  execFileSync('python', [path.join(ROOT, 'tools', 'yuwen_letters.py'), at('voice')],
    { input: JSON.stringify(Object.fromEntries(letters.map(k => [k.slice(1), book.letters[k.slice(1)][0]]))) })
  for (const k of letters) bank.set(k, 'py-' + k.slice(1).replace('ü', 'v') + '.mp3')
}
try { fill(missing.filter(k => k[0] !== '@'), { has: k => bank.has(k), set: (k, f) => bank.set(k, path.basename(f)) }, m => { console.log(m); flush() }, VOICE) } finally { flush() }

// ---- 3. 笔顺 ----
if (noStroke.length) {
  const urls = noStroke.map(c => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`)
  const rows = execFileSync('curl', ['-sfL', '--fail-early', '--retry', '3', '-w', '\n', ...urls], { encoding: 'utf8', maxBuffer: 1 << 26 }).trim().split('\n')
  noStroke.forEach((c, i) => { strokes[c] = JSON.parse(rows[i]) })
}
fs.writeFileSync(at(slug + '-strokes.js'), 'const strokes={\n' + write.map(c => `"${c}":${JSON.stringify(strokes[c])}`).join(',\n') + '\n}\n')
console.log('完成')
