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
