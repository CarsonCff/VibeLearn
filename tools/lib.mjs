// 英语册子的共用工具：拆出引擎模板、建语音索引、枚举一册需要的配音条目。
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..')
export const ASSETS = path.join(ROOT, 'assets', 'english-3a')

// 现有四册里 yl3b 和 yl4a 用的是同一套引擎（1303 行逐字节相同，只差一行地图名），
// 新册一律以它为模板。
export const TEMPLATE_JS = 'yl4a-0d62718aad25fbd7.js'
export const TEMPLATE_CSS = 'yl4a-1f740c8652cd2526.css'

/** 把一册的 js 拆成「数据块」和「引擎」两段。分界线是最后一行 const packs=。 */
export function split(file) {
  const lines = fs.readFileSync(path.join(ASSETS, file), 'utf8').split('\n')
  const i = lines.findIndex(l => l.startsWith('const packs='))
  if (i < 0) throw new Error('找不到 const packs=：' + file)
  return { data: lines.slice(0, i + 1).join('\n'), engine: lines.slice(i + 1).join('\n') }
}

/** 在沙箱里跑数据块，拿到 units / voices / volume 等。 */
export function evalData(src) {
  const sb = {}
  vm.createContext(sb)
  vm.runInContext(src + `
;globalThis.__o={
  units, voices, packs,
  fieldNotes: typeof fieldNotes!=='undefined'?fieldNotes:null,
  volume: typeof volume!=='undefined'?volume:null,
  landmarks: typeof landmarks!=='undefined'?landmarks:null,
}`, sb)
  return sb.__o
}

/**
 * 一册数据本身要求的配音条目。
 * 规则是从 yl3b / yl4a 的 voices 反推出来的，两册都能完全覆盖。
 */
export function derivedKeys(units) {
  const out = new Set()
  const add = t => { if (t) out.add(t) }
  for (const u of units) {
    add(u.title); add(u.task); add(u.phonics); add(u.distract)
    for (const [w] of u.words) { add(w); add('@' + w) }
    for (const [ini, w] of u.letters) { add(w); add(ini.toUpperCase()) }
    for (const l of u.lines) { add(l[0]); add(l[2]); add(l[4]) }
    for (const f of u.finds) { add(f[2]); add(f[4]) }
  }
  return out
}

/**
 * 引擎自己要念、与册子数据无关的固定词句：
 * 夸奖语、记忆配对用的动物、时钟游戏的九个时刻、家庭/才艺游戏的固定句。
 * 全部取自现有四册 voices 的并集，所以新册一个字都不用新合成。
 */
export function engineKeys() {
  const out = new Set()
  for (const f of ['yl4a-0d62718aad25fbd7.js', 'yl3b-014de290f259a5ba.js',
                   'park-e6887e8c4e2ab3bf.js', 'pep-41e2d0d0fa07331a.js']) {
    const o = evalData(split(f).data)
    const d = derivedKeys(o.units)
    for (const k of Object.keys(o.voices)) if (!d.has(k)) out.add(k)
  }
  return out
}

/** 新合成的条目记在这里，重跑构建就不用再花钱花时间合一遍。 */
export const CACHE = path.join(ROOT, 'tools', 'voice-map.json')

/** text -> 'assets/english-3a/voice/xxxx.mp3'，四册 voices 的并集 + 自己合成过的缓存。 */
export function voiceBank() {
  const bank = new Map()
  for (const f of ['park-e6887e8c4e2ab3bf.js', 'pep-41e2d0d0fa07331a.js',
                   'yl3b-014de290f259a5ba.js', 'yl4a-0d62718aad25fbd7.js']) {
    const o = evalData(split(f).data)
    for (const [text, rel] of Object.entries(o.voices)) {
      if (fs.existsSync(path.join(ROOT, rel))) bank.set(text, rel)
    }
  }
  if (fs.existsSync(CACHE)) {
    for (const [text, rel] of Object.entries(JSON.parse(fs.readFileSync(CACHE, 'utf8')))) {
      if (fs.existsSync(path.join(ROOT, rel))) bank.set(text, rel)
    }
  }
  return bank
}

/** 把 bank 里不属于那四册的条目写回缓存。 */
export function saveCache(bank) {
  const base = new Set()
  for (const f of ['park-e6887e8c4e2ab3bf.js', 'pep-41e2d0d0fa07331a.js',
                   'yl3b-014de290f259a5ba.js', 'yl4a-0d62718aad25fbd7.js']) {
    for (const t of Object.keys(evalData(split(f).data).voices)) base.add(t)
  }
  const out = {}
  for (const [t, rel] of [...bank].sort()) if (!base.has(t)) out[t] = rel
  fs.writeFileSync(CACHE, JSON.stringify(out, null, 1))
  return Object.keys(out).length
}

