;(async () => {
  'use strict'
  const callback = location.pathname.endsWith('/wechat.html')


  if (!callback) return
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
})()
