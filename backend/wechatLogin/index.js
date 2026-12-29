'use strict'
const crypto = require('node:crypto')
const origin = 'https://carsoncff.github.io'
const redirect = origin + '/VibeLearn/wechat.html'
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff'
}
const reply = (statusCode, data) => ({
  isBase64Encoded: false, statusCode, headers, body: JSON.stringify(data)
})
const hash = value => crypto.createHash('sha256').update(value).digest('hex')
const valid = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)

exports.main = async event => {
  const { WX_APP_ID: appid, WX_APP_SECRET: secret } = process.env
  if (!/^wx[0-9a-f]{16}$/.test(appid || '') || !secret || secret.length < 24)
    return reply(503, {error:'not_configured'})
  const now = Math.floor(Date.now()/1000)
  const sign = (scope, value) => crypto.createHmac('sha256', secret)
    .update(['VibeLearn', appid, scope, value].join(':')).digest('hex')
  function matches(scope, value, signature) {
    return valid(signature) && crypto.timingSafeEqual(Buffer.from(sign(scope,value)), Buffer.from(signature))
  }
  const {action, challenge, verifier, state, code, session} = event || {}
  if (action === 'start' && valid(challenge)) {
    const exp = now + 300
    const state = exp + sign('state', exp + challenge)
    const query = new URLSearchParams({appid,redirect_uri:redirect,response_type:'code',scope:'snsapi_login',state})
    return reply(200,{state,url:'https://open.weixin.qq.com/connect/qrconnect?'+query+'#wechat_redirect'})
  }
  if (action === 'verify' && typeof session === 'string' && session.length === 140) {
    const [user,exp,sig] = session.split('.')
    if (valid(user) && /^\d{10}$/.test(exp) && Number(exp)>now && matches('course',user+'.'+exp,sig))
      return reply(200,{expires:Number(exp)*1000})
  }
  if (action === 'exchange' && valid(verifier) && typeof state === 'string' &&
      /^\d{10}[a-f0-9]{64}$/.test(state) && typeof code === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(code)) {
    const exp = state.slice(0,10)
    if (Number(exp)<=now || !matches('state',exp+hash(verifier),state.slice(10))) return reply(401,{error:'expired'})
    try {
      const params = new URLSearchParams({appid,secret,code,grant_type:'authorization_code'})
      const res = await fetch('https://api.weixin.qq.com/sns/oauth2/access_token?'+params,
        {signal:AbortSignal.timeout(7000),redirect:'error'})
      if (!res.ok) throw Error()
      const result = await res.json()
      if (!result.errcode && result.access_token && typeof result.openid === 'string' && result.openid) {
        // Each app/openid pair maps to a stable pseudonymous course identity.
        const user = hash(appid+':'+result.openid)
        const expires = now+7200
        const data = user+'.'+expires
        return reply(200,{session:data+'.'+sign('course',data),expires:expires*1000})
      }
    } catch { return reply(502,{error:'unavailable'}) }
  }
  return reply(401,{error:'invalid'})
}
