// 人教版 PEP（三年级起点，2024 新版）四年级下册 · 英语麦田农庄
// 单元名依据新版目录：Class rules / Family rules / Time for school /
// Going shopping / Farms and us / From farm to table
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['规则哨站','Class rules','班里的规矩',
 'rule规则 class班级 must必须 should应该 listen听 raise举起 hand手 quiet安静的 line队伍 late迟到的 wait等待 share分享 tidy整理 bell铃铛 window窗户 flower花 rabbit兔子 together一起',
 'l:line队伍 l:listen听 r:rule规则 r:raise举起','读 line 和 listen，舌尖顶住上牙床再放开。读 rule 和 raise，舌头往后卷起来，不要碰到上面。',
 '和同桌一起定三条班规，用 We must … 和 We must not … 各说一条。',
 ['What are our class rules?','我们的班规是什么？','We must listen to the teacher.','我们必须听老师讲。','must 表示“必须”，后面接动词原形。'],
 ['Should I raise my hand first?','我要先举手吗？','Yes, you should. Then speak.','要的，然后再发言。','should 表示“应该”，语气比 must 轻一些。'],
 ['Can I run in the classroom?','我能在教室里跑吗？','No. You must not run here.','不行，这里不能跑。','must not 表示“一定不要”。'],
 ['The bell is ringing.','铃响了。','Everyone is lining up now.','大家正在排队。','be 加动词 ing，表示“正在做”。'],
 'We water the flowers here.'],

 ['清洁小队','Family rules','家里的规矩',
 'family家庭 rule规则 should应该 must必须 bed床 homework作业 phone手机 bowl碗 bucket水桶 wash洗 tidy整理 sweep扫 panda熊猫 globe地球仪 before在之前 after在之后 early早的 together一起',
 'c:clean打扫 c:cup杯子 g:globe地球仪 g:good好的','读 clean 和 cup，舌根顶住上面再放开，喉咙不振动。读 globe 和 good，位置一样，喉咙会抖起来。',
 '把家里的三条规矩写下来，用 I must … 和 I should not … 说给爸爸妈妈听。',
 ['What is your family rule?','你家有什么规矩？','I must wash my hands before dinner.','我必须饭前洗手。','before 后面接在它之后发生的那件事。'],
 ['Should I tidy my desk now?','我现在要收拾书桌吗？','Yes. You should do it after homework.','要，写完作业就收拾。','after 表示“在……之后”。'],
 ['What is Dad doing?','爸爸在做什么？','He is cleaning the floor with a bucket.','他正提着水桶擦地。','现在进行时用 is 加动词 ing。'],
 ['Can I use the phone now?','我现在能玩手机吗？','No. You must not use it at night.','不行，晚上不能玩。','must not 表示“绝对不可以”。'],
 'My panda toy is on the bed.'],

 ['课间花园','Time for school','上学的时间表',
 'time时间 clock钟 hour小时 minute分钟 half一半 past过 quarter一刻钟 morning早上 get_up起床 breakfast早餐 school学校 lesson课 break课间 playground操场 swing秋千 slide滑梯 ball球 late迟到的',
 't:time时间 t:ten十 d:day天 d:desk课桌','读 time 和 ten，舌尖轻轻弹一下，喉咙不振动。读 day 和 desk，舌头位置一样，喉咙会抖。',
 '画一个钟面，把起床、上学、放学三个时间点标出来，用 at … 各说一句。',
 ['What time is it now?','现在几点？','It is half past seven.','七点半。','half past 加数字，表示“几点半”。'],
 ['When do you get up?','你几点起床？','I get up at six thirty.','我六点半起床。','问时间点用 When，回答用 at 加钟点。'],
 ['Are you late for school?','你上学迟到了吗？','No. The lesson begins at eight.','没有，八点才上课。','begin at 后面接开始的时间。'],
 ['What are they doing at break?','课间他们在做什么？','They are playing on the swing.','他们正在荡秋千。','主语是复数，用 are 加动词 ing。'],
 'My family tidies the room together.'],

 ['文具小铺','Going shopping','出门买东西',
 'shop商店 shopping购物 buy买 sell卖 price价格 money钱 yuan元 cheap便宜的 expensive贵的 pay付钱 size尺码 try试 pencil铅笔 ruler尺子 book书 schoolbag书包 how_much多少钱 change零钱',
 's:sell卖 s:size尺码 z:zoo动物园 z:zero零','读 sell 和 size，像小蛇吐气，喉咙不振动。读 zoo 和 zero，嘴型一样，喉咙会嗡嗡响。',
 '给三样文具标上价钱，和同桌轮流问 How much is …? 最后算一算一共多少钱。',
 ['How much is this ruler?','这把尺子多少钱？','It is three yuan.','三元。','How much 问价钱，回答用 It is 加数字和单位。'],
 ['How much are these pencils?','这些铅笔多少钱？','They are ten yuan.','十元。','问复数的价钱用 How much are，回答用 They are。'],
 ['The schoolbag is too expensive.','这个书包太贵了。','Look at this one. It is cheap.','看看这个，很便宜。','too 加形容词表示“太……了”。'],
 ['What is she doing now?','她现在在做什么？','She is paying for the book.','她正在付书钱。','pay for 后面接买的那样东西。'],
 'I put my ruler in the schoolbag.'],

 ['快乐农场','Farms and us','农场和我们',
 'farm农场 farmer农民 barn谷仓 field田地 cow奶牛 pig猪 duck鸭子 hen母鸡 sheep绵羊 crop庄稼 wheat小麦 corn玉米 grow种植 feed喂 milk挤奶 egg鸡蛋 harvest收获 busy忙的',
 'f:farm农场 f:field田地 v:village村庄 v:visit拜访','读 farm 和 field，上牙咬住下唇送气，喉咙不振动。读 village 和 visit，咬法一样，喉咙会抖。',
 '查一查一样农产品是怎么长出来的，用 Farmers grow … 和 They … every day. 说两句。',
 ['Who works on this farm?','谁在这个农场工作？','A farmer and his family do.','一个农民和他的家人。','on the farm 表示在农场里干活。'],
 ['What is the farmer doing?','农民正在做什么？','He is feeding the pigs.','他正在喂猪。','现在进行时说的是眼前正发生的事。'],
 ['Do cows give us milk?','奶牛给我们牛奶吗？','Yes. We milk them every morning.','是的，我们每天早上挤奶。','milk 也可以当动词，表示挤奶。'],
 ['Should we close the barn door?','我们应该关上谷仓门吗？','Yes, we should. The ducks may run out.','应该关，鸭子会跑出去。','should 表示建议，may 表示可能会发生。'],
 'I am paying for the book.'],

 ['水果工坊','From farm to table','从农场到餐桌',
 'table餐桌 food食物 fruit水果 apple苹果 banana香蕉 orange橙子 watermelon西瓜 juice果汁 wash洗 cut切 cook做饭 market市场 truck卡车 box箱子 fresh新鲜的 sweet甜的 waste浪费 meal一餐',
 'w:wash洗 w:watermelon西瓜 y:yellow黄色的 y:yes是的','读 wash 和 watermelon，嘴唇先收成一个小圆圈再打开。读 yellow 和 yes，舌面抬高，嘴角往两边拉。',
 '挑一样水果，画出它从农场到你家餐桌的四步，每一步写一个英文动作词。',
 ['Where do these apples come from?','这些苹果是从哪里来的？','They come from a farm near the city.','来自城边的一个农场。','come from 后面接来的地方。'],
 ['What are you doing with the oranges?','你拿这些橙子做什么？','I am making juice for lunch.','我在榨果汁，午饭喝。','现在进行时说此刻手上在做的事。'],
 ['Should we wash the fruit first?','我们应该先洗水果吗？','Yes. We must wash it before we eat.','是的，吃之前必须洗。','must 的语气比 should 更重。'],
 ['How much is one watermelon?','一个西瓜多少钱？','It is twelve yuan at the market.','在市场上卖十二元。','at the market 表示在市场上。'],
 'The farmer is feeding the pigs.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['班规备忘录','必须做的事用 must，提建议用 should，语气轻一些。','不许做的事用 must not：We must not run here.','和同桌定三条班规，写在卡片上贴到桌角。'],
 ['我家的规矩','用 before 和 after 说清先后：wash hands before dinner。','说正在做的事用 be 加动词 ing：He is cleaning the floor.','把家里三条规矩翻成英文，念给家人听。'],
 ['看钟说时间','半点用 half past，一刻用 quarter past，整点直接说数字。','具体钟点前面用 at：at eight。','做一个纸钟，同桌拨针，你用英文说出时间。'],
 ['购物小账本','问价钱单数用 How much is …? 复数用 How much are …?','贵是 expensive，便宜是 cheap，太贵说 too expensive。','给书包里的五样东西标价，算出总数并用英文说出来。'],
 ['农场的一天','在农场干活用 work on the farm。','眼前正在发生的事用现在进行时：He is feeding the pigs.','查一种农场动物能给我们什么，用两句英文写下来。'],
 ['从农场到餐桌','说来源用 come from 加地方名。','吃之前必须洗，用 must 加动词原形来强调。','画出一样水果的四步旅程，每一步配一个英文动作词。']
]

