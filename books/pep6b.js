// 人教版 PEP（三年级起点，2024 新版）六年级下册 · 英语年轮农场
// 已查实的单元名：Happy together / Our traditions / Then and now / Great inventions
// 人教社官方《新教材简介》写明：三上至六上每册 6 个教学单元 + 1 个复习单元，
// 六年级下册只有 4 个教学单元 + 1 个总复习单元。所以本册没有第 5、6 单元，
// 第五站做的是那个总复习单元（Recycle），把前四站的说法合起来回顾一遍。
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['欢聚花园','Happy together','在一起的日子',
 'together一起 friend朋友 friendship友谊 share分享 help帮助 kind友善的 patient有耐心的 quarrel争吵 forgive原谅 trust信任 team团队 classmate同学 memory回忆 miss想念 smile微笑 support支持 promise承诺 always总是',
 't:team团队 t:trust信任 d:day白天 d:dream梦想','读 team、trust，舌尖弹开送出一股气，喉咙不抖；读 day、dream，舌头位置一样，但喉咙要抖起来。',
 '给一位同学写三句话：以前我们常做什么、现在做什么、以后想一起做什么。',
 ['What did you use to do together?','你们以前常一起做什么？','We used to play ball games after class.','我们以前下课常一起打球。','used to 表示过去常常做，现在不做了。'],
 ['Why were you sad yesterday?','你昨天为什么不开心？','Because my friend and I had a quarrel.','因为我和朋友吵架了。','were 是 are 的过去式；because 后面说原因。'],
 ['How can we stay good friends?','我们怎样才能一直是好朋友？','We should listen to each other.','我们应该互相倾听。','should 表示建议；each other 表示彼此。'],
 ['Are you going to the same middle school?','你们会上同一所中学吗？','No, but we will write to each other.','不会，但我们会互相写信。','will 加动词原形，表示将来要做的事。'],
 'She always smiles at her classmates.'],

 ['年味画室','Our traditions','我们的传统节日',
 'tradition传统 festival节日 Spring_Festival春节 lantern灯笼 dumpling饺子 mooncake月饼 dragon龙 red红色的 lucky幸运的 couplet春联 paper纸 cut剪 brush毛笔 celebrate庆祝 custom风俗 family家人 moon月亮 past过去',
 'm:moon月亮 m:money钱 n:noodle面条 n:new新的','读 moon、money 要闭上嘴，声音从鼻子出来；读 noodle、new 嘴巴张开，舌尖顶住上牙床。',
 '挑一个节日，用三句话写成小海报：人们做什么、吃什么、为什么这样做。',
 ['What do people do at the Spring Festival?','人们在春节做什么？','They put up red couplets on the door.','他们在门上贴红春联。','讲习俗用一般现在时，people 当复数用。'],
 ['Were lanterns made of paper in the past?','以前的灯笼是纸做的吗？','Yes. Most of them were made by hand.','是的，大多是手工做的。','be made of 表示用什么做的；were made 是过去的被动说法。'],
 ['Which festival do you like best?','你最喜欢哪个节日？','I like the Mid-Autumn Festival best.','我最喜欢中秋节。','like … best 表示最喜欢，节日名前面要加 the。'],
 ['Why is red a lucky colour?','为什么红色是幸运的颜色？','Because people believe it brings good luck.','因为人们相信它带来好运。','Why 用 Because 回答；bring 表示带来。'],
 'My grandma cuts paper flowers every winter.'],

 ['今昔教室','Then and now','今昔对比看变化',
 'past过去 now现在 change变化 before以前 ago以前 modern现代的 village村庄 city城市 road路 bus公交车 bike自行车 letter信件 phone电话 school学校 different不同的 same相同的 remember记得 faster更快的',
 'h:hill小山 h:house房子 w:walk走路 w:wait等待','读 hill、house，只轻轻呼出一口气；读 walk、wait，嘴巴先噘圆，再一下子张开。',
 '采访家里的长辈，问出三件“以前有、现在没有”的事，用 used to 写下来。',
 ['What was your school like before?','你们学校以前是什么样的？','It used to be a small wooden house.','以前是一间小木屋。','used to be 表示过去是，现在已经不是了。'],
 ['Did people write letters in the past?','以前人们写信吗？','Yes, they did. Now they send messages.','写的，现在他们发消息。','过去的事用 did 提问；now 引出现在的情况。'],
 ['Is the road the same as before?','这条路和以前一样吗？','No. It is much wider now.','不一样，现在宽多了。','the same as 表示和……一样；much 用来加强比较级。'],
 ['How did your grandpa go to work?','你爷爷以前怎么去上班？','He went by bike. It took him an hour.','他骑自行车，要花一个小时。','went 是 go 的过去式；It took him 表示花了他多少时间。'],
 'My father remembers the old bus station.'],

 ['发明小铺','Great inventions','了不起的发明',
 'invention发明 invent发明 inventor发明家 paper纸 printing印刷 compass指南针 wheel轮子 clock钟 computer电脑 phone手机 light电灯 engine发动机 useful有用的 important重要的 discover发现 build制造 machine机器 future未来',
 'k:kite风筝 k:key钥匙 c:clock钟 c:computer电脑','kite、key 开头写的是 k，clock、computer 开头写的是 c，可是它们读出来都是 /k/ 这个音。',
 '挑一样身边的发明，用 It was invented … 和 It is used for … 各说一句。',
 ['When was paper invented?','纸是什么时候发明的？','It was invented in China long ago.','很久以前在中国发明的。','was invented 是被动的说法，表示“被发明”。'],
 ['Who invented printing?','是谁发明了印刷术？','Bi Sheng did, about a thousand years ago.','毕昇，大约一千年前。','Who 问人，回答可以用 did 代替前面说过的动词。'],
 ['What is this machine used for?','这台机器是做什么用的？','It is used for making paper.','它是用来造纸的。','be used for 后面接动词加 ing，说明用途。'],
 ['What will be invented in the future?','将来会发明出什么？','Maybe robots that can cook for us.','也许是能给我们做饭的机器人。','will be invented 表示将来会被发明出来。'],
 'The compass helps sailors find the way.'],

 ['铃声小站','Recycle: Mike\u2019s happy days','把这一年回顾一遍',
 'remember记得 happy快乐的 year学年 class班级 together一起 grow长大 photo照片 letter信件 goodbye再见 thank感谢 teacher老师 classmate同学 middle_school中学 future未来 hope希望 keep保持 visit看望 diary日记',
 'g:grow长大 g:goodbye再见 h:happy快乐的 h:hope希望','读 grow、goodbye，舌根先抵住上颚再放开，喉咙要抖；读 happy、hope，只从喉咙轻轻呼出一口气，舌头不动。',
 '给同学写一张毕业卡：回忆一件事、谢一个人、说一句祝福，三句话写完。',
 ['What do you remember best this year?','这一年你印象最深的是什么？','I remember the day we won the match.','我记得我们赢下比赛那天。','remember 后面可以接一个名词，也可以接一整句话。'],
 ['Who taught you to write couplets?','谁教你写春联的？','Our art teacher did. It was great fun.','是美术老师教的，特别好玩。','问 Who 做主语时，回答可以用 did 顶替前面那个动词。'],
 ['Has the playground changed a lot?','操场变化大吗？','Yes. It used to be much smaller.','变化挺大，以前小多了。','used to be 说过去的样子；much 用来加强比较级。'],
 ['What will you do in middle school?','上了中学你打算做什么？','I will keep in touch with everyone.','我会和大家保持联系。','will 后面接动词原形；keep in touch 表示保持联系。'],
 'The bell rings at eight every morning.'],
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['以前和现在','used to 加动词原形，表示过去常常做、现在不做了。','说将来的打算用 will 或 be going to，后面都接动词原形。','和同桌各写三句 We used to …，再加一句 We will …，拼成一张友谊卡。'],
 ['节日怎么说','讲风俗用一般现在时：People eat dumplings at the Spring Festival.','be made of 说材料，被动的过去式是 was / were made。','做一张节日海报，写三句话：做什么、吃什么、为什么。'],
 ['今昔对比','问过去用 Did …? 回答 Yes, they did. / No, they didn\u2019t.','the same as 表示相同，different from 表示不同；much wider 表示宽多了。','找一张老照片和一张新照片，用四句英文说出两处变化。'],
 ['被发明出来','被动语态：was / were 加过去分词，表示“被……”。','问用途用 What is it used for? 回答用 It is used for 加动词 ing。','给一样发明做名片：谁发明的、什么时候、用来做什么。'],
 ['把一年合起来看','回忆用 I remember …，后面接名词或接一整句话都行。','问“谁做的”用 Who …?，回答可以用 did 顶替前面那个动词。','把这一年的四件事按时间排好，一件写一句英文，拼成一张毕业卡。']
]

