(() => {
  const host = document.createElement('aside')
  host.setAttribute('aria-label','课件建议')
  const root = host.attachShadow({mode:'open'})
  root.innerHTML = `
    <style>
      :host { all:initial; position:fixed; z-index:2147483646; right:env(safe-area-inset-right,0px); top:62%; }
      button, textarea, dialog { font: 500 16px/1.5 system-ui,"Microsoft YaHei",sans-serif; color:#19354b; box-sizing:border-box }
      button { border:none; cursor:pointer; padding:10px 14px; border-radius:12px; background:#eaf2f6; font-weight:700 }
      button:hover { filter:brightness(.95) }
      :focus-visible { outline:3px solid #e79922; outline-offset:2px }
      #open,button[type=submit] { background:#086761; color:white }
      #open { display:grid; justify-items:center; gap:5px; padding:10px 8px; border:1px solid #ffffffad; border-right:0; border-radius:14px 0 0 14px; box-shadow:0 3px 12px #14395342; font-size:14px }
      #open span { writing-mode:vertical-rl; letter-spacing:2px }
      dialog { width:min(430px,94vw); max-height:92dvh; overflow:auto; padding:22px; border:0; border-radius:20px; box-shadow:0 12px 48px #132b4738; background:white; text-align:left }
      dialog::backdrop { background:#10263e80 }
      header,footer { display:flex; align-items:center; justify-content:space-between; gap:8px }
      h2 { font-size:21px; margin:0 }
      #close { font-size:22px; padding:2px 10px; border-radius:50% }
      #context { font-size:14px; color:#09685f; background:#eff9f6; border-radius:10px; padding:10px; overflow-wrap:anywhere }
      textarea { width:100%; padding:10px; border:1px solid #a2bbc8; border-radius:10px; resize:vertical; display:block; margin-top:7px }
      p,output { font-size:14px; line-height:1.6; color:#495f70 }
      output:not(:empty) { display:block; margin-top:12px }
      footer button { font-size:14px }
    </style>
    <button id="open" aria-haspopup="dialog" aria-label="提建议" aria-expanded="false">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 13h6"/></svg><span>建议</span>
    </button>
    <dialog aria-labelledby="title">
      <form>
        <header><h2 id="title">给这页提建议</h2><button type="button" id="close" aria-label="关闭建议栏">×</button></header>
        <p id="context"></p>
        <label>问题或建议<textarea required maxlength="400" rows="4" placeholder="哪一道题或哪个操作遇到了问题？你希望怎么改？" autofocus></textarea></label>
        <p>将附上本页链接。请登录 GitHub，在新页面确认发布。<strong>建议和账号名将公开显示。</strong>小朋友请家长或老师代交，请勿填写姓名、学校或联系方式。</p>
        <footer><button type="button" id="copy">复制建议</button><button type="submit">去 GitHub 确认 ↗</button></footer>
        <output role="status"></output>
      </form>
    </dialog>`
  document.body.append(host)
  const get = selector => root.querySelector(selector)
  const dialog = get('dialog'), input = get('textarea'), status = get('output')
  const drafts = new Map()
  let link, context
  function currentPage(){
    const url = new URL(location.pathname, location.origin)
    const book = location.search.match(/^\?(yw[1-6][ab])\b/)
    if(book) url.search = book[1]
    if(/^#[\w-]+$/.test(location.hash)) url.hash = location.hash
    link = url.href
    const labels = [document.title]
    for(const selector of ['h1,.wave','.lv-head h2,.chapterTag']){
      for(const el of document.querySelectorAll(selector)){
        const r = el.getBoundingClientRect()
        if(!r.width || !r.height || r.bottom<=0 || r.top>=innerHeight || r.right<=0 || r.left>=innerWidth) continue
        const label = el.innerText.replace(/\s+/g,' ').trim().slice(0,48)
        if(label && !labels.includes(label) && label.replace(/[ ·]/g,'')!==document.title.replace(/[ ·]/g,'')) labels.push(label)
        break
      }
    }
    context = labels.join(' › ')
  }
  get('#open').onclick = () => {
    currentPage()
    if(document.body.matches('.battle') && typeof pauseBattle==='function') pauseBattle()
    get('#context').textContent = context
    input.value = drafts.get(link+context) || ''
    input.setCustomValidity('')
    status.textContent = ''
    dialog.showModal()
    get('#open').setAttribute('aria-expanded','true')
  }
  get('#close').onclick = () => dialog.close()
  dialog.onclose = () => get('#open').setAttribute('aria-expanded','false')
  dialog.onkeydown = e => e.stopPropagation()
  input.oninput = () => {
    drafts.set(link+context,input.value)
    input.setCustomValidity(input.value.trim() ? '' : '请填写建议内容')
    status.textContent = ''
  }
  function body(){
    return '页面：'+context+'\n链接：'+link+'\n\n'+input.value.trim()
  }
  get('#copy').onclick = async () => {
    if(!input.reportValidity()) return
    try {
      await navigator.clipboard.writeText(body())
      status.textContent = '已复制，尚未提交。可以交给家长或老师转发。'
    } catch { input.select(); status.textContent = '请手动复制所选文字，并附上本页网址。' }
  }
  get('form').onsubmit = e => {
    e.preventDefault()
    const url = new URL('https://github.com/CarsonCff/VibeLearn/issues/new')
    url.searchParams.set('title','[课件建议] '+context.slice(0,80)+' · '+input.value.trim().replace(/\s+/g,' ').slice(0,25))
    url.searchParams.set('body',body())
    window.open(url.href,'_blank','noopener,noreferrer')
    status.textContent = '请在 GitHub 点击 Create（创建）完成提交。若新窗口未打开，请允许弹窗或复制建议。'
  }
})()
