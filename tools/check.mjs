// 书稿结构校验：node tools/check.mjs <slug>（不给 slug 就全查）
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, TEMPLATE_JS, evalData, split, TINTS, PICTURES } from './lib.mjs'

const MAPS = {
  'map-e47b586914399b6d.webp': [[0,97],[414,96],[828,90],[1216,57],[0,455],[405,420],[790,422],[1204,403]],
  'map-3900e0248c37d353.webp': [[0,65],[400,65],[817,65],[1212,65],[0,440],[400,440],[817,440],[1212,440]],
  'map-92bc03e12d58ccc1.webp': [[0,40],[393,40],[824,40],[1212,40],[0,436],[393,436],[824,436],[1212,436]],
  'map-c9a6276756a0def6.webp': [[63,58],[566,45],[1071,57],[994,410],[518,421],[15,407]],
}
const FIXED = ['orchard', 'rainbow', 'clockGame', 'weekGame']
const MODES = ['flight','memory','pictures','floaters','post','orchard','rainbow','clockGame','weekGame','storm']

// 引擎自带的图库 + 补充图库
const pictures = { ...new Function('return ' + split(TEMPLATE_JS).engine.match(/picturesByWord=(\{[^}]*\})/)[1])(), ...PICTURES }

let bad = 0
const slugs = process.argv[2] ? [process.argv[2]]
  : fs.readdirSync(path.join(ROOT, 'books')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3))

for (const slug of slugs) {
  const src = fs.readFileSync(path.join(ROOT, 'books', slug + '.js'), 'utf8')
  let o
  try { o = evalData(src + '\nconst voices={},packs=[]') }
  catch (e) { console.log(`${slug}: ❌ 语法错 ${e.message}`); bad++; continue }
  const { units, fieldNotes, volume } = o
  const errs = []
  const want = units.length

  if (want < 4 || want > 8) errs.push(`单元数 ${want}，应在 4~8 之间`)
  if (!/^[一二三四五六]年级[上下]册$/.test(volume?.grade || '')) errs.push('grade 格式不对')
  if (!MAPS[volume?.map]) errs.push('map 不是已有的四张之一')
  if (volume?.tint && !TINTS[volume.tint]) errs.push(`没有 ${volume.tint} 这个色调`)
  if (volume?.titles?.length !== want) errs.push('titles 个数对不上单元数')
  if (volume?.rooms?.length !== want + 1) errs.push('rooms 个数应为 单元数+1')
  if (volume?.modes) {
    if (volume.modes.length !== want + 1) errs.push('modes 个数应为 单元数+1')
    if (volume.modes.at(-1) !== 'storm') errs.push('modes 最后一个必须是 storm')
    for (const m of volume.modes) if (!MODES.includes(m)) errs.push('没有这个小游戏：' + m)
    // 这四个小游戏的内容是引擎写死的（时刻、星期、颜色、水果），不读书里的词，五六年级用太低幼
    if (/[五六]年级/.test(volume.grade || ''))
      for (const m of volume.modes) if (FIXED.includes(m)) errs.push(`${volume.grade}不该用 ${m}（内容写死，不读本册词汇）`)
  } else if (/[五六]年级/.test(volume.grade || '')) {
    errs.push('五六年级册子必须写 modes：默认序列里有 clockGame 和 weekGame，对高年级太低幼')
  } else if (want !== 8) errs.push('非 8 单元的册子必须写 modes')
  if (fieldNotes?.length !== want || fieldNotes.some(f => f.length !== 4)) errs.push('fieldNotes 不是每单元 4 条')

  const spots = MAPS[volume?.map] || []
  const seenTitle = new Set()
  units.forEach((u, i) => {
    const at = `U${i + 1}`
    if (typeof u.distract !== 'string') errs.push(`${at} distract 必须是字符串`)
    if (u.words.length !== 18) errs.push(`${at} 词表 ${u.words.length} 个，应为 18`)
    if (u.words.some(w => w.length !== 2 || !w[0].trim() || !w[1].trim())) errs.push(`${at} 词表有项没配中文`)
    if (u.letters.length !== 4 || u.letters.some(l => l.length !== 3)) errs.push(`${at} 拼读组不是 4 项`)
    u.letters.forEach(([l, w]) => {
      if (l.length !== 1) errs.push(`${at} 拼读 ${l} 不是单个字母`)
      else if (!w.toLowerCase().includes(l.toLowerCase())) errs.push(`${at} ${w} 里没有字母 ${l}`)
    })
    if (u.lines.length !== 4 || u.lines.some(l => l.length !== 5)) errs.push(`${at} 对话不是 4 组 5 项`)
    if (!u.special || u.special.length !== 4 || u.special[2]?.length !== 3) errs.push(`${at} special 格式不对`)
    if (u.checks?.length !== 4 || u.checks.some(c => c.length !== 6)) errs.push(`${at} checks 不是 4 道 6 项`)
    if (u.finds?.length !== 4 || u.finds.some(f => f.length !== 6)) errs.push(`${at} finds 不是 4 个 6 项`)
    if (spots.length && !spots.some(([x, y]) => x === u.crop[0] && y === u.crop[1]))
      errs.push(`${at} 裁剪坐标 [${u.crop.slice(0, 2)}] 不在这张图的场景列表里`)
    if (seenTitle.has(u.title)) errs.push(`${at} 单元名和前面重复`)
    seenTitle.add(u.title)
    if (volume.modes?.[i] === 'pictures') {
      const words = new Set([...u.words, ...u.finds.map(f => f.slice(2, 4)), ...u.letters.map(l => l.slice(1))].map(w => w[0]))
      const icons = [...words].filter(w => pictures[w]).map(w => pictures[w])
      if (icons.length < 6) errs.push(`${at} 看图猜只有 ${icons.length} 个词有图，至少要 6 个：在 lib.mjs 的 PICTURES 里补`)
      if (new Set(icons).size < icons.length) errs.push(`${at} 看图猜有两个词用了同一张图`)
    }
  })
  // 干扰句是选择题的错误项：必须是一句本册词汇写得出的完整英文，且不能和本单元的正确句重复
  units.forEach((u, i) => {
    const d = u.distract
    if (typeof d !== 'string') return
    if (!/[.!?]$/.test(d) || d.split(' ').length < 3) errs.push(`U${i + 1} 干扰句不像一句完整的话：「${d}」`)
    if (u.lines.some(l => l[0] === d || l[2] === d)) errs.push(`U${i + 1} 干扰句和本单元对话重复`)
  })

  if (errs.length) { bad++; console.log(`${slug}: ❌`); for (const e of errs) console.log('   ' + e) }
  else console.log(`${slug}: ok（${want} 单元 · ${volume.grade} · ${volume.map}）`)
}
process.exit(bad ? 1 : 0)
