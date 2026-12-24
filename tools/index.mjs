// 按 books/ 里的册子重写 index.html 的两个英语书架（苏教译林版 / 人教 PEP），
// 顺序按年级排。只动这两段，页面其余部分一个字不改。
//
// 用法：node tools/index.mjs
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, evalData } from './lib.mjs'

// 已有的四册不是本工具生成的，信息写在这里；新册从 books/*.js 读。
const LEGACY = [
  { slug: 'yilin', grade: '三年级上册', units: 8, title: '英语星光乐园', anchor: 'english-yilin',
    cover: 'yilin-cover.webp', tone: 'green',
    blurb: '给朋友送信、和小兔捉迷藏、打生日气球。收集八只伙伴，登上星光舞台！' },
  { slug: 'yl3b', grade: '三年级下册', units: 8, title: '英语春日农场', anchor: 'english-yilin',
    cover: 'yl3b-cover.webp', tone: '',
    blurb: '接水果、找动物、调出彩虹。收好文具，一起出发去春日农场！' },
  { slug: 'yl4a', grade: '四年级上册', units: 8, title: '英语云端王国', anchor: 'english-yilin',
    cover: 'yl4a-cover.webp', tone: 'purple',
    blurb: '听英语拨时钟、转动星期盘、挑战变装秀。飞上云端，探索四季！' },
  { slug: 'english-3a', grade: '三年级上册', units: 6, title: '英语奇遇岛', anchor: 'english-pep',
    cover: 'pep-cover.webp', tone: 'orange',
    blurb: '听英语开飞机、救动物、调彩虹。集齐六只伙伴，一起挑战雷云！' },
]
const TONES = ['', 'green', 'purple', 'orange']
const ORDER = ['三年级上册', '三年级下册', '四年级上册', '四年级下册',
               '五年级上册', '五年级下册', '六年级上册', '六年级下册']

const books = [...LEGACY]
for (const f of fs.readdirSync(path.join(ROOT, 'books')).filter(f => f.endsWith('.js'))) {
  const slug = f.replace(/\.js$/, '')
  const o = evalData(fs.readFileSync(path.join(ROOT, 'books', f), 'utf8') + '\nconst voices={},packs=[]')
  const v = o.volume
  books.push({
    slug, grade: v.grade, units: o.units.length, title: v.title,
    anchor: v.anchor || 'english-yilin', cover: `${slug}-cover.webp`,
    tone: TONES[books.length % TONES.length], blurb: v.blurb || blurbOf(o),
  })
}
/** 没写 blurb 就用前三个单元的主题凑一句，比干巴巴的占位好。 */
function blurbOf(o) {
  const t = o.units.slice(0, 3).map(u => u.theme)
  return `${t.join('、')}……${o.units.length} 关闯下来，单词、对话和拼读一起过。`
}

function card(b) {
  return `<a class="card${b.tone ? ' ' + b.tone : ''}" href="${b.slug}.html">
<div class="cover" style="background-image:url(assets/english-3a/${b.cover})"></div>
<div class="label">
<span class="tag">${b.grade}<small>· ${b.units} 单元</small></span>
<h2>${b.title}</h2>
<p>${b.blurb}</p>
<span class="action">开始冒险 →</span>
</div></a>`
}

function shelf(anchor, heading) {
  const list = books.filter(b => b.anchor === anchor)
    .sort((a, b) => ORDER.indexOf(a.grade) - ORDER.indexOf(b.grade))
  return `<section class="catalog books" id="${anchor}">
<a class="back" href="#english">← 选教材版本</a>
<h1>${heading} · <span>选年级</span></h1>
<div class="grid">
${list.map(card).join('\n')}
</div>
</section>`
}

const file = path.join(ROOT, 'index.html')
let html = fs.readFileSync(file, 'utf8')
for (const [anchor, heading] of [['english-yilin', '苏教译林版'], ['english-pep', '人教版 PEP']]) {
  const re = new RegExp(`<section class="catalog books" id="${anchor}">[\\s\\S]*?</section>`)
  if (!re.test(html)) throw new Error('index.html 里找不到书架：' + anchor)
  html = html.replace(re, shelf(anchor, heading))
}
// 版本选择页上的册数也要跟着变
const n = a => books.filter(b => b.anchor === a).length
const grades = a => {
  const g = [...new Set(books.filter(b => b.anchor === a).map(b => b.grade[0]))]
  return g.join('、') + '年级'
}
html = html
  .replace(/(<a class="card" href="#english-yilin">[\s\S]*?<span class="tag">)[^<]*(<\/span>)/,
    `$1${grades('english-yilin')} · ${n('english-yilin')} 册$2`)
  .replace(/(<a class="card green" href="#english-pep">[\s\S]*?<span class="tag">)[^<]*(<\/span>)/,
    `$1${grades('english-pep')} · ${n('english-pep')} 册$2`)
  .replace(/(<h2>英语<\/h2><p>)[^<]*(<\/p>)/,
    `$1${[...new Set(books.map(b => b.grade[0]))].sort((a, b) => '三四五六'.indexOf(a) - '三四五六'.indexOf(b)).join('、')}年级 · 2 个版本$2`)
fs.writeFileSync(file, html)

console.log(`index.html 已更新：译林 ${n('english-yilin')} 册、人教 ${n('english-pep')} 册`)
for (const b of books) console.log(`  ${b.grade}  ${b.title}  -> ${b.slug}.html`)