;[
 [
 ['听线索做判断','We used to play ball games, but now we read in the library.',['他们的课间活动变了','他们一直在打球','他们从不看书'],'used to 说的是过去，now 说的是现在，前后不一样。'],
 ['说以前常常打球','We ___ to play ball games.','used','use','using','过去常常做用 used to。'],
 ['说明吵架的原因','I was sad ___ we had a quarrel.','because','so that','why','说原因用 because。'],
 ['说将来会写信','We ___ write to each other.','will','will to','are will','will 后面接动词原形。'],
 ['找出 d 开头喉咙会抖的词','摸着喉咙读','dream','team','trust','dream 开头的 d 喉咙要振动。']
 ],[
 ['听线索猜节日','People eat mooncakes and look at the full moon.',['the Mid-Autumn Festival','the Spring Festival','New Year\u2019s Day'],'吃月饼又赏满月，说的是中秋节。'],
 ['说人们贴春联','People ___ up red couplets.','put','puts','putting','people 当复数，动词用原形。'],
 ['说灯笼是纸做的','The lanterns were made ___ paper.','of','by','for','说材料用 be made of。'],
 ['说最喜欢的节日','I like the Spring Festival ___.','best','the best of all most','better than','最喜欢用 like … best。'],
 ['找出 m 要闭嘴的词','声音从鼻子出来','money','noodle','new','money 开头的 m 要闭上嘴。']
 ],[
 ['听线索做判断','The road was narrow before, and now two buses can pass.',['路变宽了','路变窄了','路没有变'],'以前窄，现在能过两辆车，说明变宽了。'],
 ['说学校以前是木屋','It ___ to be a wooden house.','used','uses','using','过去是什么样用 used to be。'],
 ['问以前人们写不写信','___ people write letters in the past?','Did','Do','Are','问过去用 Did。'],
 ['说现在宽多了','It is ___ wider now.','much','very','many','加强比较级用 much。'],
 ['找出 w 要噘圆嘴的词','先噘圆再张开','wait','hill','house','wait 开头的 w 要先把嘴噘圆。']
 ],[
 ['听线索做判断','Bi Sheng made the first printing about a thousand years ago.',['印刷术发明得很早','印刷术是去年发明的','印刷术还没发明'],'一千年前，说明发明得很早。'],
 ['说纸是被发明的','Paper ___ invented in China.','was','did','is inventing','被动用 was 加过去分词。'],
 ['说明用途','It is used ___ making paper.','for','to make of','with','用途用 be used for 加动词 ing。'],
 ['说将来会被发明','New robots ___ be invented.','will','will to','are will','will 后面接动词原形 be。'],
 ['找出和 kite 开头读音相同的词','都读 /k/','clock','noodle','wait','clock 的 c 和 kite 的 k 读出来都是 /k/。']
 ],[
 ['听线索做判断','We used to be in different classes, but now we sit together.',['他们现在坐在一起','他们一直同班','他们吵架了'],'used to 说过去不同班，now 说现在坐在一起。'],
 ['说记得赢球那天','I ___ the day we won.','remember','remembers','remembering','主语是 I，动词用原形。'],
 ['用 did 顶替前面的动词','Who taught you? Our art teacher ___.','did','does','do','回答过去的事，用 did 顶替 taught。'],
 ['说操场以前小多了','It used to be ___ smaller.','much','very','many','加强比较级用 much。'],
 ['找出 h 开头只呼气的词','摸着喉咙读','hope','grow','goodbye','hope 开头的 h 只呼一口气，喉咙不抖。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'dusk',
 title:'英语年轮农场', grade:'六年级下册', icon:'🕰️', key:'english-pep6b-1',
 blurb:'一起开心、过传统节日、看今昔变化、聊伟大发明，最后把一年回顾一遍。五站年轮农场，小学英语收个尾。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-3900e0248c37d353.webp',
 titles:['友谊翻翻乐','年味热气球','今昔飞行队','发明看图猜','毕业小邮差'],
 rooms:[0,2,3,1,0,2],
 modes:['memory','floaters','flight','pictures','post','storm']
}
// 从春日农场这张图的八格里挑了五格，热点都是画面里真实画着的东西。
const landmarks=[
[1212,65,[1330,238,'slide','滑梯','We used to line up at the slide together.','我们以前常一起在滑梯旁排队。'],[1458,237,'dog','狗','The dog waits for us after class.','下课后小狗在等我们。'],[1558,258,'swing','秋千','Let\u2019s take turns on the swing.','我们轮流荡秋千吧。'],[1412,330,'ball','球','We will play ball games in middle school too.','上了中学我们也会一起打球。']],
[1212,440,[1442,508,'rainbow','彩虹','A paper rainbow hangs on the wall at the festival.','节日里墙上挂着一道纸彩虹。'],[1344,578,'cloud','云','People watch the moon behind the thin clouds.','人们望着薄云后面的月亮。'],[1396,610,'red','红色的','Red is a lucky colour in our tradition.','在我们的传统里红色是幸运色。'],[1550,610,'brush','画笔','Grandpa writes couplets with an old brush.','爷爷用一支旧毛笔写春联。']],
[400,65,[514,197,'globe','地球仪','This globe is older than our teacher.','这个地球仪比我们老师年纪还大。'],[665,222,'blackboard','黑板','Students used to write on a blackboard.','学生以前在黑板上写字。'],[593,286,'panda','熊猫','There were fewer pandas here in the past.','过去这里的熊猫更少。'],[704,312,'bucket','水桶','People carried water in a bucket before.','以前人们用水桶提水。']],
[0,65,[175,168,'pencil','铅笔','The pencil was invented a long time ago.','铅笔是很久以前发明的。'],[265,160,'book','书','Books are made with paper and printing.','书是用纸和印刷术做出来的。'],[345,188,'ruler','尺子','A ruler is used for drawing straight lines.','尺子是用来画直线的。'],[235,285,'schoolbag','书包','Maybe a light schoolbag will be invented.','也许将来会发明出很轻的书包。']],
[817,65,[1045,120,'bell','铃铛','The bell rang for our last class today.','今天最后一节课的铃响了。'],[936,253,'window','窗户','We used to watch the rain from this window.','我们以前常从这扇窗看雨。'],[1055,274,'rabbit','兔子','This rabbit has lived here since Grade Three.','这只兔子三年级起就住在这儿了。'],[1162,300,'flower','花','We will plant a flower before we leave.','离开前我们会种下一朵花。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=i<3?[[16,50,84][i],38]:[[33,67][i-3],80]
})
;