/** 判断一条文本该用英文音色还是中文音色：含汉字就走中文。 */
export const isChinese = t => /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(t)

// 同一张地图被好几册共用，靠色调区分。值是 ffmpeg 滤镜。
// “看图猜”（pictures）的补充图库，和引擎自带的合在一起用。只收一眼能认出来的；
// 同一关里容易混的词别都收（比如 vegetable 和 carrot）。国旗在 Windows 上显示不出来，不用。
export const PICTURES = {
  eye: '👁️', ear: '👂', nose: '👃', hand: '✋', mouth: '👄', listen: '🎧', quiet: '🤫',
  book: '📖', pen: '🖊️', pencil: '✏️', ruler: '📏', glass: '🔍', paint: '🎨', brush: '🖌️', pin: '📌', schoolbag: '🎒',
  rainbow: '🌈', cloud: '☁️', moon: '🌙', snow: '❄️', snowman: '⛄', water: '💧', hill: '⛰️', world: '🌍', spring: '🌸', autumn: '🍂',
  tree: '🌳', flower: '🌼', sunflower: '🌻', mushroom: '🍄', butterfly: '🦋', bird: '🐦', fox: '🦊', hedgehog: '🦔', kangaroo: '🦘',
  house: '🏡', city: '🏙️', shop: '🏪', school: '🏫', hospital: '🏥', cinema: '🎬', farm: '🚜', bridge: '🌉', road: '🛣️',
  door: '🚪', bed: '🛏️', box: '📦', bin: '🗑️', seat: '💺', bell: '🔔', key: '🔑', light: '💡', clock: '🕐', wait: '⏳', calendar: '📅',
  computer: '💻', phone: '📱', printing: '🖨️', compass: '🧭', paper: '📄', list: '📝', flag: '🚩', sign: '🚸', stop: '🛑', danger: '⚠️', noise: '🔊',
  bike: '🚲', car: '🚗', bus: '🚌', travel: '✈️', pack: '🧳', America: '🗽',
  rice: '🍚', noodles: '🍜', beef: '🥩', soup: '🥣', salad: '🥗', apple: '🍎', lemon: '🍋', strawberry: '🍓', cake: '🍰', tea: '🍵', drink: '🥤',
  picnic: '🧺', basket: '🧺', fork: '🍴', dumpling: '🥟', mooncake: '🥮', lantern: '🏮', firework: '🎆', 'red packet': '🧧', balloon: '🎈',
  sleep: '😴', ill: '🤒', hurt: '🤕', strong: '💪', medicine: '💊', family: '👪',
  farmer: '👨‍🌾', doctor: '👩‍⚕️', cook: '👨‍🍳', teacher: '👩‍🏫', worker: '👷', 'police officer': '👮',
  scientist: '👨‍🔬', painter: '👨‍🎨', writer: '✍️', hero: '🦸',
  hat: '👒', boots: '👢', scarf: '🧣', sock: '🧦', helmet: '⛑️', money: '💰', goal: '🥅',
  red: '❤️', green: '💚', six: '6️⃣', nine: '9️⃣', zero: '0️⃣',
}

export const TINTS = {
  dawn:   'colorchannelmixer=rr=1.09:rg=.16:gg=.95:bb=.78:br=.07,eq=brightness=.06:contrast=1.03:saturation=1.1',
  autumn: 'colorchannelmixer=rr=1:rg=.38:gg=.80:bb=.62,eq=saturation=1.06:gamma=1.04',
  wheat:  'colorchannelmixer=rr=1:rg=.22:gg=.92:bb=.70,eq=brightness=.03:saturation=1.05',
  dusk:   'colorchannelmixer=rr=1.06:rg=.18:gg=.74:gb=.06:bb=.70:br=.14,eq=brightness=-.09:contrast=1.12:saturation=.98',
  night:  'colorchannelmixer=rr=.52:gg=.60:bb=1,eq=brightness=-.06:contrast=1.14:saturation=.9',
  nebula: 'colorchannelmixer=rr=.92:rb=.18:gg=.68:bb=1:br=.14,eq=brightness=-.04:contrast=1.08:saturation=1.08',
  candy:  'colorchannelmixer=rr=1.06:rb=.10:gg=.88:bb=1.04:br=.10,eq=brightness=.05:saturation=1.1',
  sunset: 'colorchannelmixer=rr=1.08:rg=.18:gg=.86:bb=.68,eq=brightness=.03:saturation=1.12',
  twilight: 'colorchannelmixer=rr=.86:rb=.24:gg=.60:bb=1:br=.12,eq=brightness=-.07:contrast=1.12:saturation=1',
}
