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
test('点“我已付款”只发一封提醒，发信失败不影响开通',async t=>{
  Object.assign(process.env,{VL_AUTH:'test',VL_PUB:'test',VL_MAIL_USER:'me@qq.com',VL_MAIL_PASS:'x'})
  const mailer=require(require.resolve('nodemailer',{paths:[__dirname+'/webAccount']}))
  const sent=[]
  let fresh=true,broken=false
  t.mock.method(console,'error',()=>{})
  t.mock.method(mailer,'createTransport',o=>({sendMail:async m=>{if(broken)throw Error('down');sent.push({host:o.host,...m})}}))
  t.mock.method(global,'fetch',async()=>({ok:true,json:async()=>({name:'kid',fresh,orders:{math:{code:'012345',open:true}}})}))
  const claim=()=>main({action:'claim',session:'0'.repeat(64),subject:'math'})
  assert.equal((await claim()).statusCode,200)
  assert.equal(sent.length,1)
  assert.equal(sent[0].host,'smtp.qq.com')
  assert.equal(sent[0].to,'me@qq.com')
  assert.match(sent[0].subject,/012345（数学）/)
  fresh=false
  await claim()
  assert.equal(sent.length,1)
  fresh=broken=true
  assert.equal((await claim()).statusCode,200)
})
test('不登录也能提建议，发邮件受限额控制，发信失败不影响保存',async t=>{
  Object.assign(process.env,{VL_AUTH:'test',VL_PUB:'test',VL_MAIL_USER:'me@qq.com',VL_MAIL_PASS:'x'})
  const mailer=require(require.resolve('nodemailer',{paths:[__dirname+'/webAccount']}))
  const sent=[],saved=[]
  let out={mail:true,name:null},broken=false
  t.mock.method(console,'error',()=>{})
  t.mock.method(mailer,'createTransport',()=>({sendMail:async m=>{if(broken)throw Error('down');sent.push(m)}}))
  t.mock.method(global,'fetch',async(url,req)=>{saved.push(JSON.parse(req.body).payload);return {ok:true,json:async()=>out}})
  const suggest=async more=>(await main({action:'suggest',text:'第 9 题\n答案不对',page:'四上数学',...more})).statusCode
  for(const text of ['',' \n ','字'.repeat(501),undefined])assert.equal(await suggest({text}),400)
  assert.equal(saved.length,0)
  assert.equal(await suggest(),200)
  assert.deepEqual([saved[0].op,saved[0].text,saved[0].sid],['suggest','第 9 题\n答案不对',null])
  assert.equal(sent[0].subject,'新建议：第 9 题 答案不对')
  assert.match(sent[0].text,/页面：四上数学\n来自：游客/)
  out={mail:false}
  assert.equal(await suggest(),200)
  assert.equal(sent.length,1)
  out={mail:true}
  broken=true
  assert.equal(await suggest({session:'0'.repeat(64)}),200)
  assert.equal(saved.at(-1).sid.length,64)
  out={limited:true}
  assert.equal(await suggest(),429)
})
