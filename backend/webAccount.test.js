const {test}=require('node:test')
const assert=require('node:assert/strict')
const {main}=require('./webAccount')
test('账号格式、弱密码、服务端会话与退出',async t=>{
  process.env.VL_AUTH='test'
  process.env.VL_PUB='test'
  const accounts=new Map(),sessions=new Map()
  t.mock.method(global,'fetch',async(url,req)=>{
    const {payload:p}=JSON.parse(req.body)
    assert.ok(!('password' in p))
    let out={}
    if(p.op==='begin')out=accounts.get(p.name)||{}
    if(p.op==='register'||p.op==='login'){
      if(p.op==='register')accounts.set(p.name,{salt:p.salt,digest:p.digest})
      out={name:p.name,expires:Date.now()+7200000}
      sessions.set(p.sid,out)
    }
    if(p.op==='verify')out=sessions.get(p.sid)||{}
    if(p.op==='logout')sessions.delete(p.sid)
    return {ok:true,json:async()=>out}
  })
  const user={action:'register',name:'TestOwl',password:'Ra5!dW9q'}
  for(const password of ['Ra5!dW9','123456789012','Password!12345','aAaAaA1!aAaAaA1!','Testowl#2098!','qwertyAv3!igM']){
    assert.equal((await main({...user,password})).statusCode,400)
  }
  assert.equal((await main({...user,name:'1bad'})).statusCode,400)
  assert.equal((await main(user)).statusCode,200)
  assert.equal(accounts.get('testowl').digest.length,128)
  assert.equal((await main({...user,action:'login',password:'wrong'})).statusCode,401)
  const {session}=JSON.parse((await main({...user,action:'login'})).body)
  assert.equal(session.length,64)
  assert.ok(!sessions.has(session))
  assert.equal((await main({action:'verify',session})).statusCode,200)
  assert.equal((await main({action:'logout',session})).statusCode,200)
  assert.equal((await main({action:'verify',session})).statusCode,401)
})
