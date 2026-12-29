// 语文课件引擎。每册只写数据（yw1a.js … yw6b.js），这里负责关卡、玩法、复习和存档。
// 上半部分是不碰页面的纯函数，tools/yuwen.mjs 也用它来枚举配音和校验内容。

// ---------- 一、数据整理 ----------

// 各册通用的台词；每册的 world.ui 可以换成自己的说法
const UI = {
  listen: '听一听，是哪个字？点一点。', fill: '哪个字能放进去？', pinyin: '这个字怎么读？选一选。',
  letter: '仔细听，是哪一个？', tone: '仔细听，这是第几声？', train: '听一听，把拼音小火车接起来。',
  pairPy: '把字和它的拼音连成一对。', pairPic: '把字和图画连成一对。', build: '找出两个零件，拼成这个字。',
  cards: '看一看，读一读。点小喇叭，可以再听一遍。', guess: '先猜一猜，猜错也没关系。', sweep: '听到哪个字，就点哪个字，把它们全部点完！',
  watch: '仔细看，笔顺是怎样的。', trace: '轮到你了，照着样子写一写。', blind: '这一次，不看样子写一写。',
  poemRead: '先听我读，你再跟着读。', poemOrder: '句子打乱了，按顺序点一点。', poemHole: '少了哪个字？选一选。',
  recite: '盖住一些字，试着背一背。背好了，自己点一点。', story: '先听故事，再回答问题。', storyOrder: '故事是怎么发生的？按顺序点一点。',
  talk: '说给家人听一听，说完再听听我是怎么说的。',
  good: ['真棒！', '答对啦！', '好厉害！', '就是这样！', '你真会听！'], bad: ['再想一想。', '差一点点，再试试。', '别着急，再听一遍。'],
  seekA: '查字典第一步：先找它的大写字母。', seekB: '第二步：在字母下面找音节。', seekC: '查字典第一步：先找部首。', seekD: '第二步：去掉部首，数一数还有几画。',
  fix: '找到了！应该换成哪个字？', craft: '一步一步选，拼出你自己的一段话。',
  again: '刚才没答对的，我们再来一次。', done: '这一站完成啦！', prize: '你得到了一张新的收藏卡！',
  review: '今天要复习的字，都在这里。', reviewDone: '今天的复习完成了，明天再来吧！', reviewNone: '今天没有要复习的，去学新本领吧！',
  rest: '你已经学了一会儿了，看看远处，让眼睛休息一下吧。', wrote: '写得真好！',
}
// 三年级起换一套：先自己试，再对答案；少念，多读
const UI3 = {
  fill: '看拼音和词语，补上这个字。', pinyin: '加红的字读什么？', sweep: '看拼音，把对应的字一个个点掉。',
  sheet: '先自己读一遍。拿不准的点一下，看看读音。', use: '哪个词放进去最合适？', watch: '看拼音，写汉字。想不起来就点小眼睛。', blind: '看拼音，写汉字。',
  poemRead: '先自己读，再听一听节奏。', story: '自己安静地读一遍，再回答问题。', talk: '先自己说一遍，再看看参考说法。',
  good: ['答对了！', '没错！'], bad: ['再想一想。', '看看提示，再试一次。'],
  review: '今天该复习的，都在这里。', rest: '学了一会儿了，看看远处，让眼睛休息一下吧。',
}
const GAP = [1, 3, 7, 15, 30]           // 第 n 次隔天答对后，过几天再考
const LIT = 2                           // 隔天还能答对，灯笼才亮
const TONES = ['第一声', '第二声', '第三声', '第四声']
const isHan = c => /[\u4e00-\u9fff]/.test(c)
const speakable = t => t && !/[a-zɑüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(t) ? t : ''
const bare = s => s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC')
const toneOf = s => ['\u0304', '\u0301', '\u030c', '\u0300'].findIndex(m => s.normalize('NFD').includes(m))

/** 把紧凑写法展开成对象；重复出现的多音字用「字+拼音」当编号。 */
function prepare(book) {
  const chars = [], letters = [], holes = [], uses = []
  book.quiet = +book.key[2] >= 3                      // 三年级起：少配音，不全文注音
  book.ui = { ...UI, ...(book.quiet && UI3), ...book.world.ui }
  const entries = s => (s || '').split(/ (?=[\u4e00-\u9fff]:)/).filter(Boolean).map(x => {
    const [c, py, word, pic = '', how = ''] = x.trim().split(':')
    return { c, py, word, pic, line: how && how[0] !== '=' ? how : book.quiet ? word : `${how ? how[1] : c}，${word}的${c}。` }
  })
  book.units.forEach((u, ui) => {
    u.lessons.forEach((l, li) => {
      l.chars = entries(l.zi).map(e => {
        Object.assign(e, { u: ui, l: li, id: 'z:' + e.c + (chars.some(x => x.c === e.c) ? e.py : '') })
        chars.push(e)
        return e
      })
      l.letters = (l.py || '').split(' ').filter(Boolean)
      for (const s of l.letters) letters.push({ s, u: ui, id: 'p:' + s })
      l.pins = (l.pin || '').split(' ').filter(Boolean).map(s => {
        const [ini, fin, py, c, pic] = s.split(':')
        return { ini, fin: bare(fin), tone: toneOf(fin), py, c, pic }
      })
      l.tones = (l.tone || '').split(' ').filter(Boolean).map((s, i) => ({ py: s.slice(0, -1), c: s.slice(-1), i }))
      l.uses = (l.ju || []).map(text => ({ text, word: text.match(/【(.+?)】/)?.[1], u: ui, l }))
      for (const x of l.uses) { x.id = 'w:' + x.word; uses.push(x) }
    })
    u.parts = (u.build || '').split(' ').filter(Boolean).map(s => ({ c: s[0], parts: s.slice(2).split('+') }))
    for (const p of u.poems ||= []) {
      p.gaps = p.holes.map(h => ({ poem: p, line: parseInt(h), c: h.replace(/^\d+/, '')[0], opts: [...h.replace(/^\d+/, '')], u: ui }))
      for (const g of p.gaps) g.id = `s:${p.name}:${g.line}${g.c}`
      holes.push(...p.gaps)
    }
  })
  // 写字表：一上的字都学过，只写字；其他册带上拼音和词语
  for (const u of book.units) u.pens = u.write.includes(':') ? entries(u.write) : [...u.write].map(c => chars.find(e => e.c === c) || { c })
  return { chars, letters, holes, uses }
}
const asked = (list = []) => list.flatMap(r => [r.voice || r.q, r.why])
const plain = s => s.replace(/[【】\[\]/]/g, '').replace(/\s+/g, '')
/** 招牌玩法里要念出来的句子（只有一二年级念）。 */
const spoken = {
  fam: g => g.list.map(s => { const [c, , t] = s.split('|'); return t.replace('□', c) }),
  line: g => g.list.map(plain), typo: g => g.list.map(s => fixed(s)), cut: g => g.list.map(plain),
  sort: g => g.items.map(s => s.split('|')[0]), duel: g => g.list.flatMap(s => s.split('|').slice(0, 2)),
  predict: g => [...g.parts.flatMap(p => [p.t, p.q, p.why]), g.end], quiz: g => asked(g.list), horse: g => asked(g.asks), race: g => asked(g.asks),
}
const fixed = s => { const [t, f] = s.split('|'); return t.replace(f[0], f[2]) }

/** 一册需要的全部配音。字母用 @ 开头，由构建脚本单独处理成平读的呼读音。 */
function voiceKeys(book, data) {
  const out = new Set(), w = book.world, loud = !book.quiet
  const add = (...a) => { for (const t of a.flat(9)) if (speakable(t)) out.add(t) }
  add(Object.values(book.ui), w.hello, w.boss, w.bossDone, w.end)
  for (const e of data.chars) add(e.line)
  for (const l of data.letters) out.add('@' + l.s)
  if (book.letters) { for (const l of Object.values(book.letters)) add(l[1]); TONES.forEach(t => add(t)) }
  for (const u of book.units) {
    add(u.tip.say)
    for (const p of u.poems) for (const [t, , mean] of p.lines) add(t, loud && mean)
    if (!loud) continue
    add(u.rule, u.pairs?.say, u.prize?.text, u.pens.map(e => e.line))
    for (const l of u.lessons) { for (const x of [...l.pins, ...l.tones]) add(x.c); add(asked(l.du)) }
    add(asked(u.rules))
    for (const g of u.games || []) add(g.say, spoken[g.type]?.(g))
    if (u.story) { for (const [t] of u.story.lines) add(t); for (const a of u.story.asks) add(a.q) }
    if (u.talk) add(u.talk.q, u.talk.sample)
  }
  return out
}

if (typeof globalThis !== 'undefined') globalThis.yuwen = { prepare, voiceKeys, bare, toneOf, isHan, plain, fixed }

// ---------- 二、页面 ----------

if (typeof document !== 'undefined') (() => {
  const data = prepare(book), world = book.world, UI = book.ui, quiet = book.quiet
  document.body.classList.add(book.key); document.title = `${book.title} · ${book.grade}`
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => [...root.querySelectorAll(s)]
  const app = $('#app')
  const shuffle = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a }
  const pick = a => a[Math.random() * a.length | 0]
  const pyOn = ui => ui > 0 || book.key !== 'yw1a'      // 只有一上第一单元还没学拼音
  const uniq = a => [...new Set(a)]
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const py = s => `<i class="py">${s}</i>`
  const ruby = (text, pinyin) => {
    if (!pinyin) return text
    const s = pinyin.split(' '); let i = 0
    return [...text].map(c => isHan(c) ? `<ruby>${c}<rt>${s[i++] || ''}</rt></ruby>` : c).join('')
  }

  // ----- 存档：所有册共用一份。同一个字在别册再出现，接着原来的复习进度走 -----
  const KEY = 'yuwen.v1'
  const blank = () => ({ items: {}, stars: {}, write: {}, seals: [], best: {}, met: {} })
  let state = blank()
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) } } catch {}
  if (typeof state.met !== 'object') state.met = {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { toast('浏览器不让存档，进度只在这次有效') } }
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5)

  /** 只记每题第一次的对错。没到复习日答对不加级，当天刷题刷不亮灯笼。 */
  function grade(id, ok) {
    if (!id) return
    const t = today(), it = state.items[id] ||= { b: 0, d: t }
    if (!ok) { it.b = 0; it.d = t + 1; it.x = (it.x || 0) + 1 }
    else if (it.d <= t) { it.b = Math.min(it.b + 1, GAP.length); it.d = t + GAP[it.b - 1]; if (it.b >= LIT) it.lit = 1 }
    save()
  }
  const lit = id => !!state.items[id]?.lit
  const known = new Map([...data.chars, ...data.letters, ...data.holes, ...data.uses].map(e => [e.id, e]))
  const due = () => Object.entries(state.items).filter(([id, it]) => known.has(id) && it.d <= today())
    .sort((a, b) => a[1].b - b[1].b || a[1].d - b[1].d).map(([id]) => id)

  // ----- 声音 -----
  const audio = new Audio()
  let turn = 0
  /** 依次念几句。返回 true 表示念完，false 表示被打断。 */
  function say(...lines) {
    const mine = ++turn, list = lines.flat().filter(Boolean)
    audio.pause()
    return new Promise(done => {
      (function next() {
        if (mine !== turn) return done(false)
        const text = list.shift()
        if (!text) return done(true)
        if (!voices[text]) { if (!quiet) console.warn('缺配音：' + text); return next() }
        audio.src = 'assets/yuwen/voice/' + voices[text]
        audio.onended = audio.onerror = next
        audio.play().catch(() => done(false))
      })()
    })
  }
  const hush = () => { turn++; audio.pause() }
  let ac
  function chime(ok) {
    try {
      ac ||= new AudioContext(); ac.resume()
      ;(ok ? [659, 880] : [330, 262]).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09
        o.type = 'triangle'; o.frequency.value = f
        g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .25)
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26)
      })
    } catch {}
  }
  let toastTimer
  function toast(text) {
    $('#toast').textContent = text
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').textContent = '', 2600)
  }

  // ----- 关卡外壳：一步一步往下走，答错的最后换个题型再来一次 -----
  const fox = `<span class="fox">${world.hat ? `<u>${world.hat}</u>` : ''}</span>`
  const foe = `<span class="ink">${world.foe || ''}</span>`
  let session = 0, stage, intro, prompt = []   // prompt：当前这题的说明和读音，重听时用
  const born = Date.now(); let rested = false
  async function play({ title, steps, boss, key, back = home, prize, finish }) {
    const mine = ++session
    intro = new Set()
    app.className = 'play' + (boss ? ' boss' : '')
    app.innerHTML = `<header class="bar"><button class="round" data-act="quit" aria-label="退出">✕</button>
      <div class="track" role="progressbar" aria-label="${title}"><i></i></div>
      <button class="round" data-act="replay" aria-label="再听一遍">🔊</button></header>
      ${boss ? `<div class="foe">${foe}<span class="hp"></span></div>` : ''}
      <div id="stage"></div><div class="guide">${fox}<p id="bubble"></p></div>`
    stage = $('#stage')
    $('[data-act=quit]').onclick = () => { session++; hush(); back() }
    $('[data-act=replay]').onclick = () => say(prompt)
    scrollTo(0, 0)
    const missed = []
    let right = 0, total = 0
    const hp = steps.length - 1   // 第一步是开场白
    const run = async (step, i, n) => {
      $('.track i').style.width = 100 * i / n + '%'
      if (boss) $('.hp').textContent = (world.hp || '⚫').repeat(Math.max(0, hp - right))
      const ok = await step.go()
      if (mine !== session) return
      if (ok == null) return          // null 不计分；小数是一步里答对的比例
      total++; right += +ok; if (ok < 1 && step.again) missed.push(step.again)
      if (boss && ok) { $('.foe').classList.add('hit'); setTimeout(() => $('.foe')?.classList.remove('hit'), 450); $('.ink').style.scale = 1 - .6 * right / hp }
    }
    for (let i = 0; i < steps.length; i++) { await run(steps[i], i, steps.length); if (mine !== session) return }
    const stars = !total || right / total >= .9 ? 3 : right / total >= .7 ? 2 : 1
    if (missed.length) {
      bubble(UI.again); await say(UI.again)
      for (const m of missed.slice(0, 4)) { await run(m(), 1, 1); if (mine !== session) return }
    }
    if (key) { state.stars[key] = Math.max(state.stars[key] || 0, stars); save() }
    finish?.()
    party(stars, boss ? world.bossDone : key ? UI.done : UI.reviewDone, back, prize)
  }
  const prizeCard = p => `<div class="prize"><i class="pic">${p.icon}</i><b>${p.name}</b><p>${p.text}</p></div>`
  function party(stars, text, back, prize) {
    session++
    const restNow = !rested && Date.now() - born > 9e5
    stage.innerHTML = `<div class="party"><div class="stars">${'⭐'.repeat(stars)}<s>${'⭐'.repeat(3 - stars)}</s></div>
      <h2>${text}</h2>${prize ? `<p>${UI.prize}</p>${prizeCard(prize)}` : ''}${restNow ? `<p>${UI.rest}</p>` : ''}<button class="big" data-act="ok">好的 →</button></div>
      <div class="confetti">${Array.from({ length: 18 }, (_, i) => `<i style="left:${i * 5.6}%;animation-delay:${i % 6 * .15}s">${[...world.confetti || '🌸🏮✨🍃'][i % 4]}</i>`).join('')}</div>`
    $('.track i').style.width = '100%'
    $('.foe')?.remove(); bubble('')
    chime(true); say(text, prize && !quiet && [UI.prize, prize.text], restNow && UI.rest); rested ||= restNow
    $('[data-act=ok]').onclick = () => { hush(); back() }
  }
  const bubble = t => { const b = $('#bubble'); if (b) { b.textContent = t; b.parentElement.classList.toggle('quiet', !t) } }
  /** 同一种玩法的说明只在第一次念，后面直接出题。 */
  function lead(text, ...rest) {
    bubble(text)
    const first = !intro.has(text); intro.add(text)
    prompt = [text, ...rest]
    return say(first && text, ...rest)
  }

  // ----- 玩法一：选一选 -----
  function ask({ id, lead: text, voice, show = '', opts, theme = 'skin', why, note }) {
    return new Promise(done => {
      stage.innerHTML = `<div class="show">${show}</div><div class="opts ${theme}">${opts.map((o, i) =>
        `<button data-i="${i}" style="--n:${i}">${o.html}</button>`).join('')}</div><p class="why"></p>`
      lead(text, voice)
      let first = true, over = false
      $$('.opts button', stage).forEach(b => b.onclick = async () => {
        if (over) return
        const o = opts[b.dataset.i]
        if (!o.ok) {
          if (first) grade(id, false)
          first = false
          b.classList.add('no'); b.disabled = true; chime(false)
          $('.why', stage).textContent = why || ''
          say(pick(UI.bad), speakable(why) || voice)
          const rest = $$('.opts button:not(:disabled)', stage)
          if (rest.length <= 2) rest.find(x => opts[x.dataset.i].ok).classList.add('hint')
          return
        }
        over = true
        if (first) grade(id, true)
        b.classList.add('yes'); chime(true)
        if (note) $('.why', stage).innerHTML = note
        if (quiet && note?.length > 14) await more()      // 有讲解的，看完自己点继续
        else { if (!quiet) await Promise.race([say(pick(UI.good)), wait(1500)]); await wait(quiet ? 650 : 350) }
        done(first)
      })
    })
  }
  const more = () => new Promise(go => {
    const b = document.createElement('button')
    b.className = 'big'; b.dataset.p = 'ok'; b.textContent = '继续 →'; b.onclick = go
    stage.append(b); b.scrollIntoView({ block: 'nearest' })
  })
  const options = (right, wrong, html = x => x) => shuffle([right, ...wrong].map((x, i) => ({ html: html(x), ok: !i })))
  const skin = () => 'skin ' + pick(world.skins)
  const txt = t => `<b class="txt">${/[a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜ]/i.test(t) && !/[\u4e00-\u9fff]/.test(t) ? py(t) : t}</b>`
  const long = list => list.some(t => t.length > 4) ? 'wide' : skin()
  const han = c => `<b class="han">${c}</b>`

  /** 干扰字：先挑形近字，再挑同一课和前面学过的字。 */
  function lures(e, n = 3) {
    const pool = data.chars.filter(x => x.u <= e.u && x.c !== e.c)
    const near = (book.looks || []).filter(s => s.includes(e.c)).flatMap(s => [...s])
      .filter(c => c !== e.c && (quiet || pool.some(x => x.c === c)))
    if (quiet) near.push(...pool.filter(x => bare(x.py) === bare(e.py)).map(x => x.c))   // 同音字最容易写错
    const same = pool.filter(x => x.u === e.u && x.l === e.l).map(x => x.c)
    return uniq([...shuffle(uniq(near)).slice(0, 2), ...shuffle(same), ...shuffle(pool.map(x => x.c))]).slice(0, n)
  }
  const step = (go, again) => ({ go, again })
  /** 开场白：念完就往下走，不计分。 */
  const opening = (text, html) => step(async () => {
    stage.innerHTML = `<div class="party">${html}</div>`
    await Promise.race([lead(text), wait(6000)])
    return null
  })
  const qListen = e => step(() => ask({
    id: e.id, lead: UI.listen, voice: e.line, show: `<button class="ear">👂</button>`,
    opts: options(e.c, lures(e), han), theme: skin(), note: `${e.c} ${py(e.py)}　${e.word}`,
  }), () => qFill(e))
  const cloze = e => `${e.pic ? `<span class="pic">${e.pic}</span>` : ''}<span class="word">${e.word.replaceAll(e.c, `<ruby class="gap">□<rt>${pyOn(e.u) ? e.py : ''}</rt></ruby>`)}</span>`
  const qFill = e => step(() => ask({
      id: e.id, lead: UI.fill, voice: quiet ? '' : e.line, show: cloze(e),
      opts: options(e.c, lures(e), han), theme: skin(), note: e.word,
    }), () => quiet ? qPinyin(e) : qListen(e))
  const mark = e => e.word.replaceAll(e.c, `<em>${e.c}</em>`)
  const qPinyin = e => step(() => {
    const base = bare(e.py), marks = '\u0304\u0301\u030c\u0300'
    const at = e.py.normalize('NFD').search(/[\u0304\u0301\u030c\u0300]/)
    const raw = e.py.normalize('NFD')
    const twist = at < 0 ? [] : [...marks].map(m => (raw.slice(0, at) + m + raw.slice(at + 1)).normalize('NFC')).filter(x => x !== e.py)
    const far = shuffle(data.chars.filter(x => bare(x.py) !== base).map(x => x.py))
      .sort((a, b) => quiet ? (b[0] === e.py[0]) - (a[0] === e.py[0]) : 0)              // 高年级挑声母相同的来干扰
    return ask({
      id: e.id, lead: UI.pinyin, voice: '', show: `<span class="word">${mark(e)}</span>`,
      opts: options(e.py, uniq([...shuffle(twist).slice(0, 1), ...far]).slice(0, 3), py), theme: skin(), note: `${e.c} ${py(e.py)}`,
    }).then(ok => (say(e.line), ok))
  }, () => quiet ? qFill(e) : qListen(e))
  const qLetter = l => step(() => {
    const pool = data.letters.filter(x => x.u <= l.u && x.s !== l.s && !(clash[l.s] || '').split(' ').includes(x.s)).map(x => x.s)
    const near = book.alike.filter(s => s.split(' ').includes(l.s)).flatMap(s => s.split(' ')).filter(s => pool.includes(s))
    return ask({
      id: l.id, lead: UI.letter, voice: '@' + l.s, show: '<button class="ear">👂</button>',
      opts: options(l.s, uniq([...shuffle(uniq(near)), ...shuffle(pool)]).slice(0, 3), py), theme: skin(),
    })
  }, () => qLetter(l))
  // y 和 i、w 和 u 读音相同，听音题里不能同时出现
  const clash = { y: 'i', i: 'y', w: 'u', u: 'w' }
  const qHole = h => step(() => {
    const [text, pinyin, mean] = h.poem.lines[h.line]
    const at = text.indexOf(h.c), syl = pinyin.split(' ')
    let k = 0
    const html = [...text].map((c, i) => isHan(c) ? `<ruby${i === at ? ' class="gap"' : ''}>${i === at ? '□' : c}<rt>${syl[k++]}</rt></ruby>` : c).join('')
    return ask({
      id: h.id, lead: UI.poemHole, voice: '', show: `<small>${h.poem.name}</small><span class="verse">${html}</span>`,
      opts: options(h.c, h.opts.slice(1), han), theme: skin(), note: mean,
    }).then(ok => (say(text), ok))
  }, () => qHole(h))
  const qRule = r => step(() => ask({
    lead: r.lead || '', voice: [r.voice || speakable(r.q), r.key && '@' + r.key], show: `${r.show || ''}<span class="quiz">${r.q}</span>`,
    opts: options(r.o[0], r.o.slice(1), txt), why: r.why, note: r.why, theme: long(r.o),
  }), () => qRule(r))
  /** 词语放进句子里。选项优先用同一课的词。 */
  const qUse = x => step(() => {
    const others = uniq([...x.l.uses, ...shuffle(data.uses.filter(y => y.u === x.u))].map(y => y.word)).filter(w => w !== x.word)
    return ask({
      id: x.id, lead: UI.use, voice: '', show: `<span class="quiz">${x.text.replace(/【.+?】/, '<em class="blank">　　</em>')}</span>`,
      opts: options(x.word, others.slice(0, 3), txt), theme: 'words', note: x.text.replace(/[【】]/g, ''),
    })
  }, () => qUse(x))
  const question = id => {
    const e = known.get(id)
    if (id[0] === 'p') return qLetter(e)
    if (id[0] === 's') return qHole(e)
    if (id[0] === 'w') return qUse(e)
    return pick([...(quiet ? [] : [qListen]), qFill, ...(pyOn(e.u) ? [qPinyin] : [])])(e)
  }

  const shake = b => { chime(false); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500) }

  // ----- 玩法二：连一连 -----
  const qPairs = (text, rows) => step(() => new Promise(done => {
    const side = k => shuffle(rows.map((r, i) => `<button data-k="${i}" data-s="${k}">${r[k]}</button>`)).join('')
    stage.innerHTML = `<div class="pairs"><div>${side(0)}</div><div>${side(1)}</div></div>`
    lead(text)
    let on = null, left = rows.length
    const wrong = new Set()
    $$('.pairs button', stage).forEach(b => b.onclick = async () => {
      if (b.classList.contains('ok')) return
      const row = rows[b.dataset.k]
      if (!on || on.dataset.s === b.dataset.s) {
        on?.classList.remove('on'); on = b; b.classList.add('on')
        if (b.dataset.s === '0' && row[3]) say(row[3])
        return
      }
      const a = on; on = null; a.classList.remove('on')
      if (a.dataset.k !== b.dataset.k) {
        wrong.add(a.dataset.k).add(b.dataset.k)
        shake(a); shake(b)
        return
      }
      a.classList.add('ok'); b.classList.add('ok'); chime(true)
      grade(row[2], !wrong.has(a.dataset.k))
      if (row[3]) say(row[3])
      if (!--left) { await wait(quiet ? 700 : 1300); done(1 - wrong.size / rows.length) }
    })
  }))

  // ----- 玩法三：按顺序点 -----
  const qOrder = (text, lines, after, look = '') => step(() => new Promise(done => {
    stage.innerHTML = `<ol class="slots ${look}">${lines.map(() => '<li></li>').join('')}</ol>
      <div class="tiles ${look}">${shuffle(lines.map((t, i) => `<button data-i="${i}">${t}</button>`)).join('')}</div>`
    lead(text)
    let at = 0, miss = 0
    $$('.tiles button', stage).forEach(b => b.onclick = async () => {
      // 内容相同的句子可以互换，按文字比，不按编号比
      if (lines[b.dataset.i] !== lines[at]) { miss++; return shake(b) }
      $$('.slots li', stage)[at].innerHTML = b.innerHTML
      b.remove(); chime(true); after?.(at)
      if (++at === lines.length) { await wait(quiet ? 900 : 1400); done(Math.max(0, 1 - miss / lines.length)) }
    })
  }))

  // ----- 玩法四：拼音小火车、偏旁工坊（都是把零件放进空格） -----
  function assemble({ id, text, voice, show, racks, answer, loose, result }) {
    return new Promise(done => {
      stage.innerHTML = `<div class="show">${show}</div><div class="cars">${answer.map(() => '<span></span>').join('<u>+</u>')}<u>=</u><span class="sum">?</span></div>
        <div class="racks">${racks.map((r, k) => `<div data-r="${k}">${r.map(x => `<button data-v="${x}">${x}</button>`).join('')}</div>`).join('')}</div>`
      lead(text, voice)
      const cars = $$('.cars span:not(.sum)', stage), got = Array(answer.length).fill(null)
      let clean = true, busy = false
      const put = async (b, k) => {
        if (got[k]) got[k].classList.remove('used')
        got[k] = b; b.classList.add('used'); cars[k].innerHTML = b.innerHTML
        if (got.includes(null)) return
        busy = true
        const v = got.map(x => x.dataset.v)
        const ok = loose ? [...v].sort().join() === [...answer].sort().join() : v.join() === answer.join()
        if (ok) {
          if (clean) grade(id, true)
          chime(true); $('.sum', stage).innerHTML = result; $('.cars', stage).classList.add('yes')
          await Promise.race([say(voice), wait(2200)]); await wait(500)
          return done(clean)
        }
        if (clean) grade(id, false)
        clean = false; chime(false); say(pick(UI.bad), voice)
        $('.cars', stage).classList.add('no'); await wait(600); $('.cars', stage)?.classList.remove('no')
        got.forEach((x, i) => { if (loose || x.dataset.v !== answer[i]) { x.classList.remove('used'); got[i] = null; cars[i].innerHTML = '' } })
        busy = false
      }
      $$('.racks button', stage).forEach(b => b.onclick = () => {
        if (busy || b.classList.contains('used')) return
        const k = loose ? got.indexOf(null) : +b.parentElement.dataset.r
        if (k >= 0) put(b, k)
      })
    })
  }
  const MARK = ['ˉ', 'ˊ', 'ˇ', 'ˋ']
  const qTrain = (p, u) => step(() => {
    const seen = data.letters.filter(x => x.u <= u).map(x => x.s)
    const isIni = s => /^([bpmfdtnlgkhjqxrzcsyw]|[zcs]h)$/.test(s)
    const rack = (right, pool, n) => shuffle([right, ...shuffle(pool.filter(x => x !== right)).slice(0, n - 1)])
    return assemble({
      text: UI.train, voice: p.c, show: `<span class="pic">${p.pic}</span>`,
      racks: [rack(p.ini, seen.filter(isIni), 4), rack(p.fin, seen.filter(x => !isIni(x)), 4), MARK],
      answer: [p.ini, p.fin, MARK[p.tone]], result: `${py(p.py)}<b class="han">${p.c}</b>`,
    })
  }, () => qTrain(p, u))
  const qBuild = (b, u) => step(() => {
    const e = data.chars.find(x => x.c === b.c)
    const spare = uniq(u.parts.flatMap(x => x.parts)).filter(x => !b.parts.includes(x))
    return assemble({
      id: e.id, text: UI.build, voice: e.line, loose: true, answer: b.parts,
      show: `${e.pic ? `<span class="pic">${e.pic}</span>` : ''}<span class="word">${e.word.replace(e.c, '□')}　${py(e.py)}</span>`,
      racks: [shuffle([...b.parts, ...shuffle(spare).slice(0, 3)])], result: han(b.c),
    })
  }, () => qListen(data.chars.find(x => x.c === b.c)))
  const qTone = t => step(() => ask({
    lead: UI.tone, voice: t.c, show: '<button class="ear">👂</button>', theme: 'tones',
    opts: TONES.map((name, i) => ({ html: `<b>${MARK[i]}</b><small>${name}</small>`, ok: i === t.i })), note: `${py(t.py)} ${t.c}`,
  }), () => qTone(t))

  // ----- 玩法五：一板清。听到（或看到拼音）哪个，就点掉哪个 -----
  const sweep = list => step(() => new Promise(done => {
    const extra = lures(list[0], 12).filter(c => !list.some(e => e.c === c)).slice(0, 2)
    const order = shuffle(list), board = shuffle([...list.map(e => e.c), ...extra])
    stage.innerHTML = `<div class="show cue"></div><div class="board">${board.map((c, i) => `<button data-c="${c}" style="--n:${i}">${han(c)}</button>`).join('')}</div><p class="why"></p>`
    let at = 0, miss = 0, right = 0
    const cue = () => {
      $('.cue', stage).innerHTML = quiet ? cloze(order[at]) : '<button class="ear">👂</button>'
      lead(UI.sweep, quiet ? '' : order[at].line)
    }
    $$('.board button', stage).forEach(b => b.onclick = async () => {
      const e = order[at]
      if (!e) return
      if (b.dataset.c !== e.c) {
        if (!miss++) grade(e.id, false)
        if (miss > 1) $(`.board [data-c="${e.c}"]`, stage).classList.add('hint')
        shake(b); if (!quiet) say(e.line)
        return
      }
      if (!miss) { grade(e.id, true); right++ }
      miss = 0; b.className = 'gone'; b.disabled = true; chime(true)
      $('.why', stage).innerHTML = `${e.c} ${py(e.py)}　${e.word}`
      if (++at < order.length) return cue()
      await wait(700); done(right / order.length)
    })
    cue()
  }))
  /** 高年级先自测：拿不准的点开看读音。 */
  const sheet = list => step(() => new Promise(done => {
    stage.innerHTML = `<div class="sheet">${list.map((e, i) => `<button data-i="${i}">${py(e.py)}<span class="word">${mark(e)}</span></button>`).join('')}</div><button class="big" data-p="ok">都会读了 →</button>`
    $$('.sheet button', stage).forEach(b => b.onclick = () => { b.classList.add('open'); say(list[b.dataset.i].line) })
    $('[data-p=ok]', stage).onclick = () => { hush(); done(null) }
    lead(UI.sheet)
  }))

  // ----- 招牌玩法：每册在 units[].games 里挑着用，写法见 编写说明.md -----
  const cut = s => s.split('|')
  /** 分一分：把卡片放进对的筐。curve 是同一套，只是不打乱、每对一个就在图上画一个点。 */
  const qSort = g => step(() => new Promise(done => {
    const curve = g.type === 'curve', items = curve ? g.items.map(cut) : shuffle(g.items.map(cut)).slice(0, 10)
    let at = 0, right = 0, miss = 0
    const top = g.bins.length - 1, dots = []
    stage.innerHTML = `${curve ? '<svg class="chart" viewBox="0 0 100 34"><path/></svg>' : ''}<p class="now"></p>
      <div class="bins">${g.bins.map((b, i) => `<button data-b="${i}"><b>${b}</b><span></span></button>`).join('')}</div><p class="why"></p>`
    const draw = () => {
      const t = items[at][0]
      $('.now', stage).innerHTML = `${txt(t)}<small>${at + 1} / ${items.length}</small>`
      lead(g.say, quiet ? '' : t)
    }
    $$('.bins button', stage).forEach(b => b.onclick = async () => {
      const [t, bin, why] = items[at] || []
      if (!t) return
      if (b.dataset.b !== bin) { miss++; shake(b); $('.why', stage).textContent = why || ''; return }
      if (!miss) right++
      miss = 0; chime(true); $('.why', stage).textContent = why || ''
      if (curve) {
        dots.push([(at + .5) * 100 / items.length, 29 - bin * 24 / top])
        $('.chart', stage).innerHTML = `<path d="M${dots.map(d => d.join(' ')).join('L')}"/>${dots.map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="1.7"/>`).join('')}`
      } else $('span', b).insertAdjacentHTML('beforeend', `<i>${t}</i>`)
      if (++at < items.length) return draw()
      $('.now', stage).textContent = '✓'
      if (why) await more(); else await wait(900)
      done(right / items.length)
    })
    draw()
  }))
  /** 啄木鸟：先找出错字，再换上对的。 */
  const qTypo = (g, s) => step(async () => {
    const [text, fix] = cut(s), [right, ...others] = fix.slice(2)
    let miss = 0
    await new Promise(go => {
      stage.innerHTML = `<p class="verse hunt">${[...text].map(c => isHan(c) ? `<button>${c}</button>` : c).join('')}</p>`
      lead(g.say)
      $$('.hunt button', stage).forEach(b => b.onclick = () => b.textContent === fix[0] ? (chime(true), go()) : (miss++, shake(b)))
    })
    return await ask({
      id: known.has('z:' + right) ? 'z:' + right : '', lead: UI.fix, voice: '', show: `<span class="verse">${text.replace(fix[0], '<em class="gap">□</em>')}</span>`,
      opts: options(right, [fix[0], ...others].slice(0, 3), han), theme: skin(), note: fixed(s),
    }) && miss < 2
  }, () => qTypo(g, s))
  /** 压缩机：把多余的部分点掉，剩下的话还通顺。 */
  const qTrim = (g, s) => step(() => new Promise(done => {
    const parts = s.match(/\[[^\]]+\]|[^\[\]\s]+/g)
    stage.innerHTML = `<p class="verse trim">${parts.map(t => `<button ${t[0] === '[' ? 'data-x' : ''}>${plain(t)}</button>`).join('')}</p><p class="why"></p>`
    let left = $$('[data-x]', stage).length, miss = 0
    const tell = () => $('.why', stage).textContent = left ? `还有 ${left} 处可以去掉` : '这就是句子的主干！'
    $$('.trim button', stage).forEach(b => b.onclick = async () => {
      if (!('x' in b.dataset)) { miss++; return shake(b) }
      b.disabled = true; b.classList.add('cut'); chime(true); left--; tell()
      if (!left) { await wait(1600); done(Math.max(0, 1 - miss / 3)) }
    })
    lead(g.say); tell()
  }), () => qTrim(g, s))
  /** 停一停：在字缝里点出停顿，练朗读节奏和文言断句。 */
  const qCut = (g, s) => step(() => new Promise(done => {
    let html = '', prev = '', slash = false
    for (const c of s) {
      if (c === '/') { slash = true; continue }
      if (isHan(prev) && isHan(c)) html += `<button ${slash ? 'data-x' : ''} aria-label="在这里停顿"></button>`
      html += c; prev = c; slash = false
    }
    stage.innerHTML = `<p class="verse slit">${html}</p><p class="why"></p>`
    let left = $$('[data-x]', stage).length, miss = 0
    const all = left, tell = () => $('.why', stage).textContent = left ? `还要停 ${left} 处` : '读一读，是不是更清楚了？'
    $$('.slit button', stage).forEach(b => b.onclick = async () => {
      if (!('x' in b.dataset)) { miss++; return shake(b) }
      b.disabled = true; b.classList.add('on'); chime(true); left--; tell()
      if (!left) { await Promise.race([say(plain(s)), wait(quiet ? 1500 : 6000)]); await wait(500); done(Math.max(0, 1 - miss / all)) }
    })
    lead(g.say); tell()
  }), () => qCut(g, s))
  const tale = (title, list) => `<div class="tale"><h2>${title}</h2>${list.map(t => `<p>${t}</p>`).join('')}</div>`
  const page = (html, label = '继续 →') => step(() => new Promise(done => {   // 只看不答的一页
    stage.innerHTML = html + `<button class="big" data-p="ok">${label}</button>`
    $('[data-p=ok]', stage).onclick = () => { hush(); done(null) }
  }))
  /** 边读边猜：读一段，根据线索猜后面，再往下读。 */
  const predict = g => [...g.parts.map((p, i) => step(() => ask({
    lead: g.say, voice: quiet ? '' : [p.t, p.q], show: `${tale(g.title, g.parts.slice(0, i + 1).map(x => x.t))}<span class="quiz">🔮 ${p.q}</span>`,
    opts: options(p.o[0], p.o.slice(1), txt), theme: 'wide', why: p.why, note: p.why,
  }))), page(tale(g.title, [...g.parts.map(p => p.t), g.end]), '读完了 →')]
  /** 快读：计时读完，再合上文章答题。 */
  const race = g => step(() => new Promise(done => {
    const n = [...g.text.join('')].filter(isHan).length, id = book.key + g.title, best = state.best[id]
    stage.innerHTML = `<div class="tale"><h2>⏱️ ${g.title}</h2><p>全文 ${n} 字${best ? `，你的最快纪录是每分钟 ${best} 字` : ''}。</p><p>开始以后，眼睛一直往前走，不出声、不回头。读完再答题，文章就看不到了。</p></div><button class="big" data-p="ok">开始</button>`
    lead(g.say)
    $('[data-p=ok]', stage).onclick = () => {
      const t0 = Date.now()
      stage.innerHTML = tale(g.title, g.text) + '<button class="big" data-p="ok">读完了</button>'
      scrollTo(0, 0)
      $('[data-p=ok]', stage).onclick = () => {
        const v = Math.round(n / Math.max(Date.now() - t0, 1) * 6e4), real = v < 1200
        if (real) { state.best[id] = Math.max(best || 0, v); save() }
        stage.innerHTML = `<div class="party"><span class="pic">⏱️</span><h2>${real ? `每分钟 ${v} 字` : '太快啦，像是没有读完'}</h2><p>${real && v >= 300 ? '达到了高年级默读的要求。' : '高年级默读的要求是每分钟 300 字左右，读懂更重要。'}</p></div><button class="big" data-p="ok">去答题 →</button>`
        $('[data-p=ok]', stage).onclick = () => done(null)
      }
    }
  }))
  /** 习作拼盘：每一步选一句，拼成一段，再照着写自己的。 */
  const craft = g => step(() => new Promise(done => {
    const got = []
    const draw = () => {
      const s = g.slots[got.length]
      stage.innerHTML = `<div class="tale"><h2>🖊️ ${g.title}</h2><p>${got.join('') || '……'}</p></div>` + (s
        ? `<p class="quiz">${s.q}</p><div class="opts words">${shuffle(s.o).map(t => `<button>${txt(t)}</button>`).join('')}</div>`
        : `<p class="sample">${g.tip}</p><div class="flip"><button class="round" data-p="redo" aria-label="重新拼一段">↺</button><button class="big" data-p="ok">我写好了 →</button></div>`)
      $$('.opts button', stage).forEach(b => b.onclick = () => { chime(true); got.push(b.textContent); draw() })
      if (!s) { $('[data-p=redo]', stage).onclick = () => { got.length = 0; draw() }; $('[data-p=ok]', stage).onclick = () => done(null) }
    }
    lead(UI.craft); draw()
  }))
  /** 田忌赛马：同等级都差一点，靠出场顺序赢两局。 */
  const horse = g => step(() => new Promise(done => {
    const NAME = ['下等马', '中等马', '上等马'], theirs = shuffle([0, 1, 2])
    let tries = 0
    const draw = () => {
      const mine = []
      stage.innerHTML = `<div class="horse">${theirs.map((t, i) => `<div><b>第${CN[i]}场</b><span>🐎 ${NAME[t]}</span><u>对</u><span class="me">?</span></div>`).join('')}</div>
        <div class="tiles">${NAME.map((n, i) => `<button data-h="${i}">🐴 我的${n}</button>`).join('')}</div><p class="why">每一等的马，你的都比对方的慢一点点。</p>`
      $$('[data-h]', stage).forEach(b => b.onclick = async () => {
        $$('.me', stage)[mine.length].textContent = '🐴 ' + NAME[b.dataset.h]
        mine.push(+b.dataset.h); b.disabled = true; chime(true)
        if (mine.length < 3) return
        tries++
        const wins = mine.map((m, i) => m > theirs[i]), n = wins.filter(Boolean).length
        $$('.horse>div', stage).forEach((d, i) => d.classList.add(wins[i] ? 'win' : 'lose'))
        $('.why', stage).textContent = n > 1 ? `赢了 ${n} 场！没换马，只换了顺序，就赢了。` : `只赢了 ${n} 场。换个顺序再试试：用最弱的去对最强的。`
        chime(n > 1); await more()
        n > 1 ? done(tries < 3 ? 1 : .7) : draw()
      })
    }
    lead(g.say); draw()
  }))
  /** 查字典：zi 用音序查，list 用部首查（字|部首|剩几画|词语）。 */
  const seek = g => g.zi
    ? shuffle([...g.zi]).slice(0, 4).flatMap(c => {
      const e = data.chars.find(x => x.c === c), syl = bare(e.py), big = syl[0].toUpperCase(), show = `<span class="word">${mark(e)}</span>${py(e.py)}`
      const near = uniq(shuffle(data.chars).map(x => bare(x.py)).filter(x => x !== syl)).sort((a, b) => (b[0] === syl[0]) - (a[0] === syl[0]))
      return [step(() => ask({ lead: UI.seekA, voice: e.line, show, opts: options(big, shuffle([...'ABCDEFGHJKLMNPQRSTWXYZ'].filter(x => x !== big)).slice(0, 3), txt), theme: skin() })),
        step(() => ask({ lead: UI.seekB, voice: '', show: `<b class="letter">${big}</b>${show}`, opts: options(syl, near.slice(0, 3), py), theme: skin(), note: `📖 ${big} → ${syl} → ${c}　${e.word}` }))]
    })
    : shuffle(g.list.map(cut)).slice(0, 4).flatMap(([c, bu, n, word]) => {
      const show = `<b class="han big-han">${c}</b><small>${word}</small>`, others = uniq([...shuffle(g.list.map(x => cut(x)[1])), ...'氵木口艹亻扌']).filter(x => x !== bu)
      return [step(() => ask({ lead: UI.seekC, voice: '', show, opts: options(bu, others.slice(0, 3), han), theme: skin() })),
        step(() => ask({ lead: UI.seekD, voice: '', show, opts: options(n, [+n + 1, +n - 1 || 5, +n + 2].map(String), txt), theme: skin(), note: `📖 ${bu}部，再数 ${n} 画，就找到「${c}」` }))]
    })
  /** 字族树：同一个声旁，换个形旁就是另一个字。 */
  const family = g => {
    const rows = g.list.map(cut), grown = []
    return shuffle(rows).slice(0, 6).map(([c, part, text]) => step(() => ask({
      id: known.has('z:' + c) ? 'z:' + c : '', lead: g.say, voice: quiet ? '' : text.replace('□', c),
      show: `<div class="tree"><b class="han">${g.root}</b>${grown.map(x => `<i>${x}</i>`).join('')}</div><span class="quiz">${text.replace('□', `<em class="gap">□</em>`)}</span>`,
      opts: options(part, uniq(shuffle(rows.map(r => r[1]))).filter(x => x !== part).slice(0, 3), han), theme: skin(), note: text.replace('□', `<em>${c}</em>`),
    }).then(ok => (grown.push(c), ok))))
  }
  const five = a => shuffle(a).slice(0, 5)
  const GAMES = {
    pairs: g => { const l = shuffle(g.list).slice(0, 10), n = l.length > 6 ? Math.ceil(l.length / 2) : l.length; return [l.slice(0, n), l.slice(n)].filter(a => a.length).map(a => qPairs(g.say, a.map(s => cut(s).map(txt)))) },
    order: g => [qOrder(g.say, g.lines, null, g.look)], line: g => five(g.list).map(s => qOrder(g.say, s.split(' '), null, 'inline')),
    sort: g => [qSort(g)], curve: g => [qSort(g)], typo: g => five(g.list).map(s => qTypo(g, s)), trim: g => five(g.list).map(s => qTrim(g, s)), cut: g => five(g.list).map(s => qCut(g, s)),
    predict, race: g => [race(g), ...g.asks.map(qRule)], horse: g => [horse(g), ...(g.asks || []).map(qRule)], seek, fam: family, quiz: g => shuffle(g.list).slice(0, 8).map(r => qRule({ lead: g.say, ...r })),
    duel: g => { const l = g.list.map(cut); return shuffle(l).slice(0, 6).map(([a, b, from]) => step(() => ask({ lead: g.say, voice: quiet ? '' : a, show: `<small>${from || ''}</small><span class="verse">${a}</span>`, opts: options(b, shuffle(l.map(x => x[1]).filter(x => x !== b)).slice(0, 3), txt), theme: 'wide' }).then(ok => (say(a, b), ok)))) },
  }

  // ----- 精讲卡片 -----
  const cards = list => step(() => new Promise(done => {
    let i = 0
    const draw = () => {
      const c = list[i]
      stage.innerHTML = `<div class="card">${c.html}</div><div class="flip"><button class="round" data-d="-1" ${i ? '' : 'disabled'} aria-label="上一张">←</button>
        <span>${i + 1} / ${list.length}</span><button class="big" data-d="1">${i + 1 < list.length ? '下一张 →' : '学会了 →'}</button></div>`
      $('.card', stage).onclick = () => say(c.voice)
      $$('.flip button', stage).forEach(b => b.onclick = () => { i += +b.dataset.d; i < list.length ? draw() : (hush(), done(null)) })
      lead(UI.cards, c.voice)
    }
    draw()
  }))
  const zCard = e => ({ voice: e.line, html: `<span class="pic">${e.pic}</span>${py(e.py)}<b class="han">${e.c}</b><span class="word">${e.word}</span>` })
  const lCard = l => ({ voice: ['@' + l.s, book.letters[l.s][1], '@' + l.s], html: `<b class="letter">${py(l.s)}</b><span class="say">${book.letters[l.s][1]}</span>` })
  const tipCard = t => ({ voice: t.say, html: `<h2>📜 ${t.title}</h2><ul>${t.rows.map(r => `<li>${r}</li>`).join('')}</ul>` })

  // ----- 写字 -----
  const qWrite = e => step(() => new Promise(done => {
    stage.innerHTML = `${e.word ? `<div class="show pen">${cloze(e)}</div>` : ''}<div class="grid"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0H100V100H0ZM50 0V100M0 50H100"/></svg><div id="pen"></div></div>
      <div class="flip"><button class="round" data-w="watch" aria-label="看笔顺">👀</button><button class="big" data-w="go">我来写 ✍️</button></div>`
    const size = $('.grid', stage).clientWidth
    const w = HanziWriter.create('pen', e.c, {
      width: size, height: size, padding: size * .06, charDataLoader: (x, ok) => ok(strokes[x]), showCharacter: !quiet, showOutline: !quiet,
      strokeColor: '#25304a', radicalColor: '#25304a', outlineColor: '#e6d9c3', drawingColor: '#c5382b', drawingWidth: 22,
      strokeAnimationSpeed: quiet ? 1.4 : .8, delayBetweenStrokes: quiet ? 180 : 350, highlightColor: '#f0a92e',
    })
    const go = $('[data-w=go]', stage), start = quiet ? 1 : 0
    let round = start                                   // 0 描红，1 不看样子写。高年级直接看拼音写
    const watch = () => { w.cancelQuiz(); w.showOutline(); w.animateCharacter(); go.disabled = false; go.textContent = '我来写 ✍️'; round = start }
    const quiz = () => {
      go.disabled = true
      bubble(round ? UI.blind : UI.trace); say(!quiet && (round ? UI.blind : UI.trace))
      if (round) { w.hideCharacter(); w.hideOutline() } else w.showOutline()
      w.quiz({
        leniency: 1.25, showHintAfterMisses: round ? 2 : 1,
        onCorrectStroke: () => chime(true), onMistake: () => chime(false),
        onComplete: async () => {
          go.disabled = false
          if (!round) { round = 1; go.textContent = '不看样子写 ✨'; say(UI.wrote); return }
          state.write[e.c] = 1; save()
          await Promise.race([quiet ? wait(700) : say(UI.wrote), wait(1800)]); done(null)
        },
      })
    }
    $('[data-w=watch]', stage).onclick = watch
    go.onclick = quiz
    lead(UI.watch, e.line); quiet ? quiz() : w.animateCharacter()
  }))

  // ----- 诗词 -----
  const verses = p => p.lines.map(([t, s, m], i) => `<button data-i="${i}"><span class="verse">${ruby(t, s)}</span><small>${m}</small></button>`).join('')
  const poemRead = p => step(() => new Promise(done => {
    stage.innerHTML = `<div class="poem"><span class="pic">${p.pic}</span><h2>${p.name}</h2><p>${p.by}</p>${verses(p)}</div>
      <div class="flip"><button class="round" data-p="play" aria-label="从头朗读">▶</button><button class="big" data-p="ok">我会读了 →</button></div>`
    const rows = $$('.poem button', stage)
    const mark = i => rows.forEach((r, k) => r.classList.toggle('on', k === i))
    const all = async () => { for (let i = 0; i < rows.length; i++) { mark(i); if (!await say(p.lines[i][0])) return } mark(-1) }
    rows.forEach((r, i) => r.onclick = () => { mark(i); say(p.lines[i][0], p.lines[i][2]) })
    $('[data-p=play]', stage).onclick = all
    $('[data-p=ok]', stage).onclick = () => { hush(); done(null) }
    lead(UI.poemRead).then(ok => ok && all())
  }))
  const poemRecite = p => step(() => new Promise(done => {
    let level = 1
    // 第一遍隔一个字盖一个，第二遍每句只留开头，第三遍全盖住
    const covered = i => level === 3 || (level === 2 ? i > 0 : i % 2)
    const row = ([t]) => `<span class="verse">${[...t].map((c, i) => isHan(c) && covered(i) ? '<i class="mask">◯</i>' : c).join('')}</span>`
    const draw = () => {
      stage.innerHTML = `<div class="poem recite"><h2>${p.name}</h2>${p.lines.map(row).join('')}</div>
        <div class="flip"><button class="round" data-p="peek" aria-label="听一听">👂</button><button class="big" data-p="ok">${level < 3 ? '会背，再盖多一点 →' : '我会背了 🎉'}</button></div>${recorder()}`
      $('[data-p=peek]', stage).onclick = () => say(p.lines.map(l => l[0]))
      $('[data-p=ok]', stage).onclick = () => { hush(); ++level > 3 ? done(null) : draw() }
      bindRecorder()
    }
    draw(); lead(UI.recite)
  }))

  // ----- 录音：只在本机回放，不上传、不保存 -----
  const canRecord = !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'
  const recorder = () => canRecord ? '<button class="rec" data-rec>🎙️ 录下来，听听自己</button>' : ''
  function bindRecorder() {
    const b = $('[data-rec]', stage)
    if (!b) return
    let rec
    b.onclick = async () => {
      if (rec?.state === 'recording') return rec.stop()
      try {
        hush()
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), bits = []
        rec = new MediaRecorder(stream)
        rec.ondataavailable = x => bits.push(x.data)
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop())
          b.textContent = '🎙️ 再录一次'
          turn++; audio.onended = null; audio.src = URL.createObjectURL(new Blob(bits, { type: rec.mimeType })); audio.play()
        }
        rec.start(); b.textContent = '⏹️ 说完了，点这里'
      } catch { toast('没有打开麦克风，直接说给家人听也可以') }
    }
  }

  // ----- 阅读 -----
  const storyHTML = s => s.lines.map((x, i) => { const [t, p] = [x].flat(); return `<button data-i="${i}" class="line">${ruby(t, p)}</button>` }).join('')
  const storyRead = s => step(() => new Promise(done => {
    stage.innerHTML = `<div class="story"><h2><span class="pic">${s.pic}</span>${s.title}</h2>${storyHTML(s)}</div>
      <div class="flip">${quiet ? '' : '<button class="round" data-p="play" aria-label="从头朗读">▶</button>'}<button class="big" data-p="ok">我读完了 →</button></div>`
    const rows = $$('.line', stage), mark = i => rows.forEach((r, k) => r.classList.toggle('on', k === i))
    const all = async () => { for (let i = 0; i < rows.length; i++) { mark(i); if (!await say(s.lines[i][0])) return } mark(-1) }
    $('[data-p=ok]', stage).onclick = () => { hush(); done(null) }
    if (quiet) return lead(UI.story)
    rows.forEach((r, i) => r.onclick = () => { mark(i); say(s.lines[i][0]) })
    $('[data-p=play]', stage).onclick = all
    lead(UI.story).then(ok => ok && all())
  }))
  const storyAsk = (s, a) => step(() => a.o
    ? ask({ lead: '', voice: a.q, show: `<details class="peek"><summary>📖 回看短文</summary>${tale(s.title, s.lines.map(x => [x].flat()[0]))}</details><span class="quiz">${a.q}</span>`, opts: options(a.o[0], a.o.slice(1)), theme: 'wide', why: a.why, note: a.why })
    : new Promise(done => {
      stage.innerHTML = `<p class="quiz">🔍 ${a.q}</p><div class="story find">${storyHTML(s)}</div>`
      lead('', a.q)
      let clean = true, over = false
      $$('.line', stage).forEach((r, i) => r.onclick = async () => {
        if (over) return
        if (i !== a.line) { clean = false; r.classList.add('no'); chime(false); say(pick(UI.bad), s.lines[i][0]); return }
        over = true; r.classList.add('yes'); chime(true)
        if (quiet) { if (a.why) { r.insertAdjacentHTML('afterend', `<p class="why">${a.why}</p>`); await more() } else await wait(800) }
        else { await Promise.race([say(pick(UI.good), s.lines[i][0]), wait(6000)]); await wait(300) }
        done(clean)
      })
    }))
  const talkStep = t => step(() => new Promise(done => {
    stage.innerHTML = `<div class="talk"><h2>💬 ${t.title}</h2><p class="quiz">${t.q}</p><ul>${t.hint.map(h => `<li>${h}</li>`).join('')}</ul><p class="sample" hidden>🦊 ${t.sample}</p></div>
      ${recorder()}<div class="flip"><button class="big soft" data-p="sample">${quiet ? '看看参考说法' : '听听墨墨怎么说'}</button><button class="big" data-p="ok">我说好了 →</button></div>`
    $('[data-p=sample]', stage).onclick = () => { $('.sample', stage).hidden = false; say(t.sample) }
    $('[data-p=ok]', stage).onclick = () => { hush(); done(null) }
    bindRecorder(); bubble(UI.talk); prompt = [t.q, UI.talk]; say(prompt)
  }))

  // ---------- 三、每一站怎么编排 ----------

  /** 一课：先猜 → 看卡片 → 玩。保证本课每个字都考到。 */
  function lessonSteps(u, l, ui) {
    const steps = []
    if (l.letters.length) {
      const ls = l.letters.map(s => known.get('p:' + s))
      steps.push(cards(ls.map(lCard)), ...shuffle(ls).map(qLetter), ...shuffle(l.tones).map(qTone))
      if (l.pins.length) steps.push(...shuffle(l.pins).slice(0, 4).map(p => qTrain(p, ui)))
    }
    if (l.chars.length && quiet) {
      // 三年级起：自测 → 一板清 → 剩下的字和易错音 → 词语进句子 → 课文要点
      const list = shuffle(l.chars), rest = list.slice(8)
      steps.push(sheet(l.chars))
      if (list.length > 2) steps.push(sweep(list.slice(0, 8))); else rest.push(...list)
      steps.push(...rest.map((e, i) => (i % 2 ? qFill : qPinyin)(e)), ...list.slice(0, Math.max(1, 3 - rest.length)).map(qPinyin))
    } else if (l.chars.length) {
      const list = shuffle(l.chars), n = list.length
      const first = list[0]
      steps.push(step(() => ask({ lead: UI.guess, voice: first.line, show: '<button class="ear">👂</button>', opts: options(first.c, lures(first), han) }).then(() => null)))
      for (let i = 0; i < n; i += 6) {
        const part = l.chars.slice(i, i + 6)
        steps.push(cards(part.map(zCard)))
        if (n > 6) steps.push(...shuffle(part).slice(0, 2).map(qListen))
      }
      // 连一连里不能有同音字，否则一个拼音对得上两个字
      const row = e => pyOn(ui) ? [han(e.c), py(e.py), e.id, e.line] : [han(e.c), `<span class="pic">${e.pic}</span>`, e.id, e.line]
      const set = []
      for (const e of list) if (set.length < 5 && !set.some(x => x.py === e.py)) set.push(e)
      if (set.length > 2) steps.push(qPairs(pyOn(ui) ? UI.pairPy : UI.pairPic, set.map(row)))
      const rest = n > 4 ? [...list.filter(e => !set.includes(e)), ...set.slice(0, 2)] : list
      if (rest.length > 5) steps.push(sweep(rest.splice(0, 8)))
      steps.push(...rest.map((e, i) => (i % 2 ? qListen : qFill)(e)))
      const mine = u.parts.filter(b => l.chars.some(e => e.c === b.c))
      steps.push(...mine.slice(0, 2).map(b => qBuild(b, u)))
    }
    return [...steps, ...shuffle(l.uses).map(qUse), ...(l.du || []).map(qRule)]
  }
  const fresh = a => shuffle(a).sort((x, y) => !!state.items[x.id] - !!state.items[y.id])   // 没做过的先出
  const poemSteps = p => [
    poemRead(p),
    ...(p.idiom ? [] : [qOrder(UI.poemOrder, p.lines.slice(0, 6).map(l => l[0]), i => say(p.lines[i][0]))]),
    ...fresh(p.gaps).slice(0, 5).map(qHole), poemRecite(p)]
  const STATIONS = {
    jing: { icon: '📜', name: '一分钟精华', on: u => u.tip, steps: u => [
      cards([tipCard(u.tip)]), ...shuffle(u.rules || []).map(qRule),
      ...(u.pairs ? [qPairs(u.pairs.say, shuffle(u.pairs.list).slice(0, 5).map(s => s.split(' ').map(t => t.length > 1 ? txt(t) : han(t))))] : []),
      ...shuffle(u.parts).slice(0, 3).map(b => qBuild(b, u))] },
    xie: { icon: '✍️', name: '写字台', on: u => u.pens.length, steps: u => {
      const left = u.pens.filter(e => !state.write[e.c])
      return [...(u.rule ? [opening(u.rule, '<span class="pic">✍️</span>')] : []), ...(left.length ? left : shuffle(u.pens)).slice(0, quiet ? 6 : 4).map(qWrite)]
    } },
    shi: { icon: '🌸', name: '诗词仙境', on: u => u.poems.length, steps: u => u.poems.flatMap(poemSteps) },
    du: { icon: '📖', name: '阅读森林', on: u => u.story, steps: u => [
      storyRead(u.story), ...u.story.asks.map(a => storyAsk(u.story, a)), ...(u.story.order ? [qOrder(UI.storyOrder, u.story.order)] : [])] },
    craft: { icon: '🖊️', name: '习作拼盘', on: u => u.craft, steps: u => [craft(u.craft)] },
    shuo: { icon: '💬', name: '说话工坊', on: u => u.talk, steps: u => [talkStep(u.talk)] },
  }
  for (const [k, [icon, name]] of Object.entries(world.stations || {})) Object.assign(STATIONS[k], { icon, name })
  /** 一个单元里的全部关卡：[键, 图标, 名字, 生成步骤]。 */
  const nodesOf = ui => {
    const u = book.units[ui]
    return {
      lessons: u.lessons.map((l, i) => ['L' + i, l.letters.length ? '🔤' : world.lesson || '🏮', l.name, () => lessonSteps(u, l, ui)]).filter((_, i) => u.lessons[i].chars.length + u.lessons[i].letters.length + u.lessons[i].uses.length + (u.lessons[i].du || []).length),
      games: (u.games || []).map((g, i) => ['G' + i, g.icon, g.name, () => GAMES[g.type](g)]),
      stops: Object.entries(STATIONS).filter(([, t]) => t.on(u)).flatMap(([k, t]) => k === 'shi' && u.poems.length > 1
        ? u.poems.map((p, i) => ['S' + i, p.pic || t.icon, p.name, () => poemSteps(p)])      // 诗多的单元一首一站
        : [[k, t.icon, t.name, () => t.steps(u)]]),
    }
  }
  /** 单元闯关：本单元 7 题，前面单元 3 题，优先抽到期和常错的。 */
  function bossSteps(ui) {
    const u = book.units[ui], here = e => e.u === ui, before = e => e.u < ui
    const weight = e => (state.items[e.id]?.x || 0) + Math.random()
    const top = (a, n) => [...a].sort((x, y) => weight(y) - weight(x)).slice(0, n)
    const zi = top(data.chars.filter(here), data.letters.some(here) ? 3 : 5)
    return shuffle([...zi, ...top(data.letters.filter(here), 3), ...top(data.uses.filter(here), 2), ...top(data.holes.filter(here), zi.length ? 1 : 5), ...top([...data.chars, ...data.letters, ...data.uses].filter(before), ui ? 3 : 0)])
      .map(e => question(e.id)).concat(u.rules ? shuffle(u.rules).slice(0, quiet ? 2 : 1).map(qRule) : u.parts.length ? qBuild(pick(u.parts), u) : [])
  }

  // ---------- 四、页面 ----------

  const CN = '一二三四五六七八'
  const starKey = (ui, k) => `${book.key}/${ui}/${k}`
  const starHTML = n => `<span class="got" aria-label="${n || 0} 颗星">${'★'.repeat(n || 0)}<s>${'★'.repeat(3 - (n || 0))}</s></span>`
  const doneOf = ui => { const ks = [...Object.values(nodesOf(ui)).flat().map(n => n[0]), 'boss']; return [ks.filter(k => state.stars[starKey(ui, k)]).length, ks.length] }

  /** 把各站连成一条圆滑的路。 */
  const road = pts => pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`
    const [px, py] = pts[i - 1]
    return d + `C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}`
  }, '')
  const [dailyIcon, dailyName] = world.daily
  function home() {
    session++
    const n = due().length, lights = data.chars.filter(e => lit(e.id)).length, spots = world.spots
    const ended = book.units.every((_, i) => state.seals.includes(starKey(i, 'boss')))
    app.className = 'home'
    app.innerHTML = `<header class="top"><a class="chip" href="index.html#yuwen">← 返回</a>
        <h1>${book.title}<small>${book.grade}</small></h1>
        <nav><button class="chip" data-go="book">📚 ${world.album}</button><button class="chip" data-go="parent">👨‍👩‍👧 家长</button></nav></header>
      <div class="map ${spots ? 'free' : ''}">${spots ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${road(spots)}"/></svg>` : ''}${book.units.map((u, i) => {
        const [a, b] = doneOf(i)
        return `<button class="node ${state.seals.includes(starKey(i, 'boss')) ? 'lit' : a ? 'on' : ''}" data-u="${i}" style="--p:${a / b}${spots ? `;--x:${spots[i][0]}%;--y:${spots[i][1]}%` : ''}">
          <i>${u.seal}</i><b>${u.place}</b><small>第${CN[i]}单元 · ${u.name}</small><em><s></s></em></button>`
      }).join('')}</div>
      ${ended ? `<p class="ended">🎉 ${world.end}</p>` : ''}
      <button class="daily" data-go="daily"><span class="di">${dailyIcon}</span><span><b>${dailyName}</b><small>${n ? `有 ${Math.min(n, 10)} 张等你复习` : '今天没有要复习的'}</small></span></button>
      <p class="count">${world.count.replace('{n}', `<b>${lights}</b>`).replace('{m}', data.chars.length)}</p>`
    $$('[data-u]').forEach(b => b.onclick = () => unit(+b.dataset.u))
    $('[data-go=book]').onclick = shelf
    $('[data-go=parent]').onclick = parent
    $('[data-go=daily]').onclick = daily
    scrollTo(0, 0)
  }
  function daily() {
    const ids = due().slice(0, 10)
    if (!ids.length) { toast(UI.reviewNone); return say(UI.reviewNone) }
    play({ title: dailyName, steps: [opening(UI.review, `<span class="pic">${dailyIcon}</span>`), ...ids.map(question)] })
  }
  function unit(ui) {
    session++
    const u = book.units[ui], back = () => unit(ui), nodes = nodesOf(ui), all = Object.values(nodes).flat()
    const grid = (title, list) => list.length ? `<h2>${title}</h2><div class="nodes">${list.map(([k, icon, name]) =>
      `<button data-k="${k}"><i>${icon}</i><b>${/^[a-zɑɡü ]+$/.test(name) ? `<span class="py">${name.replaceAll('ɑ', 'a').replaceAll('ɡ', 'g')}</span>` : name}</b>${starHTML(state.stars[starKey(ui, k)])}</button>`).join('')}</div>` : ''
    app.className = 'unit'
    app.innerHTML = `<header class="top"><button class="chip" data-go="home">← 地图</button><h1>${u.place}<small>第${CN[ui]}单元 · ${u.name}</small></h1><span class="seal">${u.seal}</span></header>
      <section class="scroll">${grid('跟着课本学', nodes.lessons)}${grid(world.games || '招牌玩法', nodes.games)}${grid('本单元的小站', nodes.stops)}
      <button class="foe-go" data-k="boss">${foe}<span><b>${world.fight}</b><small>本单元和前面学过的，混在一起考一考</small></span>${starHTML(state.stars[starKey(ui, 'boss')])}</button></section>`
    $('[data-go=home]').onclick = home
    $$('[data-k]').find(b => !state.stars[starKey(ui, b.dataset.k)])?.classList.add('next')
    $$('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k, key = starKey(ui, k)
      if (k !== 'boss') { const [, , title, steps] = all.find(n => n[0] === k); return play({ title, key, back, steps: steps() }) }
      const first = !state.seals.includes(key)
      play({ title: '单元闯关', boss: true, key, back, prize: first && u.prize, steps: [opening(world.boss, `<span class="pic">${world.foe || '⚔️'}</span>`), ...bossSteps(ui)], finish: () => { if (first) state.seals.push(key); save() } })
    })
    scrollTo(0, 0)
  }
  const levelOf = id => { const it = state.items[id]; return !it ? 0 : it.lit ? 3 : it.b ? 2 : 1 }
  function shelf() {
    session++
    app.className = 'unit'
    const glyphs = (list, face) => list.length ? `<div class="glyphs">${list.map(e => `<button data-id="${e.id}" class="${['', 'met', 'met', 'lit'][levelOf(e.id)]}" data-g="${world.grow?.[levelOf(e.id)] || ''}">${face(e)}</button>`).join('')}</div>` : ''
    const won = i => state.seals.includes(starKey(i, 'boss'))
    app.innerHTML = `<header class="top"><button class="chip" data-go="home">← 地图</button><h1>${world.album}<small>${world.albumTip}</small></h1><span></span></header>
      <section class="scroll">${book.units.some(u => u.prize) ? `<div class="prizes">${book.units.map((u, i) => !u.prize ? '' : won(i) ? prizeCard(u.prize) : '<div class="prize off"><i class="pic">❔</i><b>还没得到</b><p>第' + CN[i] + '单元闯关后揭晓</p></div>').join('')}</div>` : ''}
      ${book.units.map((u, i) => `<h2>${won(i) ? `<span class="seal">${u.seal}</span>` : ''}${u.place}</h2>${glyphs(data.chars.filter(e => e.u === i), e => e.c)}${glyphs(data.letters.filter(e => e.u === i), e => py(e.s))}`).join('')}</section>`
    $('[data-go=home]').onclick = home
    $$('[data-id]').forEach(b => b.onclick = () => { const e = known.get(b.dataset.id); say(e.line || '@' + e.s); toast(e.c ? `${e.c} ${e.py}　${e.word}` : e.s) })
    scrollTo(0, 0)
  }
  function parent() {
    session++
    const its = Object.entries(state.items).filter(([id]) => known.has(id))
    const zi = its.filter(([id]) => id[0] === 'z')
    const weak = its.filter(([, it]) => it.x >= 2 && !(it.b >= LIT)).sort((a, b) => b[1].x - a[1].x).slice(0, 16)
    const label = id => { const e = known.get(id); return e.poem ? `${e.poem.name}“${e.c}”` : e.c || e.s || e.word }
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))))
    app.className = 'unit'
    app.innerHTML = `<header class="top"><button class="chip" data-go="home">← 地图</button><h1>给家长看<small>记录只存在这台设备的浏览器里</small></h1><span></span></header>
      <section class="scroll parent"><div class="stats">
        <p><b>${zi.length}</b>学过的字<small>共 ${data.chars.length} 个，含多音字</small></p><p><b>${zi.filter(([id]) => lit(id)).length}</b>隔天还记得的字</p>
        <p><b>${Object.keys(state.write).filter(c => strokes[c]).length}</b>会写的字<small>共 ${Object.keys(strokes).length} 个</small></p><p><b>${due().length}</b>今天该复习的</p></div>
      <h2>需要多陪一陪的</h2><p>${weak.length ? weak.map(([id, it]) => `<span class="tag">${label(id)} · 错 ${it.x} 次</span>`).join('') : '暂时没有反复出错的内容。'}</p>
      <h2>怎么用效果最好</h2><p>每天先做“${dailyName}”，再学一课，十五分钟左右就够了。学完后让孩子把故事讲给你听，比多做几遍更有用。</p>
      <h2>换设备</h2><p>复制下面的存档码，到新设备粘贴后点“导入”。</p><textarea id="code" rows="3" aria-label="存档码">${code}</textarea>
      <p><button class="chip" data-p="copy">复制存档码</button> <button class="chip" data-p="load">导入</button> <button class="chip" data-p="clear">清空记录</button></p></section>`
    $('[data-go=home]').onclick = home
    $('[data-p=copy]').onclick = async () => { try { await navigator.clipboard.writeText($('#code').value); toast('已复制') } catch { $('#code').select(); toast('请手动复制选中的内容') } }
    $('[data-p=load]').onclick = () => {
      try {
        const s = JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim()))))
        if (!s || typeof s.items !== 'object' || typeof s.stars !== 'object') throw 0
        state = { ...blank(), ...s }; save(); toast('导入成功'); parent()
      } catch { toast('存档码不完整，请重新复制') }
    }
    $('[data-p=clear]').onclick = () => { if (confirm('确定清空这台设备上的全部语文学习记录吗？清空后不能恢复。')) { state = blank(); save(); home() } }
    scrollTo(0, 0)
  }

  // 听音题的大耳朵：点了就重听
  document.addEventListener('click', e => { if (e.target.closest('.ear')) say(prompt.slice(1)) })
  home()
  if (!state.met[book.key]) {
    // 浏览器要求先点一下才能出声，正好用来打招呼
    const hi = document.createElement('div')
    hi.className = 'hi'
    hi.innerHTML = `<div>${fox}<p>${world.hello}</p><button class="big">出发！</button></div>`
    document.body.append(hi)
    say(world.hello)
    hi.onclick = () => say(world.hello)
    $('button', hi).onclick = e => { e.stopPropagation(); state.met[book.key] = 1; save(); hush(); hi.remove() }
  }
})()
