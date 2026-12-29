'use strict'
const crypto = require('node:crypto')
const scrypt = require('node:util').promisify(crypto.scrypt)
const rpc = 'https://vibelearn-d1gjm4xe33618a254.api.tcloudbasegateway.com/v1/rdb/rest/rpc/vl_account'
const headers = {
  'Content-Type':'application/json; charset=utf-8',
  'Access-Control-Allow-Origin':'https://carsoncff.github.io',
  'Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff'
}
const reply = (statusCode,data) => ({isBase64Encoded:false,statusCode,headers,body:JSON.stringify(data)})
const digest = value => crypto.createHash('sha256').update(value).digest('hex')
const random = () => crypto.randomBytes(32).toString('hex')
async function db(params) {
  const {VL_AUTH:key,VL_PUB:apikey,VL_ADMIN:admin} = process.env
  if (!key || !apikey) throw Error('config')
  const res = await fetch(rpc,{
    method:'POST',headers:{'Content-Type':'application/json',apikey,Authorization:'Bearer '+apikey},
    body:JSON.stringify({payload:{...params,key,admin}}),redirect:'error',signal:AbortSignal.timeout(4900)
  })
  if(!res.ok) throw Error('storage')
  return res.json()
}
// 用自己的邮箱给自己发提醒。发信失败不影响开通和保存。
async function notify(subject,text) {
  const {VL_MAIL_USER:user,VL_MAIL_PASS:pass,VL_MAIL_HOST:host} = process.env
  if(!user || !pass) return
  try {
    await require('nodemailer').createTransport({
      host:host||'smtp.'+user.split('@')[1],port:465,secure:true,auth:{user,pass},
      connectionTimeout:4000,greetingTimeout:4000,socketTimeout:4000
    }).sendMail({from:user,to:user,subject,text:text+'\n\nhttps://carsoncff.github.io/VibeLearn/'})
  } catch(err) { console.error('mail',err.code||err.message) }
}
function claimed(name,subject,code) {
  const title={yuwen:'语文',math:'数学',english:'英语'}[subject]
  return notify(`待核对付款 1 元：${code}（${title}）`,`用户 ${name} 说已付 1 元解锁${title}，订单号 ${code}。\n\n这封邮件不代表钱已到账。请在微信或支付宝账单里找备注为 ${code} 的 1 元，再到网站“我的账号 → 核对付款”里确认。\n\n已先开通 24 小时，不处理会自动锁上。`)
}
function strong(password,name) {
  const p=password.toLowerCase()
  return password.length>=8 && password.length<=80 && !/\s/.test(password) &&
    [/[a-z]/,/[A-Z]/,/[0-9]/,/[^a-zA-Z0-9]/].filter(r=>r.test(password)).length>=3 &&
    new Set(p).size>=7 && !p.includes(name) &&
    !/(?:password|qwerty|123456|abcdef|vibelearn|admin123|iloveyou|letmein|(.)\1{4}|^(.{1,6})\2+$)/.test(p)
}
exports.main = async (event={}) => {
  try {
    const {action,session,password}=event
    const member=typeof session==='string'&&/^[0-9a-f]{64}$/.test(session)
    const client=crypto.createHmac('sha256',process.env.VL_AUTH).update(process.env.TCB_SOURCE_IP||'unknown').digest('hex')
    // 提建议不用登录，登录了就带上用户名
    if(action==='suggest'){
      const [text,page]=[event.text,event.page].map(v=>typeof v==='string'?v.trim():'')
      if(!text||text.length>500||page.length>200)return reply(400,{error:'invalid'})
      const data=await db({op:action,client,sid:member?digest(session):null,text,page})
      if(data.limited)return reply(429,{error:'limited'})
      if(data.mail)await notify(`新建议：${text.replace(/\s+/g,' ').slice(0,30)}`,`${text}\n\n页面：${page}\n来自：${data.name||'游客'}\n\n登录网站后，在“我的账号 → 查看建议”里可以看到全部建议。`)
      return reply(200,{ok:true})
    }
    if(['logout','verify','order','claim','orders','review','suggestions','resolve'].includes(action)){
      if(!member) return reply(401,{error:'expired'})
      const {subject,code,status,id}=event
      if(['order','claim'].includes(action)&&!['yuwen','math','english'].includes(subject))return reply(400,{error:'invalid'})
      if(action==='review'&&(!/^\d{6}$/.test(code)||!['paid','rejected'].includes(status)))return reply(400,{error:'invalid'})
      if(action==='resolve'&&!/^\d{1,9}$/.test(id))return reply(400,{error:'invalid'})
      const data=await db({op:action,sid:digest(session),subject,code,status,id})
      if(data.fresh)await claimed(data.name,subject,data.orders[subject].code)
      if(data.denied)return reply(403,{error:'denied'})
      return action==='logout'||data.name||data.list ? reply(200,data) : reply(401,{error:'expired'})
    }
    if(!['login','register'].includes(action))return reply(400,{error:'invalid'})
    const name=typeof event.name==='string'?event.name.trim().toLowerCase():''
    if(!/^[a-z][a-z0-9_]{3,19}$/.test(name))return reply(400,{error:'name'})
    if(typeof password!=='string'||password.length>80||!password)return reply(400,{error:'invalid'})
    if(action==='register'&&!strong(password,name))return reply(400,{error:'weak'})
    const row=await db({op:'begin',name,client})
    if(row.limited)return reply(429,{error:'limited'})
    const salt=action==='login'&&row.salt?row.salt:random()
    const result=await scrypt(password,Buffer.from(salt,'hex'),64,{N:32768,r:8,p:3,maxmem:64*1024*1024})
    if(action==='login'&&(!row.digest||!crypto.timingSafeEqual(result,Buffer.from(row.digest,'hex'))))
      return reply(401,{error:'rejected'})
    const token=random()
    const data=await db({op:action,name,salt,digest:result.toString('hex'),sid:digest(token)})
    if(data.rejected)return reply(409,{error:'unavailable'})
    if(!data.name||!data.expires)throw Error('storage')
    return reply(200,{...data,session:token})
  } catch { return reply(503,{error:'busy'}) }
}
