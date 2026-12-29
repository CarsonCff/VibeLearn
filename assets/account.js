;(async () => {
  'use strict'
  const callback = location.pathname.endsWith('/wechat.html')
  // Only enable the public course gate after a real WeChat account has passed a smoke test.
  const enabled = false
  if (!callback && !enabled) return
  const endpoint = 'https://vibelearn-d1gjm4xe33618a254-1300028860.ap-shanghai.app.tcloudbase.com/wechat-login'
  const pendingKey = 'vibelearn.oauth.pending'
  const key = 'vibelearn.oauth.session'
  const hex = data => Array.from(new Uint8Array(data), x=>x.toString(16).padStart(2,'0')).join('')
  async function api(params) {
    const res = await fetch(endpoint,{method:'POST',body:new URLSearchParams(params),
      credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(15000)})
    const data = await res.json()
    if (!res.ok) throw Error(data.error)
    return data
  }
  if (callback) {
    const params = new URLSearchParams(location.search)
    history.replaceState(null,'',location.pathname)
    try {
      const pending = JSON.parse(sessionStorage.getItem(pendingKey))
      sessionStorage.removeItem(pendingKey)
      if (!pending || params.get('state')!==pending.state || !params.get('code') || Date.now()>=pending.expires)
        throw Error('invalid')
      const target = new URL(pending.back)
      if(target.origin!==location.origin || !target.pathname.startsWith('/VibeLearn/')) throw Error('invalid')
      const data = await api({action:'exchange',verifier:pending.verifier,state:pending.state,code:params.get('code')})
      if (!data.session || !(data.expires>Date.now())) throw Error('invalid')
      sessionStorage.setItem(key,data.session)
      location.replace(target.href)
    } catch {
      document.querySelector('p').textContent='微信授权未完成或已过期，请返回课程重新登录。'
    }
    return
  }
  let expires=0
  const signedIn=()=>Date.now()<expires
  const host=document.createElement('div')
  const root=host.attachShadow({mode:'open'})
  root.innerHTML=`
    <style>
      :host{font:16px/1.6 system-ui;color:#193450}
      button{font:inherit;font-weight:700;border:0;cursor:pointer;padding:10px 18px;border-radius:15px;background:#eaf0f6;color:#214063}
      #entry{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:99999;box-shadow:0 4px 16px #19345026;background:white;border:1px solid #d9e3ef;font-size:14px;border-radius:24px}
      dialog{width:min(340px,80vw);padding:26px;border:0;border-radius:24px;color:#193450;text-align:center;box-shadow:0 12px 50px #1234}
      dialog::backdrop{background:#0e223975}
      h2{margin:0;font-size:22px}p{font-size:15px;color:#52667e}
      dialog button{display:block;width:100%;margin-top:10px}
      #go{background:#087d49;color:white}button:disabled{opacity:.6}
      output{font-size:14px;color:#a33825}
    </style>
    <button id="entry">微信登录</button>
    <dialog aria-labelledby="title"><h2 id="title">登录 VibeLearn</h2><p></p>
    <output role="status"></output>
    <button id="go">微信扫码登录</button><button id="cancel">继续浏览</button></dialog>`
  document.body.append(host)
  const get=s=>root.querySelector(s)
  const dialog=get('dialog'), go=get('#go')
  function account(){
    get('output').textContent=''
    get('#title').textContent=signedIn()?'已登录 VibeLearn':'登录 VibeLearn'
    get('p').textContent=signedIn()?'本学期所有单元已开放。':'使用微信扫码并确认，首次登录自动建立学习身份。登录后可学习全部单元，无需填写邮箱。'
    go.textContent=signedIn()?'退出登录':'微信扫码登录'
    dialog.showModal()
  }
  get('#entry').onclick=account
  get('#cancel').onclick=()=>dialog.close()
  go.onclick=async()=>{
    if(signedIn()){ sessionStorage.removeItem(key); location.reload(); return }
    go.disabled=true
    try{
      const verifier=hex(crypto.getRandomValues(new Uint8Array(32)))
      const challenge=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)))
      const {url,state}=await api({action:'start',challenge})
      const dest=new URL(url)
      if(dest.origin!=='https://open.weixin.qq.com'||dest.pathname!=='/connect/qrconnect'||!state||dest.searchParams.get('state')!==state) throw Error()
      if(!dialog.open) return
      sessionStorage.setItem(pendingKey,JSON.stringify({verifier,state,expires:Date.now()+300000,back:location.href}))
      location.assign(dest.href)
    }catch(e){
      get('output').textContent=e.message==='not_configured'?'微信登录暂未开通。':'暂时无法登录，请稍后重试。'
    }finally{go.disabled=false}
  }
  // 只限制站内单元入口，教材源文件仍公开。数学的分篇共用一个单元号。
  const style=document.createElement('style')
  style.textContent=`
    [data-vl-lock="lesson"] > *:not(.vl-unlock){display:none!important}
    [data-vl-lock="lesson"]{display:block!important;min-height:0!important}
    .vl-unlock{display:none}
    [data-vl-lock]>.vl-unlock{display:block;margin:16px auto;padding:12px 18px;background:#174b60;color:white;border:0;border-radius:16px;font:bold 16px system-ui;cursor:pointer}
    [data-vl-lock="entry"]{filter:saturate(.45)}
    [data-vl-lock="entry"]>.vl-badge{display:inline-block!important;background:#173950;color:white;font:bold 12px/1.6 system-ui;padding:1px 6px;border-radius:10px;pointer-events:none}
    .isle>.vl-badge,.node>.vl-badge{position:absolute!important;right:0;top:0;z-index:10}
    .vl-badge{display:none!important}
  `
  document.head.append(style)
  const sections=[...document.querySelectorAll('section[id]')].filter(el=>/^u\d+/.test(el.id))
  const half=Math.ceil(new Set(sections.map(el=>parseInt(el.id.slice(1)))).size/2)
  function mark(el){
    if(el.hasAttribute('data-vl-lock')) return
    el.dataset.vlLock='entry'
    const badge=document.createElement('span')
    badge.className='vl-badge'
    badge.textContent='🔒登录'
    el.append(badge)
  }
  function lock(){
    if(signedIn()) return
    for(const el of document.querySelectorAll('section[id]')){
      const n=Number(el.id.match(/^(?:q_)?u(\d+)/)?.[1])
      if(!half || !(n>half) || el.dataset.vlLock) continue
      el.dataset.vlLock='lesson'
      const btn=document.createElement('button')
      btn.className='vl-unlock'
      btn.textContent='🔒 登录解锁第 '+n+' 单元'
      el.prepend(btn)
    }
    for(const a of document.querySelectorAll('a[href^="#u"]')){
      if(half && parseInt(a.hash.slice(2))>half) mark(a)
    }
    const nodes=[...document.querySelectorAll('#app .node[data-u]')]
    nodes.slice(Math.ceil(nodes.length/2)).forEach(mark)
    const count=document.querySelectorAll('#app .isle[data-act]').length
    if(count) englishCount=count
    if(englishCount) for(const el of document.querySelectorAll('[data-act]')){
      const m=el.dataset.act.match(/^(?:unit|play|hard|explore|match) (\d+)$/)
      if(m && Number(m[1])>=Math.ceil(englishCount/2)) mark(el)
    }
  }
  let englishCount=0
  lock()
  const app=document.getElementById('app')
  if(app || half){
    const observer=new MutationObserver(records=>{
      if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1 && !n.matches('.vl-badge,.vl-unlock')))) lock()
    })
    observer.observe(document.body,{childList:true,subtree:true})
  }
  document.addEventListener('click',e=>{
    if(!signedIn() && e.target.closest?.('[data-vl-lock]')){
      e.preventDefault()
      e.stopImmediatePropagation()
      account()
    }
  },true)

  addEventListener('pageshow',e=>{if(e.persisted) location.reload()})
  try {
    const session=sessionStorage.getItem(key)
    if(!session) return
    const data=await api({action:'verify',session})
    if(!(data.expires>Date.now()) || sessionStorage.getItem(key)!==session) return
    expires=data.expires
    get('#entry').textContent='我的账号'
    for(const el of document.querySelectorAll('[data-vl-lock]')) el.removeAttribute('data-vl-lock')
    document.querySelectorAll('.vl-unlock,.vl-badge').forEach(el=>el.remove())
    if(dialog.open) account()
    setTimeout(()=>{sessionStorage.removeItem(key);location.reload()},expires-Date.now())
  } catch { /* 网络不可用时保留游客浏览 */ }
})()
