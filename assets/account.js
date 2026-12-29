;(() => {
  'use strict'
  const endpoint='https://vibelearn-d1gjm4xe33618a254-1300028860.ap-shanghai.app.tcloudbase.com/web-account'
  const key='vl.course.session.v1'
  const CHARGE=false // 试运营，全部免费开放。改成 true 就恢复后半册的锁和付款。
  let expires=0, username='', busy=false, orders={}, admin=false
  // 付费按科目。语文页会改标题，所以按地址认；其余按标题认。不属于这三科的页面登录即可用。
  const SUBJECTS={yuwen:'语文',math:'数学',english:'英语'}
  const subject=location.pathname.endsWith('/yuwen.html')?'yuwen':Object.keys(SUBJECTS).find(k=>document.title.includes(SUBJECTS[k]))
  const signedIn=()=>expires>Date.now()
  const unlocked=()=>!CHARGE||signedIn()&&(!subject||!!orders[subject]?.open)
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
      button,input,textarea{font:inherit}button{cursor:pointer;border:0;font-weight:750;background:none;color:inherit}
      button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #79a7ff;outline-offset:2px}
      #bar{display:flex;gap:8px}
      #bar.float{position:fixed;right:12px;bottom:max(14px,env(safe-area-inset-bottom));z-index:99999}
      .pill{display:flex;align-items:center;gap:7px;border:2px solid #213653;background:#fffdf6;border-radius:28px;box-shadow:0 3px #213653;padding:9px 16px;font-size:15px;white-space:nowrap}
      .float .pill{font-size:14px;padding:7px 12px}
      .pill:hover{background:#ffdf78} .pill:active,#submit:active{transform:translateY(2px);box-shadow:none}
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
      input,textarea{background:white;color:#193450;width:100%;padding:12px 13px;line-height:1.4;border:1.5px solid #afbed3;border-radius:13px;margin-top:6px;min-width:0}
      textarea{display:block;height:132px;resize:vertical}
      .pass{position:relative}#password{padding-right:60px}
      #show{position:absolute;right:5px;bottom:4px;height:40px;font-size:14px;color:#2657b0}
      #rules{font-size:13px;line-height:1.6;margin:8px 0}
      #submit{width:100%;border-radius:15px;background:#235eca;color:white;box-shadow:0 4px #163873;padding:12px;margin:18px 0 6px}
      #change,#inbox{width:100%;color:#2059bc;font-size:15px;margin-top:10px;padding:4px}
      #pay{text-align:center}#codes{display:grid;grid-template-columns:1fr 1fr;gap:8px}#codes label{display:contents}
      #codes input{position:absolute;width:0;opacity:0}#codes span{padding:8px;border-radius:12px;background:#e6edfb;color:#2059bc;font-size:15px;cursor:pointer}
      #codes :checked+span{background:#2059bc;color:#fff}#codes :focus-visible+span{outline:3px solid #79a7ff;outline-offset:2px}
      #codes img{grid-area:2/1/3/3;justify-self:center;width:200px;border-radius:12px}#codes input:not(:checked)~img{display:none}
      #code{display:block;font-size:30px;font-weight:900;letter-spacing:4px;line-height:1.3;user-select:all}
      #list{max-height:50dvh;overflow:auto;font-size:14px}
      #list div{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #d9dfe8}#list span{flex:1;min-width:0;overflow-wrap:anywhere;white-space:pre-line}#list small{display:block;color:#536581}
      #list button{padding:8px 10px;border-radius:10px;background:#e6edfb;color:#2059bc;font-size:14px}
      button:disabled{opacity:.55;cursor:wait} output{display:block;color:#ab331c;font-size:14px;font-weight:650}
      output:not(:empty){margin-top:12px}
      @media(max-width:520px){.pill{padding:7px 10px;font-size:14px}#bar.float{right:7px}.float .pill{font-size:12px;padding:5px 8px}.float svg{display:none}}
    </style>
    <div id="bar" class="${topBar?'':'float'}"><button type="button" id="tip" class="pill">💡 建议</button><button type="button" id="entry" class="pill" ${CHARGE||topBar?'':'hidden'}><svg viewBox="0 0 24 24" fill="#76dbbf" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 21a9 8 0 0 1 18 0Z"/></svg><span>登录</span></button></div>
    <dialog aria-labelledby="title"><div class="panel">
      <button id="close" aria-label="关闭">×</button>
      <div class="brand"><svg viewBox="0 0 24 24" fill="#ffdb5c" stroke="#213653" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z"/></svg>VibeLearn</div>
      <h2><span id="title"></span></h2><p id="hint"></p>
      <form method="dialog">
        <div id="fields">
          <label for="name">用户名</label><input id="name" name="username" pattern="[A-Za-z][A-Za-z0-9_]{3,19}" title="字母开头，4 至 20 位字母、数字或下划线" required maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="字母开头，4–20 位字母、数字或 _">
          <label for="password">密码</label>
          <div class="pass"><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="80" placeholder="请输入密码"><button id="show" type="button">显示</button></div>
          <p id="rules" hidden>8–80 位，大写字母、小写字母、数字、符号至少选三种。请避开用户名、空格、常见或重复组合。</p>
          <div id="repeat" hidden><label for="confirm">确认密码</label><input id="confirm" type="password" maxlength="80" autocomplete="new-password" placeholder="再输入一次密码"></div>
        </div>
        <div id="pay" hidden>
          <div id="codes"><label><input type="radio" name="via" checked><span>微信</span><img alt="微信收款码" data-src="wechat.png"></label><label><input type="radio" name="via"><span>支付宝</span><img alt="支付宝收款码" data-src="alipay.png"></label></div>
          <p>付款金额填 1 元，备注里填写订单号<b id="code"></b>手机上可先长按或截图保存收款码，再用“扫一扫”从相册识别。</p>
        </div>
        <textarea id="text" aria-labelledby="title" maxlength="500" required placeholder="写在这里，最多 500 字"></textarea>
        <div id="list" hidden></div>
        <output role="status"></output><button id="submit" type="submit"></button>
      </form>
      <button id="change" type="button"></button>
      <button id="inbox" type="button">查看建议</button>
    </div></dialog>`
  const get=s=>root.querySelector(s)
  const dialog=get('dialog'), form=get('form'), pass=get('#password'), name=get('#name'), confirm=get('#confirm')
  const status=get('output'), text=get('#text')
  let mode='login'
  const base=document.currentScript.src
  function render(next) {
    mode=next
    const reg=mode==='register', pay=mode==='pay', list=mode==='list', profile=mode==='logout', tip=mode==='suggest', sent=mode==='sent'
    const order=orders[subject], course=SUBJECTS[subject]
    const opened=Object.keys(orders).filter(n=>orders[n].open).map(k=>SUBJECTS[k])
    const [title,hint]={
      login:['登录学习账号',CHARGE?'登录后付 1 元，可解锁一个科目的全部单元。每册前半部分免费。':'课程现在全部免费，不登录也能看。'],
      register:['创建学习账号','无需邮箱或手机号。请用昵称，别填真实姓名。请记好密码，暂不支持找回。'],
      logout:['你好，'+username,(!CHARGE?'':opened.length?'已解锁：'+opened.join('、')+'。':'还没有解锁科目。')+'使用公共设备时，请在离开前退出。'],
      pay:['解锁'+course,`请家长扫码付 1 元，解锁${course}一至六年级的全部单元。`],
      suggest:['说说你的建议','哪里看不懂、有错误、想要什么，都可以写。请不要写姓名、电话等个人信息。'],
      sent:['收到啦，谢谢你！','每一条建议我们都会看。'],
      list:LISTS[kind]
    }[mode]
    get('#title').textContent=title
    get('#hint').textContent=hint
    get('#fields').hidden=name.disabled=pass.disabled=!reg&&mode!=='login'
    text.hidden=text.disabled=!tip
    get('#inbox').hidden=!profile||!admin
    get('#pay').hidden=!pay
    get('#list').hidden=!list
    if(pay){
      get('#code').textContent=order.code
      for(const img of root.querySelectorAll('img:not([src])')){
        img.onerror=()=>{
          img.parentElement.remove()
          const other=get('#codes input')
          if(other)other.checked=true
          else status.textContent='收款码没有加载出来，请先不要付款，稍后再试。'
        }
        img.src=new URL('pay/'+img.dataset.src,base)
      }
    }
    pass.type='password'
    get('#show').textContent='显示'
    pass.autocomplete=reg?'new-password':'current-password'
    pass.minLength=reg?8:1
    confirm.required=reg
    confirm.disabled=!reg
    get('#repeat').hidden=get('#rules').hidden=!reg
    pass.value=confirm.value=''
    status.textContent=!pay?'':order.status==='claimed'?'已提交，正在等待核对。核对后会自动解锁，不用重复付款。':order.status==='rejected'?'没有查到这笔付款。付款后请再点一次“我已付款”。':''
    get('#submit').hidden=list||pay&&order.status==='claimed'
    get('#submit').textContent=pay?'我已付款':profile?'退出登录':tip?'发送':sent?'好的':reg?'注册并登录':'登录'
    get('#change').hidden=profile?!CHARGE||!admin&&unlocked():pay||tip||sent
    get('#change').textContent=list?'返回':profile?(admin?'核对付款':'付 1 元解锁'+course):reg?'已有账号？去登录':'还没有账号？免费注册'
  }
  function account(){
    if(busy)return
    render(signedIn()?'logout':'login')
    if(!dialog.open)dialog.showModal()
    if(!signedIn())name.focus()
  }
  // 会话内的请求：期间锁住按钮，出错显示在弹窗里
  async function run(task){
    if(busy)return
    busy=true
    const buttons=root.querySelectorAll('dialog button')
    buttons.forEach(b=>b.disabled=true)
    status.textContent='正在处理…'
    try{ await task(); if(status.textContent==='正在处理…')status.textContent='' }
    catch(err){ status.textContent=errors[err.message]||'服务暂时不可用，请稍后重试。' }
    finally{ busy=false;buttons.forEach(b=>b.disabled=false) }
  }
  const member=(action,params)=>api({action,session:sessionStorage.getItem(key),...params})
  const openPay=async()=>{ activate(await member('order',{subject}),true); if(!unlocked())render('pay') }
  function pay(){
    if(busy)return
    render('logout')
    if(!dialog.open)dialog.showModal()
    run(openPay)
  }
  // 管理员的两个列表：标题、说明、空列表提示，以及每一行的正文、附注和按钮。点按钮提交后，用返回的新列表重画。
  const when=at=>new Date(at).toLocaleString('zh-CN')
  const LISTS={
    orders:['核对付款','对照微信或支付宝账单里的备注订单号。“没收到”会收回权限。','还没有人提交付款。',
      o=>[`${o.code} · ${SUBJECTS[o.subject]} · ${o.name} · ${when(o.at)} · ${{claimed:'待核对',paid:'已收到',rejected:'没收到'}[o.status]}`,'',
        [['paid','已收到'],['rejected','没收到']].filter(([v])=>v!==o.status).map(([status,label])=>[label,'review',{code:o.code,status}])]],
    suggestions:['收到的建议','点“处理好了”，这一条就不再显示。','还没有新的建议。',
      t=>[t.body,`${t.page} · ${t.name||'游客'} · ${when(t.at)}`,[['处理好了','resolve',{id:t.id}]]]]
  }
  let kind='orders'
  async function openList(next,action=next,params){
    const {list}=await member(action,params)
    kind=next
    render('list')
    get('#list').replaceChildren(...list.map(item=>{
      const [body,note,buttons]=LISTS[next][3](item)
      const row=document.createElement('div'), line=document.createElement('span'), small=document.createElement('small')
      small.textContent=note
      line.append(body,small)
      row.append(line,...buttons.map(([label,...send])=>{
        const b=document.createElement('button')
        b.type='button'
        b.textContent=label
        b.onclick=()=>run(()=>openList(next,...send))
        return b
      }))
      return row
    }))
    if(!list.length)get('#list').textContent=LISTS[next][2]
  }
  // 提建议不用登录。顺带记下在哪个页面、停在哪一节，方便找到问题。
  let page=''
  function suggest(){
    if(busy)return
    const heading=[...document.querySelectorAll('h1,h2')].filter(h=>{const r=h.getBoundingClientRect();return r.height&&r.top<innerHeight/2}).pop()
    page=[document.title,heading?.innerText].filter(Boolean).join(' · ').replace(/\s+/g,' ').slice(0,200)
    render('suggest')
    if(!dialog.open)dialog.showModal()
    text.focus()
  }
  get('#tip').onclick=suggest
  // 英语课件和时光书的对战占满屏幕，悬浮按钮会压住别的按钮，所以改放进它们自己的工具栏。点了先暂停游戏。
  const BARS=[['#app footer','pill'],['#view .bar','back'],['.hud','energy','height:auto;padding:.35em .7em']]
  const put=()=>{
    for(const [at,cls,css=''] of BARS){
      const bar=document.querySelector(at)
      if(!bar || bar.querySelector('.vl-tip'))continue
      const b=document.createElement('button')
      b.className=cls+' vl-tip'
      b.style.cssText=css
      b.textContent='💡 建议'
      b.onclick=e=>{
        e.stopPropagation()
        document.querySelector('[data-act="pause"],[data-do="pauseBattle"]')?.click()
        suggest()
      }
      bar.lastElementChild.before(b)
    }
    get('#tip').hidden=!!document.querySelector('.vl-tip')
  }
  const watch=new MutationObserver(put)
  for(const el of document.querySelectorAll('#app,#view,main'))watch.observe(el,{childList:true})
  put()
  get('#entry').onclick=account
  get('#close').onclick=()=>dialog.close()
  dialog.onclose=()=>{form.reset();status.textContent=''}
  dialog.addEventListener('keydown',e=>e.stopPropagation())
  get('#change').onclick=()=>{
    if(mode==='list')return account()
    if(mode==='logout')return run(admin?()=>openList('orders'):openPay)
    render(mode==='login'?'register':'login')
    name.focus()
  }
  get('#inbox').onclick=()=>run(()=>openList('suggestions'))
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
  get('#show').onclick=()=>{
    pass.type=pass.type==='password'?'text':'password'
    get('#show').textContent=pass.type==='text'?'隐藏':'显示'
  }
  const errors={name:'用户名请用字母开头，仅含字母、数字和下划线，共 4–20 位。',weak:'密码太容易猜到。请增加不同字符，避开连续数字和常见词组。',rejected:'用户名或密码不正确。',unavailable:'用户名不可用，请换一个。',limited:'尝试过多，请 10 分钟后再试。',expired:'登录已过期，请刷新页面重新登录。',denied:'只有管理员可以查看。'}
  async function api(params){
    const res=await fetch(endpoint,{method:'POST',body:new URLSearchParams(params),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(16000)})
    const data=await res.json()
    if(!res.ok)throw Error(data.error)
    return data
  }
  function activate(data,keep){
    if(!data.name||!(data.expires>Date.now()))throw Error('expired')
    expires=data.expires
    username=data.name
    orders=data.orders||{}
    admin=!!data.admin
    get('#entry span').textContent='我的账号'
    for(const el of document.querySelectorAll('[data-vl-lock]')) el.removeAttribute('data-vl-lock')
    document.querySelectorAll('.vl-unlock,.vl-badge').forEach(el=>el.remove())
    lock()
    if(dialog.open&&(unlocked()||!keep))dialog.close()
    clearTimeout(timer)
    timer=setTimeout(()=>{if(!signedIn())location.reload()},expires-Date.now()+500)
  }
  let timer=0
  form.onsubmit=e=>{
    e.preventDefault()
    if(mode==='register' && pass.value!==confirm.value){status.textContent='两次密码不一致。';confirm.focus();return}
    if(mode==='sent')return dialog.close()
    run(async()=>{
      if(mode==='suggest'){
        await api({action:'suggest',text:text.value,page,session:sessionStorage.getItem(key)||''})
        render('sent')
        return
      }
      if(mode==='pay'){
        activate(await member('claim',{subject}),true)
        if(!unlocked())render('pay')
        return
      }
      if(mode==='logout'){
        await member('logout')
        sessionStorage.removeItem(key)
        location.reload()
        return
      }
      const data=await api({action:mode,name:name.value.trim(),password:pass.value})
      sessionStorage.setItem(key,data.session)
      activate(data,true)
      if(!unlocked())await openPay()
      else if(dialog.open)dialog.close()
    })
  }
  // 只限制站内单元入口，教材源文件仍公开。
  const style=document.createElement('style')
  style.textContent=`
    [data-vl-lock="lesson"] > *:not(.vl-unlock),[data-vl-lock="lesson"] ~ section{display:none!important}
    [data-vl-lock="lesson"]{display:block!important;min-height:0!important}
    .vl-unlock{display:none}
    [data-vl-lock]>.vl-unlock{display:block;margin:16px auto;padding:12px 18px;background:#174b60;color:white;border:0;border-radius:16px;font:bold 16px system-ui;cursor:pointer}
    [data-vl-lock="entry"]{filter:saturate(.45)}
    [data-vl-lock="entry"]>.vl-badge{display:inline-block!important;background:#173950;color:white;font:bold 12px/1.6 system-ui;padding:1px 6px;border-radius:10px;pointer-events:none}
    .isle>.vl-badge,.node>.vl-badge{position:absolute!important;right:0;top:0;z-index:10}
    .vl-badge{display:none!important}
  `
  document.head.append(style)
  // 数学：从后半册第一个单元起，后面的实践、易错题和复习一起锁。分篇（u7a、u7b）共用一个单元号。
  const units=[...document.querySelectorAll('section[id^=u]')]
  const no=el=>parseInt(el.id.slice(1))
  const late=units.find(el=>no(el)>Math.ceil(new Set(units.map(no)).size/2))
  function mark(el){
    if(el.hasAttribute('data-vl-lock')) return
    el.dataset.vlLock='entry'
    const badge=document.createElement('span')
    badge.className='vl-badge'
    badge.textContent='🔒'
    el.append(badge)
  }
  function lock(){
    if(unlocked()) return
    if(late){
      if(!late.dataset.vlLock){
        late.dataset.vlLock='lesson'
        const btn=document.createElement('button')
        btn.className='vl-unlock'
        btn.textContent=signedIn()?`🔒 付 1 元解锁${SUBJECTS[subject]}全部单元`:'🔒 登录解锁后半册'
        late.prepend(btn)
      }
      const link=`a[href="#${late.id}"]`
      document.querySelectorAll(link+','+link+'~a').forEach(mark)
    }
    const nodes=[...document.querySelectorAll('#app .node[data-u]')]
    nodes.slice(Math.ceil(nodes.length/2)).forEach(mark)
    const count=document.querySelectorAll('#app .isle[data-act]').length
    if(count) englishCount=count
    if(englishCount) for(const el of document.querySelectorAll('[data-act]')){
      const m=el.dataset.act.match(/^(?:unit|play|hard|explore|match) (\d+)$/)
      if(m && Number(m[1])>=Math.ceil(englishCount/2) || el.dataset.act==='projects 1') mark(el)
    }
  }
  let englishCount=0
  lock()
  const app=document.getElementById('app')
  if(CHARGE && (app || late)){
    const observer=new MutationObserver(records=>{
      if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1 && !n.matches('.vl-badge,.vl-unlock')))) lock()
    })
    observer.observe(document.body,{childList:true,subtree:true})
  }
  document.addEventListener('click',e=>{
    if(!unlocked() && e.target.closest?.('[data-vl-lock]')){
      e.preventDefault()
      e.stopImmediatePropagation()
      signedIn()?pay():account()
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