;[
 [
 ['听线索选班规','The teacher is speaking and someone wants to ask a question.',['应该先举手再发言','可以大声聊天','要跑出教室'],'老师讲课时要举手发言。'],
 ['说明必须做的事','We ___ listen to the teacher.','must','musts','must to','must 后面接动词原形。'],
 ['语气轻一点的建议','You ___ raise your hand first.','should','shoulds','should to','“应该”用 should。'],
 ['表示正在排队','Everyone ___ lining up now.','is','are','be','Everyone 当单数看，用 is。'],
 ['找出舌尖顶上牙床的词','读的时候摸摸舌头','line','rule','raise','line 开头的 l 舌尖要顶住上牙床。']
 ],[
 ['听线索选家规','It is nine at night and the room is dark.',['应该去睡觉了','可以开始写作业','要出门散步'],'晚上九点天黑了，该睡觉。'],
 ['饭前要洗手','I must wash my hands ___ dinner.','before','behind','after that','“在……之前”用 before。'],
 ['爸爸正在擦地','He ___ cleaning the floor.','is','are','do','现在进行时用 is 加动词 ing。'],
 ['晚上不能玩手机','You ___ not use the phone at night.','must','musts','are must','“绝对不可以”用 must not。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','globe','clean','cup','globe 开头的 g 喉咙会振动。']
 ],[
 ['听线索读时间','The long hand is on six and the short hand is after seven.',['七点半','六点七分','七点一刻'],'分针指六就是半点。'],
 ['说七点半','It is ___ past seven.','half','a half','halfs','“几点半”用 half past。'],
 ['说起床时间','I get up ___ six thirty.','at','on','in','具体钟点前面用 at。'],
 ['他们正在荡秋千','They ___ playing on the swing.','are','is','be','主语是复数，用 are。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','day','time','ten','day 开头的 d 喉咙会振动。']
 ],[
 ['听线索算钱','A pencil is two yuan and a ruler is three yuan.',['一共五元','一共两元','一共六元'],'二加三是五。'],
 ['问一把尺子的价钱','How ___ is this ruler?','much','many','old','问价钱用 How much。'],
 ['问这些铅笔的价钱','How much ___ these pencils?','are','is','be','these pencils 是复数，用 are。'],
 ['书包太贵了','The schoolbag is ___ expensive.','too','very much','so much','“太……了”用 too 加形容词。'],
 ['找出喉咙会嗡嗡响的词','摸着喉咙读一读','zero','sell','size','zero 开头的 z 喉咙会振动。']
 ],[
 ['听线索猜动物','It gives us milk and it eats grass in the field.',['cow','pig','hen'],'产奶又吃草的是奶牛。'],
 ['农民正在喂猪','He ___ feeding the pigs.','is','are','do','主语是 He，用 is 加动词 ing。'],
 ['在农场工作','A farmer works ___ this farm.','on','in','at','在农场干活用 on the farm。'],
 ['提出一个建议','We ___ close the barn door.','should','shoulds','should to','提建议用 should 加动词原形。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','village','farm','field','village 开头的 v 喉咙会振动。']
 ],[
 ['听线索排顺序','The truck takes the fruit to the market first.',['先到市场，再上餐桌','先上餐桌，再回农场','先榨汁，再种下去'],'水果先运到市场，再买回家。'],
 ['说水果从哪里来','These apples ___ from a farm.','come','comes','coming','主语是复数，动词用原形。'],
 ['正在榨果汁','I ___ making juice now.','am','is','are','主语是 I，用 am 加动词 ing。'],
 ['吃之前必须洗','We must wash the fruit ___ we eat.','before','behind','after that','“在……之前”用 before。'],
 ['找出嘴唇要先收圆的词','看看自己的嘴型','wash','yes','yellow','wash 开头的 w 嘴唇要先收成小圆圈。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'wheat',
 title:'英语麦田农庄', grade:'四年级下册', icon:'🚜', key:'english-pep4b-1',
 blurb:'班规家规、上学的时间、逛街买东西、从农场到餐桌。六站农庄，规矩与数字一起学。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-3900e0248c37d353.webp',
 titles:['班规看图猜','家规小邮差','上学拨钟盘','购物热气球','农场大丰收','餐桌翻翻乐'],
 rooms:[0,3,1,2,3,0,2],
 modes:['pictures','post','clockGame','floaters','orchard','memory','storm']
}
// 用春日农场那张图的六格，热点都是画面里真实画着的东西。
const landmarks=[
[817,65,[1045,120,'bell','铃铛','The bell rings and we must line up.','铃响了，我们必须排队。'],[936,253,'window','窗户','Please close the window quietly.','请轻轻把窗户关上。'],[1055,274,'rabbit','兔子','The rabbit waits for its turn.','兔子在等轮到它。'],[1162,300,'flower','花','We should not pick the flowers.','我们不应该摘花。']],
[400,65,[514,197,'globe','地球仪','Put the globe back after class.','下课后把地球仪放回去。'],[665,222,'blackboard','黑板','My brother is cleaning the blackboard.','我哥哥正在擦黑板。'],[593,286,'panda','熊猫','I tidy my panda toys every evening.','我每天晚上整理熊猫玩具。'],[704,312,'bucket','水桶','Dad is washing the floor with a bucket.','爸爸正用水桶擦地。']],
[1212,65,[1330,238,'slide','滑梯','We play on the slide at break.','课间我们玩滑梯。'],[1458,237,'dog','狗','The dog runs here at half past four.','四点半小狗会跑来这里。'],[1558,258,'swing','秋千','They are playing on the swing now.','他们现在正在荡秋千。'],[1412,330,'ball','球','The ball game begins at ten.','球赛十点开始。']],
[0,65,[175,168,'pencil','铅笔','How much are these pencils?','这些铅笔多少钱？'],[265,160,'book','书','This book is cheap and new.','这本书又便宜又新。'],[345,188,'ruler','尺子','I buy a ruler for three yuan.','我用三元买一把尺子。'],[235,285,'schoolbag','书包','That schoolbag is too expensive.','那个书包太贵了。']],
[400,440,[590,514,'barn','谷仓','We should close the barn door.','我们应该关上谷仓门。'],[543,660,'cow','奶牛','The farmer milks the cow every morning.','农民每天早上给奶牛挤奶。'],[659,688,'pig','猪','He is feeding the pigs now.','他正在喂猪。'],[746,695,'duck','鸭子','The ducks run out of the field.','鸭子跑出田地了。']],
[0,440,[224,487,'apple','苹果','These apples come from a small farm.','这些苹果来自一个小农场。'],[127,630,'banana','香蕉','Wash the banana before you eat it.','吃香蕉之前先洗一洗。'],[214,660,'orange','橙子','I am making orange juice for lunch.','我正在榨橙汁当午饭喝。'],[321,619,'watermelon','西瓜','One watermelon is twelve yuan.','一个西瓜十二元。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@after":"assets/english-3a/voice/575901b3b43b2aa3.mp3","@apple":"assets/english-3a/voice/7f65d1ad73ca03ed.mp3","@ball":"assets/english-3a/voice/ceaf105d220af8ca.mp3","@banana":"assets/english-3a/voice/eb4cd608245352f2.mp3","@barn":"assets/english-3a/voice/cdda517b23493269.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","@before":"assets/english-3a/voice/b247b45319e94e06.mp3","@bell":"assets/english-3a/voice/670f57f213d2e8e9.mp3","@book":"assets/english-3a/voice/2283582af28bb086.mp3","@bowl":"assets/english-3a/voice/cbea7edf9af6dc09.mp3","@box":"assets/english-3a/voice/c6df782aebb902bc.mp3","@break":"assets/english-3a/voice/ca2548579ec9ab79.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","@bucket":"assets/english-3a/voice/1edd6fa432770708.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@buy":"assets/english-3a/voice/1243277d6338b4f5.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@cheap":"assets/english-3a/voice/2350eab17eb322d7.mp3","@class":"assets/english-3a/voice/7a827b2ec02c2c59.mp3","@clock":"assets/english-3a/voice/6aec7c333a9d5e74.mp3","@cook":"assets/english-3a/voice/7e211ec60c7957ee.mp3","@corn":"assets/english-3a/voice/1eadf3542c6ac33a.mp3","@cow":"assets/english-3a/voice/2e24c24639702dce.mp3","@crop":"assets/english-3a/voice/9c10d32e020cee67.mp3","@cut":"assets/english-3a/voice/ffc1235cc9902774.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@duck":"assets/english-3a/voice/93dbcefec956c58c.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@egg":"assets/english-3a/voice/7e1eee649bf0ccc8.mp3","@expensive":"assets/english-3a/voice/ce06a9685aa38578.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","@farm":"assets/english-3a/voice/99dfd2bbc8ddbb7d.mp3","@farmer":"assets/english-3a/voice/c171b2bcda53fa83.mp3","@feed":"assets/english-3a/voice/5d2021a4d24a043a.mp3","@field":"assets/english-3a/voice/e9a5b60d6ade2ac9.mp3","@flower":"assets/english-3a/voice/044757d9fa30e8f4.mp3","@food":"assets/english-3a/voice/d9b33fe31539000f.mp3","@fresh":"assets/english-3a/voice/e1244f7fb06d6f3c.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","@get up":"assets/english-3a/voice/5c360dc20bb35a56.mp3","@globe":"assets/english-3a/voice/d73e7defa78654ee.mp3","@grow":"assets/english-3a/voice/56c760f93b223ebf.mp3","@half":"assets/english-3a/voice/ca73742a290563e5.mp3","@hand":"assets/english-3a/voice/f057641a7282c859.mp3","@harvest":"assets/english-3a/voice/9f414adc242d5656.mp3","@hen":"assets/english-3a/voice/d1167a3b364268ff.mp3","@homework":"assets/english-3a/voice/98620afd65fe5d8a.mp3","@hour":"assets/english-3a/voice/d4bd9c7c217adfd9.mp3","@how much":"assets/english-3a/voice/90a4a6afe7ad8972.mp3","@juice":"assets/english-3a/voice/d20a67e6035e89a3.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@lesson":"assets/english-3a/voice/7e53141ba96ec94c.mp3","@line":"assets/english-3a/voice/b6efa26f855c7ffc.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@listen":"assets/english-3a/voice/aac6c3eab9d7a818.mp3","@market":"assets/english-3a/voice/ca373090365c9665.mp3","@meal":"assets/english-3a/voice/10a298fe2c37a777.mp3","@milk":"assets/english-3a/voice/e9bfa35ffdef045b.mp3","@minute":"assets/english-3a/voice/ac1745a0eeabd5bd.mp3","@money":"assets/english-3a/voice/3758041bcfe442e3.mp3","@morning":"assets/english-3a/voice/ca7e4823de282c64.mp3","@must":"assets/english-3a/voice/cd6241a6d6669c8a.mp3","@orange":"assets/english-3a/voice/2cbbf6c9ac683c0b.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@past":"assets/english-3a/voice/a1de81446501968d.mp3","@pay":"assets/english-3a/voice/a29a3f7069de4e60.mp3","@pencil":"assets/english-3a/voice/8c9347132c8efa84.mp3","@phone":"assets/english-3a/voice/2793ed090c6f662e.mp3","@pig":"assets/english-3a/voice/4074dcc80e0a4e56.mp3","@playground":"assets/english-3a/voice/68f3090d51ad1a05.mp3","@price":"assets/english-3a/voice/07f5255626068b85.mp3","@quarter":"assets/english-3a/voice/9cf2d2edf73b5999.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@raise":"assets/english-3a/voice/243a6064c821d522.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","@ruler":"assets/english-3a/voice/d3502d0938e0ccce.mp3","@school":"assets/english-3a/voice/6c21af00a18dc98c.mp3","@schoolbag":"assets/english-3a/voice/fb2bfe12c62c0d79.mp3","@sell":"assets/english-3a/voice/0135e4c8fa53b08a.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@sheep":"assets/english-3a/voice/516fc24b278cada6.mp3","@shop":"assets/english-3a/voice/e81ad3db150a034d.mp3","@shopping":"assets/english-3a/voice/622e622b7e8a853e.mp3","@should":"assets/english-3a/voice/7db353c8a0fcc9be.mp3","@size":"assets/english-3a/voice/2fea701e2e25f150.mp3","@slide":"assets/english-3a/voice/31906818b44f3395.mp3","@sweep":"assets/english-3a/voice/c85fc87bb143e1d1.mp3","@sweet":"assets/english-3a/voice/02fa8e5628a7b17c.mp3","@swing":"assets/english-3a/voice/54b654c3b7179a87.mp3","@table":"assets/english-3a/voice/1b462b74b126078f.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@time":"assets/english-3a/voice/b4cddf1947d33720.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@truck":"assets/english-3a/voice/f36fd089a885775c.mp3","@try":"assets/english-3a/voice/e9a00d0513d97629.mp3","@wait":"assets/english-3a/voice/7943fd901316b4e8.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@waste":"assets/english-3a/voice/51b4cb3442666533.mp3","@watermelon":"assets/english-3a/voice/d9aa60c7403e8fc2.mp3","@wheat":"assets/english-3a/voice/902534dff5d92ec5.mp3","@window":"assets/english-3a/voice/0b18ee52c3b15b89.mp3","@yuan":"assets/english-3a/voice/234e42fb16a260de.mp3","A farmer and his family do.":"assets/english-3a/voice/6d24f28a5a9c1cf2.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you late for school?":"assets/english-3a/voice/d6fe7f0e3677f3e5.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","Can I run in the classroom?":"assets/english-3a/voice/0a400ba751c0bcc4.mp3","Can I use the phone now?":"assets/english-3a/voice/40dd6defffc9b8e3.mp3","Class rules":"assets/english-3a/voice/245ba2663b4a6f1e.mp3","D":"assets/english-3a/voice/3d1cd28a4dd23b66.mp3","Dad is washing the floor with a bucket.":"assets/english-3a/voice/bdd5f64b7aebb99e.mp3","Do cows give us milk?":"assets/english-3a/voice/e7b078fbbd13a47c.mp3","Everyone is lining up now.":"assets/english-3a/voice/b170f704c0fdb518.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","Family rules":"assets/english-3a/voice/dd22fe43dbae709d.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Farms and us":"assets/english-3a/voice/011118142e2fddfa.mp3","From farm to table":"assets/english-3a/voice/4b3be6e92b931b2a.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","Going shopping":"assets/english-3a/voice/26c0876e1824bd14.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","He is cleaning the floor with a bucket.":"assets/english-3a/voice/d4df5974c743572a.mp3","He is feeding the pigs now.":"assets/english-3a/voice/e1479e8eb61c31a7.mp3","He is feeding the pigs.":"assets/english-3a/voice/93ea80a33e9af57b.mp3","How much are these pencils?":"assets/english-3a/voice/27bd8bece66a8737.mp3","How much is one watermelon?":"assets/english-3a/voice/6261c88831c0fb75.mp3","How much is this ruler?":"assets/english-3a/voice/f780a74ac88428a9.mp3","How much 问价钱，回答用 It is 加数字和单位。":"assets/english-3a/voice/40d2a5b6167f5533.mp3","I am making juice for lunch.":"assets/english-3a/voice/64642507351818ef.mp3","I am making orange juice for lunch.":"assets/english-3a/voice/fb28965fc28df24a.mp3","I am paying for the book.":"assets/english-3a/voice/ea1a2da88cb6c580.mp3","I buy a ruler for three yuan.":"assets/english-3a/voice/9e3f416b6d653389.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I get up at six thirty.":"assets/english-3a/voice/47a9c90c7cc1f80e.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I must wash my hands before dinner.":"assets/english-3a/voice/4241cd1ce63922d5.mp3","I put my ruler in the schoolbag.":"assets/english-3a/voice/78b8af376c57c500.mp3","I tidy my panda toys every evening.":"assets/english-3a/voice/73503f38d9ee6b6f.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","It is half past seven.":"assets/english-3a/voice/ea5a4a050df3a99e.mp3","It is three yuan.":"assets/english-3a/voice/ea6f69cd3cecdfa7.mp3","It is twelve yuan at the market.":"assets/english-3a/voice/46f488e26c6aec90.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Look at this one. It is cheap.":"assets/english-3a/voice/69a210fec8b95630.mp3","My brother is cleaning the blackboard.":"assets/english-3a/voice/f7110a71ff4573fd.mp3","My family tidies the room together.":"assets/english-3a/voice/c02eb3a0f14554bd.mp3","My panda toy is on the bed.":"assets/english-3a/voice/75df9047191bdb3e.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No. The lesson begins at eight.":"assets/english-3a/voice/9546273fd477a973.mp3","No. You must not run here.":"assets/english-3a/voice/ee61983d3dc1c932.mp3","No. You must not use it at night.":"assets/english-3a/voice/dd79fbc82f223aab.mp3","One watermelon is twelve yuan.":"assets/english-3a/voice/d68faf05300df5af.mp3","Please close the window quietly.":"assets/english-3a/voice/c39252bd73a9ba55.mp3","Put the globe back after class.":"assets/english-3a/voice/a296687dd37f68d8.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","She is paying for the book.":"assets/english-3a/voice/161c339308fefcb9.mp3","Should I raise my hand first?":"assets/english-3a/voice/0da4c651f612863a.mp3","Should I tidy my desk now?":"assets/english-3a/voice/2129915ad49b0c8b.mp3","Should we close the barn door?":"assets/english-3a/voice/3921d2919c0bdfc4.mp3","Should we wash the fruit first?":"assets/english-3a/voice/c1c63106fa8000f4.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","That schoolbag is too expensive.":"assets/english-3a/voice/f330fc43db4f80be.mp3","The ball game begins at ten.":"assets/english-3a/voice/ea0da292f4ac930d.mp3","The bell is ringing.":"assets/english-3a/voice/e9a7f2b3d0d65a4d.mp3","The bell rings and we must line up.":"assets/english-3a/voice/b6b7e6208287d457.mp3","The dog runs here at half past four.":"assets/english-3a/voice/1f69b667478e34da.mp3","The ducks run out of the field.":"assets/english-3a/voice/d505e49d90a46e57.mp3","The farmer is feeding the pigs.":"assets/english-3a/voice/a4d0d53e9d3c00df.mp3","The farmer milks the cow every morning.":"assets/english-3a/voice/52c8be4481de27cb.mp3","The rabbit waits for its turn.":"assets/english-3a/voice/5c05fef5a31b3e06.mp3","The schoolbag is too expensive.":"assets/english-3a/voice/9911812925607d7e.mp3","These apples come from a small farm.":"assets/english-3a/voice/e98ad8c92b7dbdd8.mp3","They are playing on the swing now.":"assets/english-3a/voice/1d8a1a241396a533.mp3","They are playing on the swing.":"assets/english-3a/voice/05768b4a4f9e9fcb.mp3","They are ten yuan.":"assets/english-3a/voice/f4385bb5498581a6.mp3","They come from a farm near the city.":"assets/english-3a/voice/1efc6a643a0127d6.mp3","This book is cheap and new.":"assets/english-3a/voice/90a2398920960c9a.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","Time for school":"assets/english-3a/voice/0480919627cb4da5.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","W":"assets/english-3a/voice/70197e34d91501ed.mp3","Wash the banana before you eat it.":"assets/english-3a/voice/b5e567d03c4eb47e.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We must listen to the teacher.":"assets/english-3a/voice/532354f648383771.mp3","We play on the slide at break.":"assets/english-3a/voice/c1d2b3a5f96b80f7.mp3","We should close the barn door.":"assets/english-3a/voice/61a22e4cc8dd7815.mp3","We should not pick the flowers.":"assets/english-3a/voice/3777574659e399a1.mp3","We water the flowers here.":"assets/english-3a/voice/f169683010ce000e.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are our class rules?":"assets/english-3a/voice/8ac56bc9395d78cc.mp3","What are they doing at break?":"assets/english-3a/voice/91aca69a4bc6ffad.mp3","What are you doing with the oranges?":"assets/english-3a/voice/adaf20ecd5802640.mp3","What is Dad doing?":"assets/english-3a/voice/9c9fc620afc45fcf.mp3","What is she doing now?":"assets/english-3a/voice/17e22c7e4345ed89.mp3","What is the farmer doing?":"assets/english-3a/voice/3164b305ed0b5629.mp3","What is your family rule?":"assets/english-3a/voice/6d225714261b3889.mp3","What time is it now?":"assets/english-3a/voice/8a9421aac272df36.mp3","When do you get up?":"assets/english-3a/voice/01d9e7ff7a4e9822.mp3","Where do these apples come from?":"assets/english-3a/voice/ce498166ce2f292e.mp3","Who works on this farm?":"assets/english-3a/voice/c6aa643af250680e.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Y":"assets/english-3a/voice/c923b74d28cf0c4d.mp3","Yes, we should. The ducks may run out.":"assets/english-3a/voice/e5ae8946a98b3764.mp3","Yes, you should. Then speak.":"assets/english-3a/voice/6d15155fc3d589a7.mp3","Yes. We milk them every morning.":"assets/english-3a/voice/1b3dba732638fbf2.mp3","Yes. We must wash it before we eat.":"assets/english-3a/voice/8607678592f2bcda.mp3","Yes. You should do it after homework.":"assets/english-3a/voice/391dfd22afbfd0e3.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Z":"assets/english-3a/voice/8fa2b94d400ca5b0.mp3","after":"assets/english-3a/voice/67173f2dc1d3f01c.mp3","after 表示“在……之后”。":"assets/english-3a/voice/6fde34178612af5e.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","at the market 表示在市场上。":"assets/english-3a/voice/84e8aea279426cdb.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","barn":"assets/english-3a/voice/bf8a3b0aa88d8916.mp3","be 加动词 ing，表示“正在做”。":"assets/english-3a/voice/ea985421e6c8a30f.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","before":"assets/english-3a/voice/5b5eab2103a34921.mp3","before 后面接在它之后发生的那件事。":"assets/english-3a/voice/e7583fe2416a4c2e.mp3","begin at 后面接开始的时间。":"assets/english-3a/voice/e0c21fca4970a85d.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","blackboard":"assets/english-3a/voice/a611e5e7a75ab086.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","bowl":"assets/english-3a/voice/57a1bfb7be11dcdf.mp3","box":"assets/english-3a/voice/9de5d80d5f9f4786.mp3","break":"assets/english-3a/voice/303dfaaf3fe850c6.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","bucket":"assets/english-3a/voice/26ac8ccc0d117efe.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","buy":"assets/english-3a/voice/df12f3d4ccc3c72d.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","cheap":"assets/english-3a/voice/2a5ca1f1094392d2.mp3","class":"assets/english-3a/voice/6c65785c80a91a95.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","come from 后面接来的地方。":"assets/english-3a/voice/54129f00bf8522ba.mp3","cook":"assets/english-3a/voice/770baf3988e79824.mp3","corn":"assets/english-3a/voice/0ebf54322b5eafe6.mp3","cow":"assets/english-3a/voice/8177749436103196.mp3","crop":"assets/english-3a/voice/a2a96c0362a9ba30.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","cut":"assets/english-3a/voice/780570e1b545a16e.mp3","day":"assets/english-3a/voice/44ba48a2d868bdfb.mp3","desk":"assets/english-3a/voice/4ed1d5846210e094.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","expensive":"assets/english-3a/voice/2568e885b06ae5c8.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","farmer":"assets/english-3a/voice/b24edd626c6adfac.mp3","feed":"assets/english-3a/voice/ab5348703dc4a9a0.mp3","field":"assets/english-3a/voice/c92844f4504dc885.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","food":"assets/english-3a/voice/e37e89bf6b2b1505.mp3","fresh":"assets/english-3a/voice/50f5241bb3403bc8.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","get up":"assets/english-3a/voice/66414d3fa8f5b976.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","grow":"assets/english-3a/voice/369757475e29e32e.mp3","half":"assets/english-3a/voice/18446fe9862ccdb9.mp3","half past 加数字，表示“几点半”。":"assets/english-3a/voice/a521fbd8929b4e8d.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","harvest":"assets/english-3a/voice/22affe83d7ff37c5.mp3","hen":"assets/english-3a/voice/87f4a2d88219a242.mp3","homework":"assets/english-3a/voice/314be9c077421050.mp3","hour":"assets/english-3a/voice/b4224b70919a65a3.mp3","how much":"assets/english-3a/voice/a936273373bc3c93.mp3","juice":"assets/english-3a/voice/dace104941d23feb.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","lesson":"assets/english-3a/voice/f48e579315767415.mp3","line":"assets/english-3a/voice/ee5824d77b973b55.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","listen":"assets/english-3a/voice/16cb2db1f2d98e1c.mp3","market":"assets/english-3a/voice/b4082307a7cf95c0.mp3","meal":"assets/english-3a/voice/e95a0c7ff3723623.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","milk 也可以当动词，表示挤奶。":"assets/english-3a/voice/0220ffadd365b58a.mp3","minute":"assets/english-3a/voice/061eaac704cb6621.mp3","money":"assets/english-3a/voice/c8284910f9a4678c.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","morning":"assets/english-3a/voice/6402b89bb84c3616.mp3","must":"assets/english-3a/voice/283cf007eee23776.mp3","must not 表示“一定不要”。":"assets/english-3a/voice/ad16326613bd7826.mp3","must not 表示“绝对不可以”。":"assets/english-3a/voice/a57ab9cb74ca0d56.mp3","must 的语气比 should 更重。":"assets/english-3a/voice/e842b976bcd28ca4.mp3","must 表示“必须”，后面接动词原形。":"assets/english-3a/voice/db3fc221d643b7a2.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","on the farm 表示在农场里干活。":"assets/english-3a/voice/e879ac3ab28edbf3.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","past":"assets/english-3a/voice/ab5b269fa0cc8b92.mp3","pay":"assets/english-3a/voice/8d06abcbc6231392.mp3","pay for 后面接买的那样东西。":"assets/english-3a/voice/808c1cf316a8311c.mp3","pencil":"assets/english-3a/voice/ada2a89b2b1c3cc9.mp3","phone":"assets/english-3a/voice/2cd2403f6414e61a.mp3","pig":"assets/english-3a/voice/233809f36c369baa.mp3","playground":"assets/english-3a/voice/93ad6f79bdfd8585.mp3","price":"assets/english-3a/voice/bd2dda1d11a7a4f1.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","quarter":"assets/english-3a/voice/ffa0b8c1235f5f7a.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","raise":"assets/english-3a/voice/e4ed0c94ad787abb.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","ruler":"assets/english-3a/voice/33e02187854440db.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","schoolbag":"assets/english-3a/voice/e99bfdd0c47bdae4.mp3","sell":"assets/english-3a/voice/6a9a368603887435.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","sheep":"assets/english-3a/voice/6d9102411ec726c2.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","shopping":"assets/english-3a/voice/b665dc8e7b0d7d69.mp3","should":"assets/english-3a/voice/e9e5f3afbc660b84.mp3","should 表示“应该”，语气比 must 轻一些。":"assets/english-3a/voice/0134b56ce732611c.mp3","should 表示建议，may 表示可能会发生。":"assets/english-3a/voice/3ff1509c5329c6f2.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","size":"assets/english-3a/voice/021e6d981cf0098a.mp3","slide":"assets/english-3a/voice/24bb780acdf32314.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sweep":"assets/english-3a/voice/ef8a18edd1ae9b14.mp3","sweet":"assets/english-3a/voice/53bd3a4806bfbdc0.mp3","swing":"assets/english-3a/voice/652c2fd8ec59be70.mp3","table":"assets/english-3a/voice/bdb068c96f2b86a4.mp3","ten":"assets/english-3a/voice/2e990be65dea0d32.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","time":"assets/english-3a/voice/0c9e508467ae91be.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","too 加形容词表示“太……了”。":"assets/english-3a/voice/862b6dada6151e11.mp3","truck":"assets/english-3a/voice/c132fde7bd700bfa.mp3","try":"assets/english-3a/voice/977bd43b5cdf7483.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","village":"assets/english-3a/voice/9702e658c9741754.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","wait":"assets/english-3a/voice/aa262526315902c0.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","waste":"assets/english-3a/voice/a1844b02d1c7bd46.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","watermelon":"assets/english-3a/voice/11fa021977351098.mp3","wheat":"assets/english-3a/voice/6c41a78718412ba4.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","yellow":"assets/english-3a/voice/a951c66cf288ed28.mp3","yes":"assets/english-3a/voice/52946c821677de2f.mp3","yuan":"assets/english-3a/voice/92bf9b2e0f804e16.mp3","zero":"assets/english-3a/voice/83a92eebd8e05e23.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","主语是复数，用 are 加动词 ing。":"assets/english-3a/voice/436f760c25d8376b.mp3","和同桌一起定三条班规，用 We must … 和 We must not … 各说一条。":"assets/english-3a/voice/1cbd5d84f41c4423.mp3","把家里的三条规矩写下来，用 I must … 和 I should not … 说给爸爸妈妈听。":"assets/english-3a/voice/02231f78851c0103.mp3","挑一样水果，画出它从农场到你家餐桌的四步，每一步写一个英文动作词。":"assets/english-3a/voice/d6d1e8e11a7c677f.mp3","查一查一样农产品是怎么长出来的，用 Farmers grow … 和 They … every day. 说两句。":"assets/english-3a/voice/cb77e40dfa1428c8.mp3","现在进行时用 is 加动词 ing。":"assets/english-3a/voice/7326f3e1d4686879.mp3","现在进行时说此刻手上在做的事。":"assets/english-3a/voice/a47e341850831312.mp3","现在进行时说的是眼前正发生的事。":"assets/english-3a/voice/3faf666187e67f69.mp3","画一个钟面，把起床、上学、放学三个时间点标出来，用 at … 各说一句。":"assets/english-3a/voice/c32e18884ee80918.mp3","给三样文具标上价钱，和同桌轮流问 How much is …? 最后算一算一共多少钱。":"assets/english-3a/voice/d113859c8cd60af3.mp3","读 clean 和 cup，舌根顶住上面再放开，喉咙不振动。读 globe 和 good，位置一样，喉咙会抖起来。":"assets/english-3a/voice/fcad9a432c61ee47.mp3","读 farm 和 field，上牙咬住下唇送气，喉咙不振动。读 village 和 visit，咬法一样，喉咙会抖。":"assets/english-3a/voice/8147b9d810a4c3d3.mp3","读 line 和 listen，舌尖顶住上牙床再放开。读 rule 和 raise，舌头往后卷起来，不要碰到上面。":"assets/english-3a/voice/1224e66d4abae561.mp3","读 sell 和 size，像小蛇吐气，喉咙不振动。读 zoo 和 zero，嘴型一样，喉咙会嗡嗡响。":"assets/english-3a/voice/10d91e60628f4d18.mp3","读 time 和 ten，舌尖轻轻弹一下，喉咙不振动。读 day 和 desk，舌头位置一样，喉咙会抖。":"assets/english-3a/voice/788817cf33eefc1c.mp3","读 wash 和 watermelon，嘴唇先收成一个小圆圈再打开。读 yellow 和 yes，舌面抬高，嘴角往两边拉。":"assets/english-3a/voice/9f07c99c02159310.mp3","问复数的价钱用 How much are，回答用 They are。":"assets/english-3a/voice/89181b6245731092.mp3","问时间点用 When，回答用 at 加钟点。":"assets/english-3a/voice/0fb15d674eb9c296.mp3"};
const packs=["assets/english-3a/listen-0ce34716c1e73f82.json","assets/english-3a/listen-0cbefb23af99af13.json","assets/english-3a/listen-7c2c6639a9a4f2ab.json","assets/english-3a/listen-0d8163ebcd60cac5.json","assets/english-3a/listen-cbef4840fefaff16.json","assets/english-3a/listen-d9b32a10b06ae748.json"];
// Words shared by the lesson, the illustrated scene and the letter cards.
function wordBank(u){
 const bank=[],seen=new Set()
 const alias={mum:'mother',dad:'father',grandfather:'grandpa',grandmother:'grandma'}
 for(const pair of [...u.words,...u.finds.map(f=>f.slice(2,4)),...u.letters.map(l=>l.slice(1))]){
   const [w,cn]=pair,k=alias[w]||w
   if(!voices[w]||seen.has(k)||seen.has(cn))continue
   seen.add(k);seen.add(cn);bank.push(pair)
 }
 return bank
}
function matchMenu(){
 const best=state.matchBest||{}
 panel('听音消消乐',`<div class="record matchMenu"><div>${sprite(8)}<h3>耳朵准备好了吗？</h3>${sprite(4)}</div>
 <p>每关 15 对，先点左边听发音，再选右边的中文。<br>配对成功就消除，连错一次加 1 个词。</p>
 <div class="records">${units.map((u,i)=>btn('match '+i,`<small>Unit ${i+1}</small>${u.theme}<small>${best[i]==null?'未挑战':best[i]===0?'🏆 全对':'最少加 '+best[i]+' 词'}</small>`,'answer')).join('')}</div>
 ${btn('match '+totalUnits,icon('star')+'全册混合挑战'+(best[totalUnits]===0?' 🏆':''),'cta')}</div>`,'选关',matchMenu)
}
const loadingClips=new Map()
function warmUnit(index,bank){
 if(typeof packs==='undefined'||!bank.some(([w])=>!voices[w].startsWith('data:')&&!loadingClips.has(w)))return
 const request=fetch(packs[index]).then(r=>r.json()).then(data=>Object.assign(voices,data))
   .catch(()=>{}).finally(()=>{
     for(const [w] of bank)if(loadingClips.get(w)===request)loadingClips.delete(w)
   })
 for(const [w] of bank)loadingClips.set(w,request)
}
function match(i){
 const banks=units.map(wordBank)
 const mixed=i===units.length
 const all=banks.flat()
 const seed=mixed?shuffle(banks).flatMap(b=>shuffle(b).slice(0,2)):shuffle(banks[i])
 banks.forEach((bank,j)=>{if(mixed||i===j)warmUnit(j,bank)})
 const deck=[],used=new Set()
 for(const pair of mixed?[...seed,...shuffle(all)]:seed){
   const [w,cn]=pair
   if(used.has(w)||used.has(cn))continue
   used.add(w);used.add(cn);deck.push(pair)
 }
 const pending=shuffle(deck.slice(0,15)),extra=deck.slice(15)
 let solved=0,added=0,streak=0,top=0,chosen=null,busy=false
 panel(mixed?'全册 · 消消乐':'Unit '+(i+1)+' · 消消乐',`<div class="listenGame">
 <div class="matchStats"><b id="leftCount"></b><b id="combo"></b><b id="extraCount"></b></div>
 <progress id="mp"></progress>
 <div class="matchHead"><span>① 点喇叭听音</span><span>② 找中文意思</span></div>
 <div class="matchDeck"><div id="ear"></div><svg id="thread" aria-hidden="true"></svg><div id="meaning"></div></div>
 <div id="matchTip" role="status"></div></div>`)
 const board=view.querySelector('.matchDeck'),left=$('ear'),right=$('meaning'),tip=$('matchTip')
 function update(msg){
   $('leftCount').textContent='剩余 '+(15+added-solved)+' 对'
   $('combo').textContent='连击 × '+streak
   $('extraCount').textContent='加词 +'+added
   $('mp').max=15+added;$('mp').value=solved
   tip.textContent=msg
 }
 function put(pair){
   const [w,cn]=pair
   const sound=document.createElement('button'),meaning=document.createElement('button')
   sound.innerHTML=icon('sound')+'<i></i><i></i><i></i><i></i><i></i>'
   meaning.textContent=cn
   sound.onclick=()=>{
     if(busy)return
     chosen?.classList.remove('listening')
     chosen=sound
     sound.classList.add('listening')
     sound.heard=false
     tip.textContent='正在加载发音…'
     say(w,sound,null,()=>{
       sound.heard=true
       tip.textContent='选右边的中文，也可以再听一次。'
     },()=>{
       sound.heard=false
       tip.textContent='没有听到发音？请检查音量和网络，再点一次。'
     })
   }
   meaning.onclick=()=>{
     if(busy)return
     if(!chosen?.heard){tip.textContent='请先点左边的喇叭，听到发音再选。';return}
     busy=true
     const picked=chosen
     chosen=null
     picked.classList.remove('listening')
     if(picked!==sound){
       streak=0;added++
       if(left.children.length<6)put(extra.shift())
       else pending.push(null)
       update('没配上！加 1 个词，再听一遍吧。')
       for(const el of [picked,meaning])el.classList.add('missed')
       setTimeout(()=>{for(const el of [picked,meaning])el.classList.remove('missed');busy=false},520)
       return
     }
     extra.push(pair)
     solved++;streak++;top=Math.max(top,streak)
     const rect=board.getBoundingClientRect(),a=sound.getBoundingClientRect(),b=meaning.getBoundingClientRect()
     const x=a.right-rect.left,y=a.top+a.height/2-rect.top,z=b.left-rect.left,h=b.top+b.height/2-rect.top
     $('thread').innerHTML=`<path d="M${x} ${y} C${(x+z)/2} ${y},${(x+z)/2} ${h},${z} ${h}" />`
     sound.innerHTML='';sound.textContent=w
     sound.classList.add('joined');meaning.classList.add('joined')
     update('配对成功！ '+w+' · '+cn)
     burst(meaning,10);chime()
     setTimeout(()=>{
       if(!board.isConnected)return
       $('thread').replaceChildren()
       sound.remove();meaning.remove()
       if(pending.length)put(pending.shift()||extra.shift())
       if(!left.children.length)return complete()
       busy=false
     },680)
   }
   left.insertBefore(sound,left.children[Math.floor(Math.random()*(left.children.length+1))]||null)
   right.insertBefore(meaning,right.children[Math.floor(Math.random()*(right.children.length+1))]||null)
   Array.from(left.children).forEach((b,j)=>b.setAttribute('aria-label','播放第 '+(j+1)+' 个发音'))
 }
 function complete(){
   const best=state.matchBest||(state.matchBest={})
   best[i]=Math.min(best[i]??Infinity,added)
   save()
   panel('消消乐 · 闯关成功',`<div class="victory"><h3>${added?'全部消除！':'🏆 一次全对！'}</h3>${fox}
     <p>配对 ${solved} 组 · 加词 ${added} 个 · 最高连击 ${top}</p>
     <div class="buttons">${btn('match '+i,'再玩一次','light')}${btn(mixed?'matchMenu':'match '+(i+1),mixed?'回到选关':i===totalUnits-1?'全册挑战':'下一关','cta')}</div></div>`)
   chime(true);say('Fantastic!')
 }
 for(let n=0;n<5;n++)put(pending.shift())
 update('连对消除，连错加 1 个词。')
}

function advanced(choose,u){
 const pool=wordBank(u)
 const spell=([w,c])=>({title:'听发音，按顺序拼写单词',prompt:c,answer:w,build:true,spell:true,hint:'可以重复听，注意字母顺序。'})
 if(stage===0){
   const words=shuffle(pool.slice(0,Math.max(15,u.words.length)))
   const quiz=words.slice(0,-3).map(([w,c],j)=>{
     const side=j%2
     const others=shuffle(words.filter(pair=>pair[0]!==w)).slice(0,3).map(pair=>pair[side])
     return choose(side?'听音辨义，选出正确中文':'看中文，找对应的英语',side?'':c,side?w:'',[side?c:w,...others],w+' · '+c)
   })
   const [title,scene,opts,hint]=u.special
   return [...quiz,{title:'连连看，先点英文，再点中文',pairs:words.slice(-3),hint:'把剩下的三组配完。'},choose(title,scene,'',opts,hint),...words.filter(([w])=>/^[a-z]{3,7}$/.test(w)).slice(0,2).map(spell)]
 }
 if(stage===1){
   const checks=u.checks||[[
     ['下午见到同学','Good ___, Coco!','afternoon','morning','evening','下午用 afternoon。'],
     ['询问对方的名字','What is ___ name?','your','my','I','询问对方用 your。'],
     ['问对方是不是露比','___ you Ruby?','Are','Is','Am','you 要和 are 搭配。'],
     ['介绍一位好朋友','This ___ my friend.','is','are','am','介绍一个人用 This is。'],
     ['介绍你的妈妈','___ is my mother.','She','He','It','指妈妈时用 She。'],
     ['问照片中的男士是不是爷爷','Is ___ your grandpa?','he','she','I','指爷爷时用 he。'],
     ['问年龄，补全问句','How ___ are you?','old','many','much','问年龄用 How old。'],
     ['告诉家人你会唱歌','I can ___ for you.','sing','sings','singing','can 后面用动词原形。']
   ][unit]]
   const pairs=u.lines.flatMap(([q,cn,r,rc])=>[[q,cn],[r,rc]])
   const listen=shuffle(pairs).map(([line,cn])=>choose('听完整句话，选出它的意思','',line,[cn,...shuffle(pairs.filter(p=>p[0]!==line)).slice(0,3).map(p=>p[1])],line+' · '+cn))
   const build=shuffle(pairs.filter(([s])=>s.split(' ').length>=2)).map(([answer,prompt])=>({title:'根据中文，把句子拼完整',answer,prompt,build:true,hint:'先尝试自己拼，再点上方听原句。'}))
   const replies=u.lines.map(([q,qcn,t,cn],i)=>{
     const context=!bookInfo&&yilin&&unit===2?['你是可可，请肯定回答','你是小狐狸，请纠正对方']:!bookInfo&&yilin?['照片里是爷爷，怎么回答？','照片里是奶奶，怎么回答？']:null
     return choose(context?context[i]:bookInfo?'选出表示“'+cn+'”的回答':'听对话，选出合适的回答',q,q,[t,u.lines[(i+1)%u.lines.length][2],u.distract],qcn+' 可以回答“'+cn+'”')
   })
   const gaps=checks.map(([title,scene,a,b,c,tip])=>choose(title,scene,'',[a,b,c],tip))
   return [...replies,...listen,...gaps,...build]
 }
 const ls=shuffle(u.letters)
 if(bookInfo)return ls.flatMap(([l,w,c])=>[
   choose('听单词，补全缺少的字母',w.replace(l,'＿')+' · '+c,w,[l,...shuffle([...new Set([...ls.map(x=>x[0]),...'bpdtkgfvrlmn'])].filter(x=>x!==l)).slice(0,3)],w+' · '+c),
   spell([w,c])
 ])
 return ls.flatMap(([l,w,c])=>[
   choose('听字母，找出小写','',l.toUpperCase(),[l,...shuffle([...new Set([...ls.map(x=>x[0]),'b','d','p','q'])].filter(x=>x!==l)).slice(0,3)],l.toUpperCase()+' 和 '+l+' 是一对。'),
   choose('找出单词中缺少的字母',w.replace(l,'_')+' · '+c,w,[l,...shuffle([...new Set(w+'aeiou')].filter(x=>x!==l)).slice(0,3)],w+' · '+c)
 ]).concat(ls.map(([,w,c])=>spell([w,c])))
}
;
function post(g){
 const bag=shuffle(units[g.id].words)
 g.goal=g.hard?9:6
 function deal(){
  const [word,cn]=bag[g.hits]
  const choices=shuffle([cn,...shuffle(bag.map(x=>x[1]).filter(x=>x!==cn)).slice(0,2)])
  g.field.innerHTML='<div class="postbox">'+choices.map(t=>'<button><span>📮</span>'+t+'</button>').join('')+'</div><button class="envelope">💌 '+(g.hard&&!state.mute?'听一听':word)+'</button>'
  const mail=g.field.lastChild,boxes=[...g.field.firstChild.children]
  function deliver(box){
   if(g.freeze||g.paused)return
   const ok=choices[boxes.indexOf(box)]===cn
   if(ok){
    const a=mail.getBoundingClientRect(),b=box.getBoundingClientRect()
    mail.animate([{transform:'none'},{transform:'translate('+(b.x+b.width/2-a.x-a.width/2)+'px,'+(b.y-a.y)+'px) scale(.2) rotate(15deg)'}],{duration:390,fill:'forwards'})
   }
   hit(g,ok,box,ok?word+' · '+cn:'这不是收件人，再投一次。',ok?deal:()=>say(word),.7)
  }
  boxes.forEach(b=>b.onclick=()=>deliver(b))
  g.help=()=>boxes[choices.indexOf(cn)].classList.add('beacon')
  mail.onpointerdown=e=>{
   if(g.freeze||g.paused)return
   mail.setPointerCapture(e.pointerId)
   const x=e.clientX,y=e.clientY
   mail.onpointermove=p=>mail.style.transform='translate('+(p.clientX-x)+'px,'+(p.clientY-y)+'px)'
   mail.onpointercancel=mail.onpointerup=p=>{
    mail.onpointermove=null
    mail.style.transform=''
    const box=document.elementFromPoint(p.clientX,p.clientY)?.closest('.postbox button')
    if(box)deliver(box)
    else say(word)
   }
  }
  cue(g,word,'把信送到家','把信拖到对应的信箱，或直接点信箱。',word+' 的意思是“'+cn+'”。')
 }
 deal()
}
function floaters(g){
 const bag=shuffle(units[g.id].words)
 g.goal=g.hard?9:6
 function launch(){
  const [word,cn]=bag[g.hits]
  const order=shuffle([word,...shuffle(bag.map(x=>x[0]).filter(w=>w!==word)).slice(0,2)])
  g.field.innerHTML=order.map((w,i)=>'<button class="skyride" style="left:'+(17+i*33)+'%"><span>🎈</span><b>'+w+'</b></button>').join('')
  const cards=[...g.field.children]
  g.tick=()=>cards.forEach((c,i)=>c.style.top=(50+27*Math.sin(g.time*(g.hard?2:1.15)+i*2))+'%')
  g.help=()=>cards[order.indexOf(word)].classList.add('beacon')
  cue(g,word,g.hard&&!state.mute?'听音找气球':'寻找「'+cn+'」','戳破正确的气球，让朋友平安降落。',cn+' 用英语说 '+word+'。')
  cards.forEach((c,i)=>c.onclick=()=>{
   if(g.freeze||g.paused)return
   const ok=order[i]===word
   if(ok)c.firstChild.animate([{scale:1},{scale:1.4,opacity:0}],{duration:280,fill:'forwards'})
   hit(g,ok,c,ok?word+' · '+cn:'听一听，再找一次！',ok?launch:()=>say(word))
  })
 }
 launch()
}
function speakProject(){
 const lines=[...view.querySelectorAll('.work section button.say')]
 function read(i){if(lines[i])say(lines[i].dataset.act.slice(4),lines[i],()=>read(i+1))}
 read(0)
}
;
const springBook=volume.grade==='三年级下册'
const journeyModes=[pictures,post,clockGame,floaters,orchard,memory,storm]
const picturesByWord={...{"eye":"👁️","ear":"👂","nose":"👃","hand":"✋","mouth":"👄","listen":"🎧","quiet":"🤫","book":"📖","pen":"🖊️","pencil":"✏️","ruler":"📏","glass":"🔍","paint":"🎨","brush":"🖌️","pin":"📌","schoolbag":"🎒","rainbow":"🌈","cloud":"☁️","moon":"🌙","snow":"❄️","snowman":"⛄","water":"💧","hill":"⛰️","world":"🌍","spring":"🌸","autumn":"🍂","tree":"🌳","flower":"🌼","sunflower":"🌻","mushroom":"🍄","butterfly":"🦋","bird":"🐦","fox":"🦊","hedgehog":"🦔","kangaroo":"🦘","house":"🏡","city":"🏙️","shop":"🏪","school":"🏫","hospital":"🏥","cinema":"🎬","farm":"🚜","bridge":"🌉","road":"🛣️","door":"🚪","bed":"🛏️","box":"📦","bin":"🗑️","seat":"💺","bell":"🔔","key":"🔑","light":"💡","clock":"🕐","wait":"⏳","calendar":"📅","computer":"💻","phone":"📱","printing":"🖨️","compass":"🧭","paper":"📄","list":"📝","flag":"🚩","sign":"🚸","stop":"🛑","danger":"⚠️","noise":"🔊","bike":"🚲","car":"🚗","bus":"🚌","travel":"✈️","pack":"🧳","America":"🗽","rice":"🍚","noodles":"🍜","beef":"🥩","soup":"🥣","salad":"🥗","apple":"🍎","lemon":"🍋","strawberry":"🍓","cake":"🍰","tea":"🍵","drink":"🥤","picnic":"🧺","basket":"🧺","fork":"🍴","dumpling":"🥟","mooncake":"🥮","lantern":"🏮","firework":"🎆","red packet":"🧧","balloon":"🎈","sleep":"😴","ill":"🤒","hurt":"🤕","strong":"💪","medicine":"💊","family":"👪","farmer":"👨‍🌾","doctor":"👩‍⚕️","cook":"👨‍🍳","teacher":"👩‍🏫","worker":"👷","police officer":"👮","scientist":"👨‍🔬","painter":"👨‍🎨","writer":"✍️","hero":"🦸","hat":"👒","boots":"👢","scarf":"🧣","sock":"🧦","helmet":"⛑️","money":"💰","goal":"🥅","red":"❤️","green":"💚","six":"6️⃣","nine":"9️⃣","zero":"0️⃣"},
 cow:'🐄',chicken:'🐓',sheep:'🐑',rabbit:'🐇',pig:'🐖',carrot:'🥕',duck:'🦆',
 elephant:'🐘',panda:'🐼',lion:'🦁',tiger:'🐯',monkey:'🐒',bear:'🐻',fish:'🐟',giraffe:'🦒',
 football:'⚽',basketball:'🏀','ping-pong':'🏓',run:'🏃',swim:'🏊',skate:'⛸️',
 dress:'👗',cap:'🧢',trousers:'👖',shirt:'👔',coat:'🧥',sunglasses:'🕶️',shoes:'👟',socks:'🧦'
}
function pictures(g){
 const hide=g.id===5||g.id===7
 const bag=shuffle(wordBank(units[g.id]).filter(([w])=>picturesByWord[w])).slice(0,9)
 g.goal=g.hard?bag.length:6
 function deal(){
  const [w,c]=bag[g.hits]
  const options=shuffle([w,...shuffle(bag.filter(([k])=>k!==w)).slice(0,g.hard?5:3).map(([k])=>k)])
  g.field.innerHTML='<div class="picks">'+options.map(k=>'<button aria-label="'+k+'">'+picturesByWord[k]+'</button>').join('')+'</div>'
  const tiles=[...g.field.firstChild.children]
  function ask(){
   if(hide)tiles.forEach(t=>t.textContent='❔')
   cue(g,w,g.hard&&!state.mute?'听一听，在哪里？':'找到 '+w,hide?'凭记忆点开正确的问号。':'听发音，点中正确的图案。',w+' 是'+c+'。')
   g.help=()=>tiles[options.indexOf(w)].classList.add('beacon')
  }
  if(hide){
   cue(g,'','记住位置！','图案马上要藏起来了。','')
   g.freeze=g.hard?2.5:3
   g.after=ask
  }else ask()
  tiles.forEach((t,i)=>t.onclick=()=>{
   if(g.freeze||g.paused)return
   const k=options[i],ok=k===w
   t.textContent=picturesByWord[k]
   say(k)
   hit(g,ok,t,ok?w+' · '+c:'这是 '+k+'，再找一找。',ok?deal:ask,1)
  })
 }
 deal()
}
function clockGame(g){
 const times=shuffle([[6,30],[7,20],[8,15],[9,30],[12,15],[5,20],[6,15],[7,30],[8,20]])
 g.goal=g.hard?9:6
 function round(){
  const [h,m]=times[g.hits],word=['','','','','','five','six','seven','eight','nine','','','twelve'][h]+' '+({15:'fifteen',20:'twenty',30:'thirty'})[m]
  let hour=(h+11-Math.ceil(Math.random()*(g.hard?8:4)))%12+1,min=0
  g.field.innerHTML='<div class="clockGame"><div class="dial">'+range(12).map(i=>'<b style="left:'+(50+41*Math.sin(i*Math.PI/6))+'%;top:'+(50-41*Math.cos(i*Math.PI/6))+'%">'+(i||12)+'</b>').join('')+'<i></i><i></i></div><div class="knobs"><button>时 +1</button><button>分 +5</button><button>确定 ✓</button></div></div>'
  const [short,long]=g.field.querySelectorAll('i'),[hours,minutes,check]=g.field.querySelectorAll('button')
  function draw(){
   short.style.rotate=(hour*30+min/2)+'deg'
   long.style.rotate=min*6+'deg'
   if(!g.hard)check.textContent=hour+':'+String(min).padStart(2,'0')+' ✓'
  }
  hours.onclick=()=>{if(!g.freeze&&!g.paused){hour=hour%12+1;draw()}}
  minutes.onclick=()=>{if(!g.freeze&&!g.paused){min=(min+5)%60;draw()}}
  check.onclick=()=>{
   const ok=h===hour&&m===min
   hit(g,ok,check,ok?word:hour!==h?'看看短针。':'看看长针，每大格 5 分钟。',ok?round:()=>say(word))
  }
  draw()
  cue(g,word,g.hard&&!state.mute?'听时间拨钟':word,'调好短针和长针，再点 ✓。',h+' 点 '+m+' 分，长针指向 '+m/5+'。')
 }
 round()
}
function weekGame(g){
 const days='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')
 const bag=shuffle(range(7))
 g.goal=7
 function turn(){
  const base=bag[g.hits],delta=shuffle(g.hard?[2,3,-2,-3]:[1,-1])[0],target=(base+delta+7)%7
  const clue='今天是 '+days[base]+'，'+Math.abs(delta)+' 天'+(delta>0?'后':'前')+'呢？'
  g.field.innerHTML='<div class="wheel">'+days.map((w,i)=>'<button style="--a:'+i*360/7+'deg">'+w+'</button>').join('')+'<b>📅</b></div>'
  const keys=[...g.field.querySelectorAll('button')]
  keys[base].classList.add('today')
  g.help=()=>keys[target].classList.add('beacon')
  cue(g,days[base],clue,'顺时针往后数，逆时针往前数。',clue+' 是 '+days[target]+'。')
  keys.forEach((k,i)=>k.onclick=()=>{
   if(g.freeze||g.paused)return
   say(days[i])
   const ok=i===target
   if(ok)g.field.querySelector('.wheel b').animate([{rotate:'0deg'},{rotate:delta*360/7+'deg'}],{duration:460})
   hit(g,ok,k,ok?days[i]:'从蓝色的今天开始数。',ok?turn:null,1)
  })
 }
 turn()
}
// Children assemble a voiced scene from the four units in each project.
function projects(mode=0){
 const title=['前半册小剧场','后半册小剧场'][mode],task='给每个单元选一段对话，和伙伴轮流扮演角色。'
 const group=units.slice(mode*3,mode*3+3)
 const parts=group.map((u,i)=>{
  const n=i+3*mode,p=state.script?.[n]||0,[q,c,a,d]=u.lines[p]
  return '<section><strong>'+u.theme+'</strong><div class="cast">'+u.lines.map((_,j)=>btn('cast '+(10*n+j),'台词 '+(j+1),p===j?'active':'')).join('')+'</div>'+sayBtn(q,'🐰 '+q)+'<small>'+c+'</small>'+sayBtn(a,'🦊 '+a)+'<small>'+d+'</small></section>'
 })
 panel('创作工坊','<div class="work"><nav>'+['Project 1','Project 2'].map((t,i)=>btn('projects '+i,t,i===mode?'active':'')).join('')+'</nav><h3>'+title+'</h3><p>'+task+'</p>'+btn('speech',icon('play')+'听完整表演','cta')+parts.join('')+'</div>')
}
function pick(code){
 const n=Math.floor(code/10),top=view.scrollTop
 state.script=state.script||{}
 state.script[n]=code%10
 save()
 projects(Math.floor(n/3))
 view.scrollTop=top
 say(units[n].lines[code%10][0])
}
const parkActions={projects,cast:pick,speech:speakProject}
;
const bookInfo=typeof volume==='undefined'?null:volume
const yilin=typeof landmarks!=='undefined'
const totalUnits=units.length
const parkName=bookInfo?bookInfo.title:yilin?'英语星光乐园':'英语奇遇岛'
const titles=bookInfo?[...bookInfo.titles,'雷云大作战']:yilin?['问好飞行队','姓名小邮差','双兔捉迷藏','友谊热气球','家庭翻翻乐','亲情魔法树','生日水球炮','才艺节拍秀','雷云大作战']:['泡泡飞行队','家庭翻翻乐','森林大救援','丰收果园','彩虹魔法师','数字水球炮','雷云大作战']
const animals=['cat','dog','panda','lion','rabbit','monkey','elephant','tiger']
const partners=yilin?[8,4,6,9,10,11,5,7]:[8,4,6,9,10,11]
const petNames=['棉花糖','小奶糖','芝麻团','桃桃','蓝莓','小布丁','豆豆','金宝']
const rooms=bookInfo?bookInfo.rooms:yilin?[0,3,1,0,3,1,2,3,2]:[0,3,1,1,3,2,2]
const sprite=id=>`<i class="sprite" style="--sx:${id%4*100/3}%;--sy:${Math.floor(id/4)*100/3}%"></i>`
const wins=()=>state.best.filter(Boolean).length
const nextGame=()=>Math.max(0,state.best.findIndex(x=>!x))
const buddyIcon=()=>sprite(state.buddy<0?2:partners[state.buddy])
const petButton=()=>btn('club',`${buddyIcon()}伙伴 ${wins()}/${totalUnits}`,'pill petBtn')
const scene=id=>`background-position:${id%2*100}% ${id>1?100:0}%`
const range=n=>Array.from({length:n},(_,i)=>i)
let run
function halt(){
  if(run)cancelAnimationFrame(run.frame)
  run=null
}
function burst(anchor,n=18){
  const a=anchor.getBoundingClientRect(),v=view.getBoundingClientRect()
  for(let i=0;i<n;i++){
    const dot=document.createElement('i')
    dot.className='spray'
    dot.style.cssText=`left:${a.x-v.x+a.width/2}px;top:${a.y-v.y+a.height/2+view.scrollTop}px;background:${['#ffe83f','#fff','#ff7c44','#7affb4','#ff75c8'][i%5]}`
    view.append(dot)
    const rad=i*2.4,d=(n>25?270:95)*(.45+Math.random())
    const x=Math.cos(rad)*d,y=Math.sin(rad)*d
    dot.animate([{transform:'scale(0)'},{transform:`translate(${x*.7}px,${y*.8-20}px) scale(1.3) rotate(90deg)`,offset:.42},{transform:`translate(${x}px,${y+85}px) rotate(300deg)`,opacity:0}],{duration:550+Math.random()*400}).onfinish=()=>dot.remove()
  }
}
function club(){
  panel('伙伴乐园',`<div class="club landscape" style="${scene(1)}">
    <div class="petInfo">已孵化 ${wins()} / ${totalUnits}　${wins()?'点小伙伴，让它陪你闯关！':'完成冒险，孵出第一只伙伴吧！'}</div>
    <div class="pals">${partners.map((p,i)=>btn(state.best[i]?'equip '+i:'play '+i,`
    ${sprite(state.best[i]?p:2)}<span>${state.best[i]?(i===state.buddy?'♥ ':'')+petNames[i]:titles[i]}</span>
    <small>${state.best[i]?`最高 ${state.best[i]} 分`:'去孵蛋'}</small>`,state.buddy===i?'equipped':'')).join('')}</div>
    ${wins()===totalUnits?btn('play '+totalUnits,'⚡ 雷云大作战','cta'):'<span class="locked">集齐所有伙伴，解锁雷云大作战</span>'}</div>`,'伙伴',club)
}
function equip(i){
  state.buddy=i
  save()
  club()
  burst(view.querySelector('.equipped'))
  say(animals[partners[i]-4])
}
function play(i,hard=false){
  if(i===totalUnits&&wins()<totalUnits)return club()
  unit=i
  panel(`${i===totalUnits?"终局":"第 "+(i+1)+" 关"} · ${titles[i]}`,`
    <div class="arcade landscape game${i}" style="${scene(rooms[i])}">
      <div class="scorebar">
        <div id="score"></div>
        <div id="clue" aria-live="polite"></div>
        ${btn('pause','Ⅱ','pause','aria-label="暂停游戏"')}
      </div>
      <div id="field"></div>
      <div class="dock">${btn('assist',state.buddy<0?fox:buddyIcon(),'helper','aria-label="伙伴提示"')}
      <div id="tip" role="status"></div>${btn('assist','帮帮我','aid')}</div>
      <div id="overlay" hidden></div>
    </div>`)
  view.querySelector('.bar .sound').insertAdjacentHTML('beforebegin',btn('classroom '+i,icon('book')+'讲解','toClass'))
  const g=run={id:i,hard,time:0,score:0,hits:0,streak:0,best:0,goal:6,freeze:0,paused:false,field:$('field'),tip:$('tip')}
  const modes=bookInfo?journeyModes:yilin?[flight,post,twins,floaters,memory,kin,castle,showtime,storm]:[flight,memory,forest,orchard,rainbow,castle,storm]
  modes[i](g)
  drawScore()
  g.field.onpointerdown=e=>{
    if(!g.paused&&!g.freeze&&g.point){
      g.field.setPointerCapture(e.pointerId)
      g.point(coords(e,g.field),true)
    }
  }
  g.field.onpointermove=e=>{
    if(!g.paused&&!g.freeze&&g.point&&g.field.hasPointerCapture(e.pointerId))g.point(coords(e,g.field),false)
  }
  let last=performance.now()
  function tick(now){
    if(g!==run)return
    const dt=Math.max(0,Math.min(.055,(now-last)/1000))
    last=now
    if(!g.paused){
      g.time+=dt
      if(g.freeze>0){
        g.freeze-=dt
        if(g.freeze<=0){
          g.freeze=0
          if(g.hits>=g.goal)return g.id===totalUnits?finale(g):hatch(g)
          g.after?.()
        }
      }else g.tick?.(dt)
    }
    if(g===run)g.frame=requestAnimationFrame(tick)
  }
  g.frame=requestAnimationFrame(tick)
}
function coords(e,field){
  const r=field.getBoundingClientRect()
  return [(e.clientX-r.x)/r.width*100,(e.clientY-r.y)/r.height*100]
}
function drawScore(){
  const g=run
  $('score').innerHTML=`<b>${sprite(3)}${g.score}</b><span>${g.hard?'高手 · ':''}${g.hits}/${g.goal} ${g.streak>1?'🔥'+g.streak+'连击':''}</span>`
}
function cue(g,word,text,tip,hint){
  g.word=word
  g.hint=hint
  g.tip.textContent=tip
  $('clue').innerHTML=word?sayBtn(word,text,'hear'):`<b>${text}</b>`
  if(word)say(word)
}
function assist(){
  if(!run||run.paused||run.freeze)return
  run.tip.textContent=run.hint
  run.help?.()
  if(run.word)say(run.word)
}
function hit(g,correct,anchor,info,after,delay=.68){
  if(g!==run||g.paused||g.freeze)return
  if(correct){
    g.hits++
    g.streak++
    g.best=Math.max(g.best,g.streak)
    g.score+=(10+Math.min(g.streak-1,5)*2)*(g.hard?2:1)
    burst(anchor)
    chime()
  }else{
    g.streak=0
    anchor.animate([{translate:'-6px'},{translate:'6px'},{translate:'0px'}],{duration:180,iterations:2})
  }
  g.tip.textContent=(correct?g.streak>=3?`${g.streak} 连击！`:'太棒了！':'再试试！')+info
  drawScore()
  g.after=after
  g.freeze=delay
}
function pause(){
  if(!run||run.paused)return
  run.fromPause=false
  run.paused=true
  const back=view.querySelector('.back')
  if(!back.dataset.returnLabel)back.dataset.returnLabel=back.innerHTML
  back.innerHTML=icon('back')+'游戏'
  stop()
  const o=$('overlay')
  o.hidden=false
  o.innerHTML=`<div class="break"><h3>休息一下</h3><p>${titles[unit]} · 最高 ${unit===totalUnits?state.champion||0:state.best[unit]} 分</p>
  ${btn('resume',icon('play')+'继续玩','cta')}
  ${btn('restart','重新开始','light')}${btn('switchMode',run.hard?'切到普通模式':'挑战高手模式','light')}
  ${btn('home','回到地图','light')}</div>`
}
function resume(){
  stop()
  const back=view.querySelector('.back')
  back.innerHTML=back.dataset.returnLabel
  $('overlay').hidden=true
  run.paused=false
  if(run.word)say(run.word)
}
function hatch(g){
  const i=g.id,fresh=!state.best[i],record=g.score>state.best[i]
  state.best[i]=Math.max(state.best[i],g.score)
  if(fresh)state.buddy=i
  save()
  panel(titles[i]+' · 闯关成功',`<div class="prize landscape" style="${scene(2)}">
    <h3>${fresh?'星星蛋要孵化啦！':record?'刷新最高分！':'伙伴回来啦！'}</h3>
    <p>${g.hard?'高手模式 · ':''}${g.score} 分　最高 ${g.best} 连击　伙伴 ${wins()} / ${totalUnits}</p>
    ${btn('openEgg '+i,sprite(2)+'<span>点我打开</span>','egg')}
    <div id="reward"></div></div>`)
  chime(true)
  say(['Great job!','Fantastic!','Well done!','Amazing!','Nice work!','You did it!','Great job!','Fantastic!'][i])
}
function openEgg(i){
  const egg=view.querySelector('.egg')
  if(!egg)return
  burst(egg,52)
  egg.outerHTML=`<div class="reveal">${sprite(partners[i])}${sayBtn(animals[partners[i]-4],petNames[i]+' · '+animals[partners[i]-4],'hear')}</div>`
  view.querySelector('.prize h3').textContent=wins()===totalUnits?'所有伙伴大团圆！':'你好，我是'+petNames[i]+'！'
  $('reward').innerHTML=btn('club','伙伴乐园','light')+btn('hard '+i,'高手挑战','light')+btn('play '+(wins()===totalUnits?totalUnits:nextGame()),icon('play')+(wins()===totalUnits?'终局挑战':'下一关'),'cta')
  say(animals[partners[i]-4])
}
document.addEventListener('keydown',e=>{
  if(!run||run.paused||e.altKey||e.ctrlKey)return
  if(e.key.startsWith('Arrow')){
    e.preventDefault()
    if(!run.freeze)run.key?.(e.key.slice(5))
  }
  if(e.key===' '&&document.activeElement===document.body){e.preventDefault();pause()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function laneOrder(items,target,lane){
  // Keep each wave interactive even if the player never moves.
  if(items[lane]===target){
    const swap=(lane+1+Math.floor(Math.random()*2))%3
    items[lane]=items[swap]
    items[swap]=target
  }
  return items
}
function flight(g){
  const bag=shuffle(units[g.id].words)
  const ys=[17,50,83]
  let lane=1,y=50,x,items,target,speed
  g.field.innerHTML=`<div class="wind">${range(14).map(i=>`<i style="top:${i*7}%;animation-delay:-${i*.59}s"></i>`).join('')}</div>
    <div id="plane">${sprite(0)}</div><div id="bubbles"></div>`
  const plane=$('plane'),bubbles=$('bubbles')
  function wave(){
    const [word,cn]=bag[g.hits]
    items=laneOrder(shuffle([word,...shuffle(bag.filter(w=>w[0]!==word)).slice(0,2).map(w=>w[0])]),word,lane)
    target=items.indexOf(word)
    x=84
    speed=(g.hard?26:14)+g.hits*1.7
    bubbles.style.left=x+'%'
    bubbles.innerHTML=items.map((t,k)=>`<div style="top:${ys[k]}%">${t}</div>`).join('')
    cue(g,word,g.hard&&!state.mute?'听音飞行':'飞向「'+cn+'」','点上、中、下任一航道，或按 ↑ ↓ 让飞机撞破正确的泡泡。',cn+' 是 '+word+'，飞到'+['上','中','下'][target]+'面这条航道。')
  }
  g.help=()=>{bubbles.children[target].classList.add('beacon');speed=9}
  g.point=([,py])=>lane=Math.max(0,Math.min(2,Math.floor(py*.03)))
  g.key=d=>lane=Math.min(2,Math.max(0,lane+(d==='Up'?-1:d==='Down'?1:0)))
  g.tick=dt=>{
    x-=dt*(lane===target&&!g.hard?speed*1.5:speed)
    y+=(ys[lane]-y)*Math.min(1,dt*11)
    plane.style.top=y+'%'
    plane.style.rotate=(ys[lane]-y)*.55+'deg'
    bubbles.style.left=x+'%'
    if(x<=27){
      const at=ys.reduce((a,b,k)=>Math.abs(y-b)<Math.abs(y-ys[a])?k:a,0)
      const b=bubbles.children[at]
      if(at===target)b.classList.add('popped')
      else bubbles.children[target].classList.add('beacon')
      hit(g,at===target,b,bag[g.hits].join(' · '),wave,at===target?.63:1.35)
    }
  }
  wave()
}
function memory(g){
  g.goal=g.hard?6:4
  const words=shuffle(units[g.id].words.filter(([w])=>bookInfo||['mum','dad','sister','brother','grandma','grandpa','baby','uncle','aunt','cousin','family'].includes(w))).slice(0,g.goal)
  const order=shuffle(range(g.goal*2)),cards=order.map(n=>words[n%g.goal])
  g.field.innerHTML=`<div class="deck ${g.hard?'large':''}">${order.map((n,k)=>`<button class="flip open" aria-label="第 ${k+1} 张"><span class="front">${star()}</span><span class="face ${n<g.goal?'eng':''}">${cards[k][+(n>=g.goal)]}</span></button>`).join('')}</div>`
  const els=[...g.field.querySelectorAll('.flip')]
  let first=-1
  function hide(){
    els.forEach(e=>{if(!e.disabled)e.classList.remove('open')})
    first=-1
    cue(g,'','找出好搭档','每次翻两张牌，把英文和中文凑成一对。','点亮的两张牌是一对，记住位置！')
  }
  cue(g,'','快记住卡片！','先看一眼，等卡片翻过去。','')
  g.freeze=g.hard?2:3.6
  g.after=hide
  g.help=()=>{
    const k=first<0?els.findIndex(e=>!e.disabled):first
    els.forEach((e,j)=>{if(cards[j]===cards[k])e.animate([{scale:1},{scale:1.08,filter:'brightness(1.55)'},{scale:1}],{duration:550,iterations:3})})
  }
  els.forEach((el,i)=>el.onclick=()=>{
    if(g.freeze||g.paused||first===i)return
    el.classList.add('open')
    say(cards[i][0])
    if(first<0){first=i;g.tip.textContent='再翻一张，找找它的搭档。';return}
    const pair=cards[first]===cards[i]
    if(pair)el.disabled=els[first].disabled=true
    hit(g,pair,el,pair?cards[i].join(' · '):'记好位置，下次就能找到！',hide,pair?.83:1.4)
  })
}
function forest(g){
  const cols=7,count=35
  const neighbours=k=>[k-cols,k+cols,k%cols?k-1:-1,k%cols<cols-1?k+1:-1].filter(j=>j>=0&&j<count)
  const walls=new Set([8,10,12,22,24,26,...shuffle([7,13,21,27]).slice(0,g.hard?3:1)])
  let here=0,path=[],elapsed=0
  const cells=shuffle(range(count).filter(i=>i&&!walls.has(i)))
  const pets=new Map(cells.slice(0,8).map((v,i)=>[v,i]))
  const gems=new Set(cells.slice(8,13))
  let target
  g.field.innerHTML=`<div class="forest">${range(count).map(k=>`<button ${walls.has(k)?'disabled class="bush"':'class="grass"'} aria-label="第 ${k+1} 格">${pets.has(k)?sprite(pets.get(k)+4):gems.has(k)?sprite(3):''}</button>`).join('')}<span id="walker">${fox}</span></div>`
  const tiles=[...g.field.querySelectorAll('button')],walker=$('walker')
  gems.forEach(k=>tiles[k].classList.add('gem'))
  function guide(){
    target=shuffle([...pets.keys()])[0]
    const name=animals[pets.get(target)],cn=units[2].words.find(w=>w[0]===name)[1]
    cue(g,name,g.hard&&!state.mute?'听声音找伙伴':'去救 '+name,'点草地带可可绕过灌木，走到小动物身边。沿路捡宝石加分！','去找'+cn+'！会发光的格子就是它。')
    tiles.forEach(t=>t.classList.remove('beacon'))
  }
  function route(end){
    const paths=new Map([[here,[]]])
    for(const [k,p] of paths){
      if(k===end)return p
      for(const n of neighbours(k)){
        if(!paths.has(n)&&!walls.has(n))paths.set(n,[...p,n])
      }
    }
  }
  function walk(end){
    if(g.freeze||g.paused)return
    const steps=route(end)
    if(!steps){g.tip.textContent='前面有伙伴挡路，走旁边的小路试试！';return}
    path=steps
    tiles.forEach((t,k)=>t.classList.toggle('track',path.includes(k)))
  }
  tiles.forEach((t,k)=>t.onclick=()=>walk(k))
  g.help=()=>tiles[target].classList.add('beacon')
  g.key=d=>{
    const k=here+({Left:-1,Right:1,Down:cols,Up:-cols})[d]
    if(neighbours(here).includes(k)&&!walls.has(k))walk(k)
  }
  g.tick=dt=>{
    elapsed+=dt
    if(!path.length||elapsed<.17)return
    elapsed=0
    const k=path.shift(),t=tiles[k]
    t.classList.remove('track')
    if(!path.length&&pets.has(k)&&k!==target){
      const name=animals[pets.get(k)]
      say(name)
      hit(g,false,t,'这里是 '+name+'，再找找 '+g.word+'。',()=>say(g.word),1.25)
      return
    }
    here=k
    walker.style.left=(k%cols+.5)/cols*100+'%'
    walker.style.top=(Math.floor(k/cols)+.5)/5*100+'%'
    if(gems.delete(k)){g.score+=5;t.classList.remove('gem');t.innerHTML='';burst(t,7);chime();drawScore()}
    if(k===target){
      path=[];tiles.forEach(tile=>tile.classList.remove("track"))
      pets.delete(k)
      t.innerHTML=''
      hit(g,true,t,g.word+' 得救了！',guide)
    }
  }
  guide()
}
function orchard(g){
  const fruits=['apple','banana','orange','grape'],order=shuffle([0,1,2,3,...shuffle([0,1,2,3]).slice(0,g.hard?4:2)])
  g.goal=order.length+2
  let lane=1,x=50,y,items,speed,catcher
  const xs=[16,50,84]
  function grow(){
    const word=g.hits?'sun':'water'
    cue(g,word,'小树需要 '+word,'点一下需要的东西，帮小树长大！',g.hits?'点击太阳，给嫩芽一点阳光！':'点击水滴，给小树浇水！')
    g.field.innerHTML=`<div class="seed"><div>${g.hits?'🌱':'🪴'}</div><span>${g.hits?'长出嫩芽了！':'种子好渴呀！'}</span></div>`+
      shuffle(['water','sun']).map((v,k)=>`<button class="supply" style="left:${k?80:20}%" data-item="${v}">${v==='water'?'💧':'☀️'}</button>`).join('')
    g.help=()=>g.field.querySelector(`[data-item="${word}"]`).classList.add('beacon')
    g.field.querySelectorAll('.supply').forEach(el=>el.onclick=()=>{
      if(g.freeze||g.paused)return
      const ok=word===el.dataset.item
      if(ok){
        el.animate([{left:'50%',top:'26%',opacity:0}],{duration:590,fill:'forwards'})
        g.field.querySelector('.seed div').textContent=g.hits?'🌳':'🌱'
      }
      hit(g,ok,el,ok?g.hits?'果树长大了！接住水果吧！':'嫩芽钻出来啦！':g.hint,g.hits&&ok?harvest:grow,1)
    })
  }
  function drop(){
    const f=order[g.hits-2],w=fruits[f]
    items=laneOrder(shuffle([f,...shuffle(range(4).filter(i=>i!==f)).slice(0,2)]),f,lane)
    y=9
    speed=(g.hard?36:21)+(g.hits-2)*2
    $('fall').style.top=y+'%'
    $('fall').innerHTML=items.map((id,i)=>`<span style="left:${xs[i]}%">${sprite(12+id)}</span>`).join('')
    cue(g,w,g.hard&&!state.mute?'听音接水果':'接住 '+w,'点左右两边或中间，移动篮子。也可以用 ← →。',w+' 是'+['苹果','香蕉','橙子','葡萄'][f]+'，接住发光的水果！')
    g.help=()=>{speed=12;$('fall').children[items.indexOf(f)].classList.add('beacon')}
  }
  function harvest(){
    g.field.innerHTML=`<div id="fall"></div><div id="basket">${sprite(1)}</div>`
    catcher=$('basket')
    g.point=([px])=>lane=Math.max(0,Math.min(2,Math.floor(px*.03)))
    g.key=d=>lane=Math.max(0,Math.min(2,lane+(d==='Left'?-1:d==='Right'?1:0)))
    drop()
    g.tick=dt=>{
      y+=speed*dt*(fruits[items[lane]]===g.word&&!g.hard?1.4:1)
      x+=(xs[lane]-x)*Math.min(1,dt*13)
      $('fall').style.top=y+'%'
      catcher.style.left=x+'%'
      if(y>=78){
        const at=Math.round((x-16)/34),id=items[at],el=$('fall').children[at]
        const ok=fruits[id]===g.word
        if(ok)el.classList.add('popped')
        hit(g,ok,catcher,ok?g.word+' 收进篮子了！':'接到的是 '+fruits[id]+'，目标是 '+g.word,drop,ok?.65:1.1)
      }
    }
  }
  grow()
}
function rainbow(g){
  const colors=['red','orange','yellow','green','blue','purple']
  const inks=['#ff4751','#ff9022','#ffdd24','#2ed37d','#2988ff','#a66bff']
  const recipes=[[0],[0,2],[2],[2,4],[4],[0,4]]
  const sequence=g.hard?shuffle(range(6)):[0,2,4,...shuffle([1,3,5])]
  const cn=['红','橙','黄','绿','蓝','紫']
  let chosen=[],target
  g.field.innerHTML=`<div class="skybow"><svg viewBox="0 0 480 253">${range(6).map(i=>`<path d="M${16+i*23} 238 a${224-i*23} ${224-i*23} 0 0 1 ${448-i*46} 0" fill="none" stroke="#ffffff88" stroke-width="22" stroke-linecap="round"/>`).join('')}</svg></div>
    <div class="mix"><div id="paint"></div><div id="recipe"></div></div>
    <div class="paints">${[0,2,4].map(i=>`<button data-ink="${i}" style="--inkColor:${inks[i]}"><span></span>${colors[i]}</button>`).join('')}</div>`
  const arcs=[...g.field.querySelectorAll('path')],pot=$('paint')
  function render(){
    target=sequence[g.hits]
    chosen=[]
    pot.style.background='#fff'
    $('recipe').textContent=recipes[target].length===1?'加 1 滴':'混合 2 滴'
    const formula=recipes[target].map(i=>colors[i]).join(' + ')
    cue(g,colors[target],g.hard&&!state.mute?'听音调色':'调出 '+colors[target],'点颜料瓶加颜料，把彩虹的颜色一条条变回来！',cn[target]+'色需要 '+formula+'。')
  }
  g.field.querySelectorAll('[data-ink]').forEach(el=>el.onclick=()=>{
    if(g.freeze||g.paused)return
    const ink=Number(el.dataset.ink)
    chosen.push(ink)
    const mix=recipes.findIndex(r=>r.join()===Array.from(new Set(chosen)).sort().join())
    pot.style.background=inks[mix]
    pot.animate([{scale:1.2},{scale:1}],{duration:360})
    $('recipe').textContent=chosen.map(i=>colors[i]).join(' + ')
    if(chosen.length<recipes[target].length){g.tip.textContent='再点一瓶，看看会变成什么颜色。';say(colors[ink]);return}
    const ok=mix===target
    if(ok){
      arcs[target].setAttribute('stroke',inks[target])
      arcs[target].animate([{strokeDasharray:'0 800'},{strokeDasharray:'800 800'}],{duration:730,fill:'forwards'})
    }
    say(colors[mix])
    hit(g,ok,pot,ok?'点亮了'+cn[mix]+'色！':'调出了'+cn[mix]+'色。'+g.hint,render,ok?1.05:2)
  })
  render()
}
function castle(g){
  const numbers='one two three four five six seven eight nine ten'.split(' ')
  const bag=shuffle(range(10))
  g.goal=g.hard?10:7
  let balls=[],shot,speed
  g.field.innerHTML=`<div id="sky"></div><div id="cannon"><i></i>${star()}</div><div id="jet" hidden></div>`
  const jet=$('jet'),cannon=$('cannon').firstChild
  function release(){
    const n=bag[g.hits],word=numbers[n]
    speed=g.hard?1.45:.85
    const ids=shuffle([n,...shuffle(bag.filter(i=>i!==n)).slice(0,g.hard?5:3)])
    $('sky').innerHTML=ids.map((id,k)=>`<button class="floatBall" style="--h:${[334,187,43,257,12,135][k]}">${id+1}</button>`).join('')
    balls=ids.map((id,k)=>({id,k,el:$('sky').children[k]}))
    balls.forEach(b=>b.el.onclick=()=>fire(b))
    g.help=()=>{balls.find(b=>b.id===n).el.classList.add('beacon');speed=.45}
    cue(g,word,g.hard&&!state.mute?'听音射击':'击中 '+word,'点移动的数字气球发射水球，给城堡放烟花！',word+' 是 '+(n+1)+'，瞄准发光的气球。')
  }
  function fire(b){
    if(shot||g.freeze||g.paused)return
    shot={b,t:0}
    cannon.style.rotate=Math.atan2((b.x-50)*g.field.clientWidth,(92-b.y)*g.field.clientHeight)+'rad'
    jet.hidden=false
  }
  g.tick=dt=>{
    for(const b of balls){
      const t=g.time*speed+b.k*1.7
      const columns=g.hard?3:2
      b.x=(b.k%columns+.5)*100/columns+Math.sin(t*.91)*(g.hard?4:10)
      b.y=(b.k<columns?20:58)+Math.cos(t)*5
      b.el.style.left=b.x+'%'
      b.el.style.top=b.y+'%'
    }
    if(!shot)return
    const b=shot.b,t=shot.t=Math.min(1,shot.t+dt*2.9)
    jet.style.left=50+(b.x-50)*t+'%'
    jet.style.top=92+(b.y-92)*t-Math.sin(t*Math.PI)*8+'%'
    if(t===1){
      shot=null
      jet.hidden=true
      const ok=numbers[b.id]===g.word
      if(ok){b.el.classList.add('popped');burst(b.el,34)}
      else say(numbers[b.id])
      hit(g,ok,b.el,ok?g.word+'！烟花升空！':'这是 '+numbers[b.id]+'，再找找 '+g.word,release,ok?.73:1.2)
    }
  }
  release()
  g.tick(0)
}
function quickGuide(g){
  if(!g.paused)pause()
  else if(!view.querySelector('.cheats')){
    g.fromPause=true
    view.querySelector('.back').innerHTML=icon('back')+'暂停'
  }
  const u=units[g.id===totalUnits?Math.min(g.hits,totalUnits-1):g.id]
  $('overlay').innerHTML=`<div class="break cheats"><h3>Unit ${units.indexOf(u)+1} · ${u.title}</h3>
    ${explain(u.task)}
    <div class="lex">${u.words.map(([w,c])=>sayBtn(w,w+' '+c)).join('')}</div>
    ${btn('resume',icon('play')+'继续冒险','cta')}</div>`
}
function storm(g){
  const bank=['hand ear eye name smile','dad mum baby uncle aunt','cat dog fox fish lion','sun tree apple water farm','red blue pink green black','one two six ten cake']
  g.goal=totalUnits
  const spells=yilin?units.map(u=>shuffle(u.words.filter(([w])=>/^[a-z]{3,6}$/.test(w)))[0][0]):bank.map(s=>shuffle(s.split(' '))[0])
  let current,progress,letters
  g.field.innerHTML=`<div id="cloud">
    <svg viewBox="0 0 230 145"><defs><linearGradient id="rain" x2="0" y2="1"><stop stop-color="#e2cdff"/><stop offset=".42" stop-color="#9377ed"/><stop offset="1" stop-color="#352776"/></linearGradient></defs>
    <path d="M50 119C1 118 3 52 49 54C54 17 83 18 94 24C110 -6 177 4 176 49C231 43 236 122 180 119Z" fill="url(#rain)" stroke="#fbe8ff" stroke-width="4"/>
    <g fill="#291952" stroke="#291952" stroke-width="6" stroke-linecap="round"><ellipse cx="87" cy="78" rx="5" ry="8"/><ellipse cx="142" cy="78" rx="5" ry="8"/><path d="M70 56L96 65M158 56L134 65M102 98Q115 89 127 98" fill="none"/></g>
    <path fill="#ffcc21" stroke="#fff698" stroke-width="2" d="M48 99L26 124H39L31 143L61 114H48L59 99ZM183 99L171 125H183L180 142L203 114H191L196 99Z"/></svg>
    <div class="armor">${range(totalUnits).map(()=>'<i></i>').join('')}</div></div>
    <div id="spell"></div><div id="runes"></div><div class="team">${partners.map(sprite).join('')}</div>`
  const hero=[...g.field.querySelectorAll('.team i')]
  function paint(){
    $('spell').innerHTML=letters.map((l,k)=>`<span class="${k<progress?'charged':''}">${k<progress||!g.hard?l:'?'}</span>`).join('')
  }
  function prepare(){
    current=spells[g.hits]
    progress=0
    letters=current.split('')
    const cn=units[g.hits].words.find(([w])=>current===w)[1]
    const order=shuffle(letters)
    if(order.join('')===current)order.push(order.shift())
    $('runes').innerHTML=order.map(l=>`<button>${l}</button>`).join('')
    hero[g.hits].classList.add('power')
    paint()
    cue(g,current,'第 '+(g.hits+1)+' 道闪电 · '+cn,'按顺序点字母，帮伙伴发射魔法，赶走雷云！','完整的单词是 '+current+'。')
    g.help=()=>[...$('runes').children].find(b=>!b.disabled&&b.textContent===letters[progress])?.classList.add('beacon')
  }
  $('runes').onclick=e=>{
    if(g.freeze||g.paused||e.target.tagName!=='BUTTON')return
    const b=e.target
    if(b.textContent!==letters[progress]){
      hit(g,false,b,'下一块是 '+letters[progress]+'。',()=>say(current),.55)
      $('cloud').animate([{scale:1},{scale:1.14},{scale:1}],{duration:450})
      return
    }
    g.field.querySelector('.beacon')?.classList.remove('beacon')
    b.disabled=true
    progress++
    paint()
    if(progress<letters.length){burst(b,6);chime();return}
    const k=g.hits,cloud=$('cloud')
    const beam=document.createElement('div')
    beam.className='beam'
    g.field.append(beam)
    const from=hero[k].getBoundingClientRect(),to=cloud.getBoundingClientRect(),field=g.field.getBoundingClientRect()
    beam.animate([{left:from.x+from.width/2-field.x+'px',top:'91%'},{left:to.x+to.width/2-field.x+'px',top:'22%'}],{duration:340,fill:'forwards'}).onfinish=()=>beam.remove()
    cloud.animate([{transform:'rotate(12deg)'},{transform:'rotate(-12deg)'},{transform:'rotate(0)'}],{delay:320,duration:350})
    g.field.querySelectorAll('.armor i')[k].classList.add('spent')
    hero[k].classList.remove('power')
    hero[k].classList.add('sent')
    say(current)
    hit(g,true,cloud,current+'！击破一道闪电！',prepare,1.12)
  }
  prepare()
}
function finale(g){
  state.champion=Math.max(state.champion||0,g.score)
  save()
  panel('终局胜利',`<div class="prize landscape" style="${scene(2)}">
    <h3>${parkName} · 守护星</h3><p>你和所有伙伴一起赶走了雷云！</p>
    <div class="team finalTeam">${partners.map(sprite).join('')}</div>
    <p>${g.score} 分　最佳纪录 ${state.champion} 分</p>
    <div id="reward">${btn('home','回地图','light')}${btn('hard '+totalUnits,'挑战隐藏拼写','cta')}</div></div>`)
  burst(view.querySelector('.finalTeam'),60)
  chime(true)
  say('Wow! You did it!')
}

;
const $=id=>document.getElementById(id)
const view=$('view'), key=bookInfo?bookInfo.key:yilin?'english-yilin-3a-1':'english-islands-1'
const stages=['单词寻宝','情景对话',bookInfo?'语音拼读':'字母魔法']
const state={buddy:-1,best:Array(totalUnits).fill(0),stars:units.map(()=>0),found:[],mistakes:{},mute:false}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const icon=id=>`<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`
const btn=(act,content,cls='',access='')=>`<button class="${cls}" data-act="${act}" ${access}>${content}</button>`
const soundBtn=()=>btn('sound',icon(state.mute?'mute':'sound'),'round sound',`aria-label="${state.mute?'开启':'关闭'}声音"`)
const sayBtn=(words,label=words,cls='say')=>btn(`say ${words}`,`${icon('sound')}${label}`,cls,`aria-label="听读 ${words}"`)
const star=()=>icon('star')
const fox='<img src="assets/english-3a/fox-2de009c3dfaefdcd.webp" onerror="this.onerror=null;this.src=&quot;data:image/webp;base64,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&quot;" class="fox" alt="小狐狸可可">'
const shuffle=arr=>{
  const a=arr.slice()
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
let unit=0,stage=0,noticeTimer,audioCtx
const player=new Audio()
function notice(s){
  $('notice').textContent=s
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>$('notice').textContent='',2500)
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{notice('浏览器没有保存进度，本次游戏仍可继续。')}
}
// A separate fox recording is used for game cues, including replay and hints.
let audioTimer
function say(text,button,next,onStart,onFailure){
  if(state.mute && !button)return
  if(state.mute)toggleSound()
  stop()
  const id=run&&!run.paused&&voices['@'+text]?'@'+text:text
  button?.classList.add('playing')
  let speaking=false,started=false
  function ready(){
    if(player.onended!==done||started)return
    clearTimeout(audioTimer)
    started=true
    onStart?.()
  }
  function done(){
    if(player.onended!==done)return
    clearTimeout(audioTimer)
    button?.classList.remove('playing')
    player.onended=player.ontimeupdate=null
    next?.()
  }
  function fail(){
    if(player.onended!==done)return
    onFailure?.()
    done()
  }
  function fallback(){
    if(player.onended!==done||speaking)return
    speaking=true
    player.pause()
    clearTimeout(audioTimer)
    if(!window.speechSynthesis)return fail()
    const speech=new SpeechSynthesisUtterance(text)
    speech.lang=/[一-龥]/.test(text)?'zh-CN':'en-US'
    speech.rate=.8
    speech.onstart=ready
    speech.onend=done
    speech.onerror=fail
    audioTimer=setTimeout(fail,3500)
    speechSynthesis.speak(speech)
  }
  player.onended=done
  player.ontimeupdate=()=>{if(!speaking&&player.currentTime>.06)ready()}
  function playClip(retry){
    const src=voices[id]
    if(!src)return fallback()
    player.src=src
    clearTimeout(audioTimer)
    function slow(){
      if(player.onended!==done||speaking||started||player.src!==url)return
      if(retry&&(voices[id]!==src||player.error))playClip(false)
      else fallback()
    }
    const url=player.src
    audioTimer=setTimeout(slow,3200)
    player.play().catch(()=>{
      const pending=loadingClips.get(id)
      if(retry&&pending)pending.then(slow)
      else slow()
    })
  }
  playClip(true)
}
function dialogue(i){
  const [q,,a]=units[unit].lines[i]
  const [first,second]=view.querySelectorAll('.dialogues article')[i].querySelectorAll('.line')
  say(q,first,()=>say(a,second))
}
function toggleSound(){
  state.mute=!state.mute
  if(state.mute){
    stop()
    const selected=view.querySelector('#ear .listening')
    if(selected){selected.heard=false;$('matchTip').textContent='已静音。再点喇叭可开启声音。'}
  }
  save()
  document.querySelectorAll('.sound').forEach(el=>el.outerHTML=soundBtn())
  const replay=view.querySelector('.quiz .listen')
  if(replay && !queue[step].prompt)replay.innerHTML=icon('sound')+(state.mute?queue[step].sound:'再听一遍')
}
function stop(){
  clearTimeout(audioTimer)
  player.onended=player.ontimeupdate=null
  player.pause()
  document.querySelector('.playing')?.classList.remove('playing')
  window.speechSynthesis?.cancel()
}
function chime(win=false){
  if(state.mute || !window.AudioContext)return
  if(!audioCtx)audioCtx=new AudioContext()
  const ctx=audioCtx
  ;(win?[523,659,784,1047]:[659,880]).forEach((hz,i)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.105
    osc.frequency.value=hz
    osc.connect(gain).connect(ctx.destination)
    gain.gain.setValueAtTime(.08,t)
    gain.gain.exponentialRampToValueAtTime(.001,t+.38)
    osc.start(t)
    osc.stop(t+.4)
  })
}
const earned=(i,s)=>!!(state.stars[i]&(1<<s))
const starCount=()=>state.stars.reduce((n,m)=>n+stages.filter((_,s)=>m&(1<<s)).length,0)
const firstStage=i=>Math.max(0,stages.findIndex((_,s)=>!earned(i,s)))
const nextUnit=()=>Math.max(0,state.stars.findIndex(m=>m!==7))
function scenery(u){
  const [x,y,w]=u.crop
  return `--size:${1672/w*100}%;--left:${-x/w*100}%;--top:${-y/w*150}%;`
}
// Keep only menus and lessons as return targets. Replaying a round or
// moving to another question must never resurrect a completed game.
const trail=[]
let page
function previous(){
  if(run?.paused){
    if(!run.fromPause)return resume()
    run.paused=false
    return pause()
  }
  const target=trail.pop()
  if(!target)return home()
  page=null
  target.show()
  const notes=view.querySelector('.fieldNotes')
  if(notes)notes.open=target.notes
  view.scrollTop=target.top
}
function home(){
  trail.length=0
  page=null
  halt()
  stop()
  if(view.close)view.close();else view.removeAttribute('open')
  const current=nextGame(),count=wins()
  $('app').innerHTML=`
  <header><a class="pill catalogLink" href="index.html#english-pep" aria-label="返回英语选课">${icon('back')}<span><span class="wideLabel">返回</span>选课</span></a><div class="brand"><h1>英语<span>${parkName.slice(2)}</span></h1><b>人教 PEP · ${bookInfo?.grade||'三年级上册'}</b></div>
  <div class="tools">${petButton()}
  ${btn('record',`${star()}<span><span class="wideLabel">英语</span>课堂</span>`,'pill count','aria-label="英语课堂"')}
  ${btn('book',icon('book')+'<span><span class="wideLabel">我的</span>图鉴</span>','pill','aria-label="我的图鉴"')}${soundBtn()}</div></header>
  <section class="ocean" aria-label="闯关地图">
  <svg class="route" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
  <path d="M524 350Q555 318 611 326M1034 300Q1094 279 1144 302M1528 397Q1645 501 1452 574M1071 682Q1042 643 998 664M567 678Q549 693 514 679"/>
  </svg>
  ${units.map((u,i)=>btn('play '+i,`<span class="tile" style="${scenery(u)}"></span>
    <span class="sign"><strong>${i+1}</strong>${titles[i]}<i class="token">${sprite(state.best[i]?partners[i]:2)}</i></span>`,
    'isle '+(current===i&&count<totalUnits?'current':''),`style="--x:${u.pos[0]}%;--y:${u.pos[1]}%" aria-label="第${i+1}关 ${titles[i]} ${u.title}"`)).join('')}
  ${[[8,20],[59,48],[32,56],[63,88],[93,59],[29,88],[66,15],[6,50]].map(([x,y],i)=>`<i class="spark" style="left:${x}%;top:${y}%;animation-delay:${i*.39}s"></i>`).join('')}
  </section>
  <footer>${yilin?btn('projects',icon('star')+'创作工坊','pill workshop'):''}<div class="guide">${fox}<div class="speech">${count===totalUnits?'所有伙伴到齐啦！<br>一起赶走雷云吧！':count?'还差 '+(totalUnits-count)+' 只伙伴！<br>快去救星星蛋！':'快开飞机来帮我！<br>一起救回星星蛋！'}</div></div>
  ${btn('matchMenu',icon('sound')+'消消乐','pill matchEntry')}
  ${btn(count===totalUnits?'play '+totalUnits:'play '+current,icon('play')+(count===totalUnits?'终局挑战':count?'继续冒险':'开始冒险'),'cta start')}
  ${btn('explore '+Math.max(0,units.findIndex((_,i)=>[0,1,2,3].some(j=>!found(i,j)))),icon('compass')+'自由探索','exploreBtn')}</footer>`
}
function panel(title,body,name,show){
  if(page&&page.name!==name){
    trail.push({...page,top:view.scrollTop,notes:!!view.querySelector('.fieldNotes[open]')})
  }
  if(!page&&name&&trail[trail.length-1]?.name===name)trail.pop()
  page=show?{name,show}:null
  const label=trail.length?trail[trail.length-1].name:'地图'
  halt()
  stop()
  view.innerHTML=`<div class="bar">${btn('previous',icon('back')+label,'back')}<h2>${title}</h2>${soundBtn()}</div>${body}`
  if(view.showModal){if(!view.open)view.showModal()}else view.setAttribute('open','')
  view.scrollTop=0
  view.querySelector('.bar button').focus({preventScroll:true})
}
const explain=t=>btn('explain',icon('sound')+'<span>'+t+'</span>','tip explain')
function lesson(i,s=firstStage(i)){
  unit=i
  stage=s
  const u=units[i]
  warmUnit(i,wordBank(u))
  const startPage=yilin?8+8*i+(i>=4?2:0):2+12*i
  let contents
  if(s===0){
    const cards=[...u.words,...wordBank(u).filter(([w])=>!u.words.some(([t])=>t===w))]
    contents=`${explain(u.task)}<div class="words">${cards.map(([w,cn])=>sayBtn(w,`<b>${w}</b><small>${cn}</small>`,'word '+('red orange blue green yellow pink white black brown purple'.split(' ').includes(w)?'color '+w:''))).join('')}</div>`
  }else if(s===1){
    contents=`<div class="dialogues">${u.lines.map(([q,qcn,a,acn,t],k)=>`<article>${btn('dialogue '+k,icon('play')+'连听对话','duet')}${sayBtn(q,`<b>${q}</b><small>${qcn}</small>`,'line')}${sayBtn(a,`<b>${a}</b><small>${acn}</small>`,'line reply')}${explain(t)}</article>`).join('')}</div>`
  }else{
    contents=`${u.phonics?explain(u.phonics):'<p class="tip">先听字母，再点单词，留意彩色字母的发音。</p>'}<div class="letters">${u.letters.map(([l,w,cn])=>`<div>${sayBtn(l.toUpperCase(),l.toUpperCase()+l,'letter')}${sayBtn(w,`<b>${w.replace(l,'<em>'+l+'</em>')}</b><small>${cn}</small>`,'word')}</div>`).join('')}</div><p class="tip">${bookInfo?'跟读单词，再试着拼一拼。':'伸出手指，在空中写一写这组字母。'}${!bookInfo&&i===totalUnits-1?'注意 x 在 fox 的末尾。':''}</p>`
  }
  panel(`Unit ${i+1} · ${u.theme}`,`<div class="study">
  <aside><div class="picture" style="${scenery(u)}"></div>
  ${sayBtn(u.title)}<p>${u.mission}</p>
  ${btn('play '+i,icon('play')+'玩'+titles[i],'light')}</aside>
  <div class="chapter"><nav>${stages.map((t,k)=>btn('stage '+k,(earned(i,k)?star():k+1+' ')+t,k===s?'active':'')).join('')}</nav>
  ${typeof fieldNotes==='undefined'?'':`<details class="fieldNotes"><summary>知识要点 · ${fieldNotes[i][0]}</summary>${fieldNotes[i].slice(1).map(t=>'<p>'+t+'</p>').join('')}</details>`}
  ${contents}
  <div class="actions">${btn('match '+i,icon('sound')+'消消乐','light')}${btn('quiz',icon('play')+(earned(i,s)?'再练一次':'挑战第'+(s+1)+'颗星'),'cta')}</div></div></div>`,'讲解',()=>lesson(i,s))
}
let queue,step,review,solved,part,selected
function questions(){
  const choose=(title,prompt,sound,opts,hint)=>({title,prompt,sound,opts,hint,answer:opts[0]})
  return advanced(choose,units[unit])
}
function begin(retry=false){
  review=retry
  queue=retry?Object.values(state.mistakes):questions().map(q=>({...q,unit,stage}))
  step=0
  ask()
}
function questionKey(q){return [q.unit,q.stage,q.title,q.prompt,q.sound,q.pairs?.[0][0]].join('/')}
function ask(){
  const q=queue[step]
  solved=false
  part=[]
  selected=null
  let body=''
  if(q.pairs){
    body=`<div class="pairs">${[0,1].map(k=>`<div>${shuffle([0,1,2]).map(j=>btn((k?'right ':'left ')+j,q.pairs[j][k],'answer')).join('')}</div>`).join('')}</div>`
  }else{
    const sound=q.build?q.answer:q.sound
    const listen=!q.prompt
    const opts=q.build?q.answer.split(q.spell?'':' '):q.opts
    let order=shuffle(opts)
    if(q.build && order.join(q.spell?'':' ')===q.answer)order.push(order.shift())
    body=`<div class="prompt">${sound?sayBtn(sound,listen?(state.mute?sound:'再听一遍'):q.prompt,'listen'):q.prompt}</div>
    ${q.build?'<div id="sentence">点下面的拼块</div>':''}
    <div class="choices ${q.build?'build':''}">${order.map(t=>btn('answer',t,'answer')).join('')}</div>`
  }
  panel(review?'错题练习':`第 ${unit+1} 关 · ${stages[stage]}`,`
  <div class="quiz"><div class="meter"><progress value="${step}" max="${queue.length}"></progress>${step+1} / ${queue.length}</div>
  <h3>${q.title}</h3>${body}
  <div class="feedback">${fox}<p id="hint" role="status">${q.build||q.pairs?q.hint:'大胆试试，答错也没关系！'}</p>${btn('hint','看提示','light','id="help"')}</div></div>`)
  if(q.sound)say(q.sound)
}
function respond(action,index,el){
  if(solved)return
  const q=queue[step],hint=$('hint')
  el.classList.remove('wrong')
  let correct
  if(q.pairs){
    if(action==='left'){
      view.querySelector('.picked')?.classList.remove('picked')
      selected=index
      el.classList.add('picked')
      say(q.pairs[index][0])
      hint.textContent='在右边找到它的意思吧！'
      return
    }
    if(selected===null){hint.textContent='先点左边的英文哦。';return}
    correct=index===selected
    if(correct){
      const other=view.querySelector('.picked')
      other.classList.remove('picked')
      other.classList.add('good')
      el.classList.add('good')
      other.disabled=el.disabled=true
      part.push(index)
      selected=null
      if(part.length<3){hint.textContent='配对成功！再来一组。';chime();return}
    }
  }else if(q.build){
    const chunks=q.answer.split(q.spell?'':' ')
    correct=chunks[part.length]===el.textContent
    if(correct){
      part.push(el.textContent)
      el.disabled=true
      $('sentence').textContent=part.join(q.spell?'':' ')
      if(part.length<chunks.length){hint.textContent=q.spell?'下一个字母是什么？':'接下来是哪个词？';return}
    }
  }else correct=el.textContent===q.answer
  const id=questionKey(q)
  if(!correct){
    state.mistakes[id]=q
    save()
    void el.offsetWidth
    el.classList.add('wrong')
    showHint()
    return
  }
  solved=true
  if(review){delete state.mistakes[id];save()}
  el.classList.add('good')
  $('hint').textContent=q.pairs?'三组全配对啦！':q.build?'拼对了！跟着读一遍吧。':'答对啦！'+q.hint
  $('help').outerHTML=btn('next',step+1===queue.length?'完成':'下一题','cta')
  view.querySelector('progress').value=step+1
  view.querySelector('[data-act="next"]').focus({preventScroll:true})
  chime()
  if(voices[q.answer])say(q.answer)
  else if(q.sound)say(q.sound)
}
function showHint(){
  const q=queue[step]
  $('hint').textContent=q.pairs&&selected!==null?q.pairs[selected].join(' 是 '):q.build?'下一块是 '+q.answer.split(q.spell?'':' ')[part.length]:q.hint
  if(q.build)say(q.answer)
}
function finish(){
  if(++step<queue.length)return ask()
  if(review)return book(1)
  state.stars[unit]|=1<<stage
  save()
  const done=state.stars[unit]===7,all=starCount()===totalUnits*3
  const next=done?nextUnit():unit
  panel('闯关奖励',`<div class="victory">
  <div>${stages.map((_,s)=>`<span class="${earned(unit,s)?'lit':'dim'}">${star()}</span>`).join('')}</div>
  <h3>${all?'恭喜你，英语探险家！':done?units[unit].name+'通关啦！':stages[stage]+'挑战成功！'}</h3>
  <p>${all?`全部 ${totalUnits*3} 颗星都集齐了！`:`已点亮 ${starCount()} 颗星，${units[unit].mission}的任务${done?'完成啦！':'还在继续！'}`}</p>
  ${fox}<div class="buttons">${btn('explore '+unit,icon('compass')+'去寻宝','light')}
  ${btn(all?'record':'unit '+next,all?'我的奖状':done?'前往'+units[next].name:'学习'+stages[firstStage(unit)],'cta')}</div></div>`)
  chime(true)
  say(all?'We did it!':'Good job!')
}
const found=(i,j)=>state.found.includes(i*4+j)
function explore(i,j=-1){
  unit=i
  const u=units[i], [x,y,w]=u.crop
  const [, ,word,cn,example,meaning]=u.finds[j]||[]
  const fresh=j>=0&&!found(i,j)
  if(fresh){
    state.found.push(i*4+j)
    save()
  }
  const total=u.finds.filter((_,k)=>found(i,k)).length
  panel('自由探索 · '+u.name,`
  <div class="discover">
  <div class="scene picture" style="${scenery(u)}">
  ${u.finds.map(([a,b,n,c],k)=>btn('find '+k,found(i,k)?'✓':'?',`spot ${found(i,k)?'seen':''} ${j===k?'chosen':''}`,`style="left:${(a-x)/w*100}%;top:${(b-y)/w*150}%" aria-label="${found(i,k)?c:'宝藏 '+(k+1)}"`)).join('')}</div>
  <section>
  <h4>${icon('book')} ${total===4?'本关收集完成！':fresh?'新发现！':'地图寻宝'} ${total} / 4</h4>
  ${j<0?`${fox}<p>点点图中的问号，找出藏在这里的 4 个英语单词吧！</p>`:`${sayBtn(word,word,'listen')}<p>${cn}</p>${sayBtn(example,`<b>${example}</b><small>${meaning}</small>`,'line')}`}
  ${btn('book','打开我的图鉴','light')}</section></div>
  <div class="islandTabs">${units.map((a,k)=>btn('explore '+k,a.name,i===k?'active':'')).join('')}</div>`,'探索',()=>explore(i,j))
  if(j>=0)say(word)
}
function record(){
  const count=starCount()
  panel('英语课堂',`<div class="record"><div>${star()}<h3>${count===totalUnits*3?parkName+' · 小小探险家奖状':'选一关，听讲解、练英语'}</h3>${star()}</div>
  <p>${count===totalUnits*3?'你完成了所有单元的全部挑战！':'课堂星星'}　${count} / ${totalUnits*3}</p>
  <div class="records">${units.map((u,i)=>btn('unit '+i,`${u.name}<span>${stages.map((_,s)=>`<i class="${earned(i,s)?'':'dim'}">${star()}</i>`).join('')}</span>`,'answer')).join('')}</div>
  ${btn('matchMenu',icon('sound')+'听音消消乐','light')}
  ${btn('book',icon('book')+'探索图鉴 '+state.found.length+' / '+(totalUnits*4),'light')}</div>`,'课堂',record)
}
function book(tab=0){
  const mistakes=Object.values(state.mistakes)
  panel('我的图鉴',`<div class="book"><nav>${btn('book','探索收藏 '+state.found.length+' / '+(totalUnits*4),!tab?'active':'')}${btn('book 1','错题练习 '+mistakes.length,tab?'active':'')}</nav>
  ${tab?mistakes.length?`<div class="errors">${mistakes.map(q=>`<p><b>${units[q.unit].name} · ${stages[q.stage]}</b> ${q.title}</p>`).join('')}</div>${btn('review','开始复习','cta')}`:`${fox}<p>没有待复习的题目，继续加油！</p>${btn('home','回到地图','cta')}`:
  `<p>${state.found.length===totalUnits*4?'所有宝藏都找到了！点单词再听一遍吧！':'点击问号去寻宝，点亮单词后就能随时听读。'}</p>
  ${units.map((u,i)=>`<div class="row">${btn('explore '+i,u.name,'rowTitle')}${u.finds.map(([,,w,c],j)=>found(i,j)?sayBtn(w,`<b>${w}</b><small>${c}</small>`,'word'):btn('explore '+i,'?','empty',`aria-label="探索${u.name}"`)).join('')}</div>`).join('')}`}</div>`,'图鉴',()=>book(tab))
}
const actions={
  previous,
  matchMenu,match,...(yilin?parkActions:{}),
  home,record,book,explore,dialogue,sound:toggleSound,
  play,club,equip,assist,pause,resume,openEgg,hard:i=>play(i,true),
  restart:()=>play(unit,run.hard),switchMode:()=>play(unit,!run.hard),classroom:()=>quickGuide(run),
  unit:i=>lesson(i),stage:s=>lesson(unit,s),
  quiz:()=>begin(),review:()=>begin(true),hint:showHint,next:finish,
  find:k=>explore(unit,k)
}
document.addEventListener('click',event=>{
  const el=event.target.closest('[data-act]')
  if(!el)return
  const act=el.dataset.act
  if(act==='explain')return say(el.textContent,el)
  if(act.startsWith('say '))return say(act.slice(4),el)
  const [key,arg]=act.split(' ')
  if(['answer','left','right'].includes(key))return respond(key,+arg,el)
  actions[key](arg===undefined?undefined:+arg)
})
view.addEventListener('cancel',e=>{e.preventDefault();if(run&&!run.paused)pause();else previous()})
view.addEventListener('click',e=>{
  if(e.target===view&&!run){
    const r=view.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)previous()
  }
})
home()

;(function upgradeImages(files){
  for(const [key,src] of Object.entries(files)){
    const img=new Image()
    img.fetchPriority='low'
    img.onload=()=>document.documentElement.style.setProperty('--'+key,'url('+img.src+')')
    img.src=src
  }
})({"map":"assets/english-3a/map-3900e0248c37d353-wheat.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})