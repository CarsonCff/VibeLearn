;(() => {
  'use strict'
  const endpoint='https://vibelearn-d1gjm4xe33618a254-1300028860.ap-shanghai.app.tcloudbase.com/web-account'
  const key='vl.course.session.v1'
  let expires=0, username='', busy=false
  const signedIn=()=>expires>Date.now()
  const host=document.createElement('div')
  const topBar=document.querySelector('body > header a[aria-label="小学互动课件首页"]')?.parentElement
  if(topBar) {
    topBar.style.cssText+=';display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap'
    topBar.append(host)
  } else document.body.append(host)
  const root=host.attachShadow({mode:'open'})
  root.innerHTML=`
    <style>
      :host{font:500 16px/1.55 system-ui,"Microsoft YaHei",sans-serif;color:#213653;letter-spacing:0;text-align:left}
      *{box-sizing:border-box} [hidden]{display:none!important}
      button,input{font:inherit}button{cursor:pointer;border:0;font-weight:750;background:none;color:inherit}
      button:focus-visible,input:focus-visible{outline:3px solid #79a7ff;outline-offset:2px}
      #entry{display:flex;align-items:center;gap:7px;border:2px solid #213653;background:#fffdf6;border-radius:28px;box-shadow:0 3px #213653;padding:9px 16px;font-size:15px;white-space:nowrap}
      #entry.float{position:fixed;right:12px;bottom:max(14px,env(safe-area-inset-bottom));z-index:99999;font-size:14px;padding:7px 12px}
      #entry:hover{background:#ffdf78} #entry:active,#submit:active{transform:translateY(2px);box-shadow:none}
      svg{width:21px;height:21px}
      dialog{background:#fffcf3;color:#213653;width:min(412px,94vw);max-height:92dvh;border:2px solid #213653;box-shadow:0 6px #213653;border-radius:26px;padding:0;overscroll-behavior:contain;text-align:left}
      dialog::backdrop{background:#14294887;backdrop-filter:blur(3px)}
      .panel{padding:26px clamp(18px,6vw,32px)}
      #close{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;font-size:22px;line-height:1;background:#f1eee3}
      .brand{display:flex;gap:7px;align-items:center;font-size:15px;letter-spacing:.4px;font-weight:850;color:#2356bb}
      h2{overflow-wrap:anywhere;font-size:26px;line-height:1.3;margin:14px 0 6px;font-weight:900}
      h2 span{background:linear-gradient(transparent 68%,#ffdf72 68%)}
      p{font-size:14px;margin:5px 0 16px;color:#536581}
      label{display:block;margin-top:14px;font-weight:750;font-size:15px}
      input{background:white;color:#193450;width:100%;padding:12px 13px;line-height:1.4;border:1.5px solid #afbed3;border-radius:13px;margin-top:6px;min-width:0}
      .pass{position:relative}#password{padding-right:60px}
      #show{position:absolute;right:5px;bottom:4px;height:40px;font-size:14px;color:#2657b0}
      #rules{font-size:13px;line-height:1.6;margin:8px 0}
      #submit{width:100%;border-radius:15px;background:#235eca;color:white;box-shadow:0 4px #163873;padding:12px;margin:18px 0 6px}
      #change{width:100%;color:#2059bc;font-size:15px;margin-top:10px;padding:4px}
      button:disabled{opacity:.55;cursor:wait} output{display:block;color:#ab331c;font-size:14px;font-weight:650}
      output:not(:empty){margin-top:12px}
      @media(max-width:520px){#entry{padding:7px 10px;font-size:14px}#entry.float{font-size:12px;padding:5px 8px;right:7px} #entry.float svg{display:none}}
    </style>
    <button type="button" id="entry" class="${topBar?'':'float'}"><svg viewBox="0 0 24 24" fill="#76dbbf" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 21a9 8 0 0 1 18 0Z"/></svg><span>登录</span></button>
    <dialog aria-labelledby="title"><div class="panel">
      <button id="close" aria-label="关闭">×</button>
      <div class="brand"><svg viewBox="0 0 24 24" fill="#ffdb5c" stroke="#213653" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z"/></svg>VibeLearn</div>
      <h2><span id="title"></span></h2><p id="hint"></p>
      <form method="dialog">
        <div id="fields">
          <label for="name">用户名</label><input id="name" name="username" pattern="[A-Za-z][A-Za-z0-9_]{3,19}" title="字母开头，4 至 20 位字母、数字或下划线" required maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="字母开头，4–20 位字母、数字或 _">
          <label for="password">密码</label>
          <div class="pass"><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="80" placeholder="请输入密码"><button id="show" type="button">显示</button></div>
          <p id="rules" hidden>12–80 位，大写字母、小写字母、数字、符号至少选三种。请避开用户名、空格、常见或重复组合。</p>
          <div id="repeat" hidden><label for="confirm">确认密码</label><input id="confirm" type="password" maxlength="80" autocomplete="new-password" placeholder="再输入一次密码"></div>
        </div>
        <output role="status"></output><button id="submit" type="submit"></button>
      </form>
      <button id="change" type="button"></button>
    </div></dialog>`
  const get=s=>root.querySelector(s)
  const dialog=get('dialog'), form=get('form'), pass=get('#password'), name=get('#name'), confirm=get('#confirm')
  const status=get('output')
  let mode='login'
  function render(next) {
    mode=next
    const reg=mode==='register', profile=mode==='logout'
    get('#title').textContent=profile?'你好，'+username:reg?'创建学习账号':'登录学习账号'
    get('#hint').textContent=profile?'全部单元已解锁。使用公共设备时，请在离开前退出。':reg?'无需邮箱或手机号。请用昵称，别填真实姓名。请记好密码，暂不支持找回。':'登录后解锁每学期的全部单元。游客可直接学习前半部分。'
    get('#fields').hidden=profile
    name.disabled=pass.disabled=profile
    pass.type='password'
    get('#show').textContent='显示'
    pass.autocomplete=reg?'new-password':'current-password'
    pass.minLength=reg?12:1
    confirm.required=reg
    confirm.disabled=!reg
    get('#repeat').hidden=get('#rules').hidden=!reg
    pass.value=confirm.value=status.textContent=''
    get('#submit').textContent=profile?'退出登录':reg?'注册并登录':'登录'
    get('#change').hidden=profile
    get('#change').textContent=reg?'已有账号？去登录':'还没有账号？免费注册'
  }
  function account(){
    if(busy)return
    render(signedIn()?'logout':'login')
    if(!dialog.open)dialog.showModal()
    if(!signedIn())name.focus()
  }
  get('#entry').onclick=account
  get('#close').onclick=()=>dialog.close()
  dialog.onclose=()=>{form.reset();status.textContent=''}
  dialog.addEventListener('keydown',e=>e.stopPropagation())
  get('#change').onclick=()=>{render(mode==='login'?'register':'login');name.focus()}
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
  get('#show').onclick=()=>{
    pass.type=pass.type==='password'?'text':'password'
    get('#show').textContent=pass.type==='text'?'隐藏':'显示'
  }
  const errors={name:'用户名请用字母开头，仅含字母、数字和下划线，共 4–20 位。',weak:'密码太容易猜到。请增加不同字符，避开连续数字和常见词组。',rejected:'用户名或密码不正确。',unavailable:'用户名不可用，请换一个。',limited:'尝试过多，请 10 分钟后再试。',expired:'登录已过期，请重新登录。'}
  async function api(params){
    const res=await fetch(endpoint,{method:'POST',body:new URLSearchParams(params),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(16000)})
    const data=await res.json()
    if(!res.ok)throw Error(data.error)
    return data
  }
  function activate(data){
    if(!data.name||!(data.expires>Date.now()))throw Error('expired')
    expires=data.expires
    username=data.name
    get('#entry span').textContent='我的账号'
    for(const el of document.querySelectorAll('[data-vl-lock]')) el.removeAttribute('data-vl-lock')
    document.querySelectorAll('.vl-unlock,.vl-badge').forEach(el=>el.remove())
    if(dialog.open)dialog.close()
    setTimeout(()=>{if(!signedIn())location.reload()},expires-Date.now()+500)
  }
  form.onsubmit=async e=>{
    e.preventDefault()
    if(busy)return
    if(mode==='register' && pass.value!==confirm.value){status.textContent='两次密码不一致。';confirm.focus();return}
    busy=true
    get('#close').disabled=get('#submit').disabled=get('#change').disabled=true
    status.textContent='正在处理…'
    try{
      if(mode==='logout'){
        await api({action:'logout',session:sessionStorage.getItem(key)})
        sessionStorage.removeItem(key)
        location.reload()
        return
      }
      const data=await api({action:mode,name:name.value.trim(),password:pass.value})
      sessionStorage.setItem(key,data.session)
      activate(data)
    }catch(err){
      status.textContent=errors[err.message]||'服务暂时不可用，请稍后重试。'
    }finally{busy=false;get('#close').disabled=get('#submit').disabled=get('#change').disabled=false}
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
    for(const a of document.querySelectorAll('a[href^="#u"],a[href^="#q_u"]')){
      if(half && parseInt(a.hash.replace(/^#(?:q_)?u/,''))>half) mark(a)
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
  addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  addEventListener('visibilitychange',()=>{if(!document.hidden && expires && !signedIn())location.reload()})
  async function restore(){
    try{
      const session=sessionStorage.getItem(key)
      if(!session)return
      const data=await api({action:'verify',session})
      if(sessionStorage.getItem(key)===session && !busy)activate(data)
    } catch(err){ if(err.message==='expired')sessionStorage.removeItem(key) }
  }
  restore()
})()
