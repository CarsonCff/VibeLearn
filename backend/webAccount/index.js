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
  const {VL_AUTH:key,VL_PUB:apikey} = process.env
  if (!key || !apikey) throw Error('config')
  const res = await fetch(rpc,{
    method:'POST',headers:{'Content-Type':'application/json',apikey,Authorization:'Bearer '+apikey},
    body:JSON.stringify({payload:{...params,key}}),redirect:'error',signal:AbortSignal.timeout(4900)
  })
  if(!res.ok) throw Error('storage')
  return res.json()
}
function strong(password,name) {
  const p=password.toLowerCase()
  return password.length>=12 && password.length<=80 && !/\s/.test(password) &&
    [/[a-z]/,/[A-Z]/,/[0-9]/,/[^a-zA-Z0-9]/].filter(r=>r.test(password)).length>=3 &&
    new Set(p).size>=7 && !p.includes(name) &&
    !/(?:password|qwerty|123456|abcdef|vibelearn|admin123|iloveyou|letmein|(.)\1{4}|^(.{1,6})\2+$)/.test(p)
}
exports.main = async (event={}) => {
  try {
    const {action,session,password}=event
    if(action==='logout'||action==='verify'){
      if(typeof session!=='string'||!/^[0-9a-f]{64}$/.test(session)) return reply(401,{error:'expired'})
      const data=await db({op:action,sid:digest(session)})
      return action==='logout'||data.name ? reply(200,data) : reply(401,{error:'expired'})
    }
    if(!['login','register'].includes(action))return reply(400,{error:'invalid'})
    const name=typeof event.name==='string'?event.name.trim().toLowerCase():''
    if(!/^[a-z][a-z0-9_]{3,19}$/.test(name))return reply(400,{error:'name'})
    if(typeof password!=='string'||password.length>80||!password)return reply(400,{error:'invalid'})
    if(action==='register'&&!strong(password,name))return reply(400,{error:'weak'})
    const client=crypto.createHmac('sha256',process.env.VL_AUTH).update(process.env.TCB_SOURCE_IP||'unknown').digest('hex')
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
