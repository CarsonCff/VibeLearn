// 译林版六年级上册 · 英语金色农庄
// 单元名依据教材目录：Try your best / Honesty / Great people / Getting together /
// Keeping our city clean / Going green / Old things, new life / Then and now
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['课间花园','Try your best','比一比，尽全力',
 'try尝试 best最好的 sports运动 race赛跑 run跑 jump跳 fast快的 faster更快的 strong强壮的 team小队 win赢 lose输 practise练习 again再一次 give_up放弃 proud自豪的 ready准备好的 cheer加油',
 'a:fast快的 a:class班级 a:cat猫 a:bag书包','读 fast 和 class，嘴巴张大，声音往后拖得长。读 cat 和 bag，嘴巴张开就停住，声音又短又亮。',
 '和同桌比三样本事：跑、跳、拍球。用 I run faster than you. 这样的句子把结果说出来。',
 ['Who runs faster, you or Mike?','你和迈克谁跑得更快？','Mike runs faster than me.','迈克比我跑得快。','两个人比较，用“形容词或副词 + er + than”。'],
 ['What are they doing on the playground?','他们在操场上做什么？','They are practising for the race.','他们在为赛跑做练习。','正在做的事用 be 动词加动词的 ing 形式。'],
 ['Can you jump higher than last year?','你比去年跳得更高了吗？','Yes, I practise every morning.','是的，我每天早上都练。','high 的比较级是 higher，than 后面接要比的对象。'],
 ['Our team lost the game.','我们队输了比赛。','Never give up. Try your best next time.','别放弃，下次尽全力。','give up 是放弃，try your best 是尽全力。'],
 'The ball is under the chair.'],

 ['规则哨站','Honesty','做个诚实的孩子',
 'honest诚实的 honesty诚实 truth真话 lie谎话 tell告诉 break打破 admit承认 mistake错误 sorry对不起 forgive原谅 brave勇敢的 wrong错的 right对的 hide藏 promise承诺 trust信任 careful小心的 again再一次',
 'i:kind善良的 i:mind介意 i:big大的 i:win赢','读 kind 和 mind，声音从大滑到小，拉得长。读 big 和 win，嘴巴只张开一点，声音短。',
 '想一件自己做错又承认过的小事，用三句英文说出来：做了什么、怎么承认、后来怎样。',
 ['Who broke the window?','谁打碎了窗户？','I did. I am sorry about it.','是我，我很抱歉。','承认做过的事可以只说 I did。break 的过去式是 broke。'],
 ['Why did you tell the truth?','你为什么说实话？','Because an honest child is trusted by everyone.','因为诚实的孩子人人信任。','被动的简单说法是 be 加过去分词，表示“被……”。'],
 ['Is it hard to admit a mistake?','承认错误难吗？','It is hard, but it makes you braver.','很难，但会让你更勇敢。','admit 是承认，braver 是 brave 的比较级。'],
 ['What should I do now?','我现在该怎么做？','You should say sorry and fix it.','你应该道歉并把它补好。','should 后面接动词原形，用来给建议。'],
 'My brother keeps his promise.'],

 ['彩虹画室','Great people','了不起的人物',
 'great伟大的 people人们 scientist科学家 writer作家 doctor医生 painter画家 invent发明 discover发现 study研究 famous著名的 life一生 work作品 help帮助 world世界 hero英雄 born出生 remember记住 important重要的',
 'e:she她 e:these这些 e:pen钢笔 e:red红色的','读 she 和 these，嘴角往两边拉开，声音长。读 pen 和 red，嘴巴微微张开，声音短。',
 '挑一位你佩服的人，用四句英文介绍：他是谁、做过什么、为什么重要、你学到什么。',
 ['Who was Yuan Longping?','袁隆平是谁？','He was a great scientist in China.','他是中国一位伟大的科学家。','说已经去世的人用 was，后面接身份。'],
 ['What did he do for the world?','他为世界做了什么？','He studied rice and helped many people.','他研究水稻，帮助了很多人。','过去的事用过去式，study 变成 studied。'],
 ['Is this book written by a famous writer?','这本书是一位著名作家写的吗？','Yes, it is read by children everywhere.','是的，各地的孩子都在读它。','被动的简单说法是 be + 过去分词 + by，表示“被谁做的”。'],
 ['Who is the greatest painter to you?','在你心里谁是最了不起的画家？','Qi Baishi is the most famous one here.','在这里齐白石最有名。','三个以上比较用最高级 the greatest、the most famous。'],
 'We visited the museum last Friday.'],

 ['水果工坊','Getting together','大家聚在一起',
 'get_together聚会 invite邀请 guest客人 welcome欢迎 fruit水果 apple苹果 banana香蕉 orange橙子 watermelon西瓜 plate盘子 juice果汁 share分享 enjoy享受 music音乐 game游戏 laugh笑 kitchen厨房 together一起',
 'j:juice果汁 j:jump跳 y:yes是的 y:young年轻的','读 juice 和 jump，舌头先顶住上面再放开，像在说“朱”。读 yes 和 young，舌头不碰上面，声音直接滑出去。',
 '给同学办一次小聚会：写请柬、分水果、点一首歌，每一步都用一句英文说明。',
 ['What are you doing in the kitchen?','你在厨房做什么？','I am cutting the watermelon.','我在切西瓜。','现在进行时用来说此刻正在做的事。'],
 ['How many guests are coming?','有多少客人要来？','Eight friends are coming at five.','八个朋友五点来。','进行时也能表示马上就要发生的事。'],
 ['Which fruit is the sweetest?','哪种水果最甜？','The orange is the sweetest of all.','橙子是最甜的。','三个以上比较用最高级，前面要加 the。'],
 ['Is the juice made by your mother?','这果汁是你妈妈做的吗？','Yes, it is made from fresh apples.','是的，用新鲜苹果做的。','be made by 是“由谁做的”，be made from 是“用什么做的”。'],
 'Please put the plates here.'],

 ['清洁小队','Keeping our city clean','让城市保持干净',
 'city城市 clean干净的 dirty脏的 rubbish垃圾 bin垃圾箱 pick_up捡起 throw扔 air空气 water水 river河 smoke烟 noise噪音 pollution污染 protect保护 sign标志 rule规则 street街道 volunteer志愿者',
 'b:bin垃圾箱 b:bag袋子 p:pick捡起 p:park公园','读 bin 和 bag，双唇合上再弹开，喉咙会振动。读 pick 和 park，动作一样，但只送出一股气，吹得动纸片。',
 '在校园里走一圈，数一数有几个垃圾箱，再用英文写两条你能做到的保洁规则。',
 ['Why is the river so dirty?','这条河为什么这么脏？','It is polluted by the rubbish.','它被垃圾污染了。','被动说法 be + 过去分词 + by，表示被什么弄脏。'],
 ['What are the volunteers doing?','志愿者们在做什么？','They are picking up the bottles.','他们在捡瓶子。','正在做的事用 be 动词加动词 ing。'],
 ['Is our street cleaner than before?','我们这条街比以前干净吗？','Yes, it is much cleaner now.','是的，现在干净多了。','clean 的比较级是 cleaner，much 用来加强比较。'],
 ['Where should I throw this paper?','这张纸该扔到哪里？','Put it into that green bin, please.','请扔进那个绿色垃圾箱。','should 问“该怎么做”，回答用祈使句给出做法。'],
 'The air smells fresh today.'],

 ['动物乐园','Going green','过低碳环保的生活',
 'green环保的 save节约 waste浪费 energy能源 power电 light灯 reuse再利用 recycle回收 paper纸 plastic塑料 bottle瓶子 bag袋子 tree树 plant种植 bus公交车 walk步行 earth地球 future未来',
 'o:go去 o:open打开 o:stop停下 o:lot很多','读 go 和 open，嘴巴圆起来往外滑，声音拉长。读 stop 和 lot，嘴巴张开就收住，声音短。',
 '记一天的“绿色小账”：关了几次灯、少用几个塑料袋，用 I saved … 把结果说出来。',
 ['How can we save energy at home?','在家怎么节约能源？','We can turn off the lights at noon.','中午我们可以把灯关掉。','can 后面接动词原形，turn off 是关掉。'],
 ['Are these bottles going to be thrown away?','这些瓶子要被扔掉吗？','No, they are going to be recycled.','不，它们会被回收。','be going to be + 过去分词，表示“将被……”。'],
 ['Which is greener, taking a bus or driving?','坐公交和开车哪个更环保？','Taking a bus is much greener.','坐公交环保得多。','动名词 taking 作主语，把一件事当成一个整体。'],
 ['What will you do on Tree Planting Day?','植树节你打算做什么？','I will plant two small trees.','我要种两棵小树。','will 加动词原形，表示将来要做的事。'],
 'We reuse these paper bags.'],

 ['文具小铺','Old things, new life','给旧东西换新用处',
 'old旧的 new新的 thing东西 use使用 reuse再利用 turn变成 box盒子 bottle瓶子 pencil铅笔 ruler尺子 book书 schoolbag书包 keep保存 repair修理 useful有用的 broken坏了的 idea主意 clever聪明的',
 'u:cute可爱的 u:use使用 u:cup杯子 u:but但是','读 cute 和 use，声音拉长，像在说“优”。读 cup 和 but，嘴巴放松，声音又短又闷。',
 '找一件家里要扔的旧东西，想一个新用法，用 It can be turned into … 说出来。',
 ['What can we do with this old box?','这个旧盒子能做什么？','It can be turned into a pencil box.','它可以变成一个笔盒。','can be + 过去分词，表示“能被……”。'],
 ['Is your schoolbag still useful?','你的书包还能用吗？','Yes, my mother repaired it last week.','能用，上周妈妈修好了。','repair 是修理，过去的事用过去式 repaired。'],
 ['Making new things from old ones is fun.','用旧东西做新玩意儿很有意思。','Yes, and it saves a lot of paper.','是啊，还省下不少纸。','动名词短语 making … 作主语，后面的动词用单数形式。'],
 ['Whose idea is cleverer, yours or mine?','你的主意和我的，哪个更聪明？','Yours is the cleverest in our class.','你的是全班最妙的。','两者比较用 cleverer，多者比较用 the cleverest。'],
 'He keeps his old ruler.'],

 ['快乐农场','Then and now','从前和现在不一样',
 'then那时 now现在 past过去 ago以前 change变化 before以前 after以后 life生活 letter信 phone电话 email电子邮件 village村庄 farm农场 horse马 road马路 light灯 busy忙碌的 different不同的',
 'l:life生活 l:letter信 r:road马路 r:red红色的','读 life 和 letter，舌尖顶住上牙床再放开，声音清亮。读 road 和 red，舌尖卷起来不碰上面，声音含在嘴里。',
 '采访家里的长辈：以前怎么写信、怎么出门。用 Then … Now … 写两组对比句。',
 ['How did people send news twenty years ago?','二十年前人们怎么传消息？','They wrote letters to each other.','他们互相写信。','过去的事用过去式，write 变成 wrote。'],
 ['Is life easier now than before?','现在的生活比从前方便吗？','Yes, we send emails in one second.','是的，发邮件只要一秒。','easier 是 easy 的比较级，than 后面接比较的对象。'],
 ['What was this road like then?','那时这条路是什么样的？','It was narrow, and now it is the widest one here.','那时很窄，现在是这里最宽的。','was 是 is 的过去式，the widest 是最高级。'],
 ['Are the old photos kept by your grandpa?','旧照片是爷爷保管的吗？','Yes, they are kept in a wooden box.','是的，放在一个木盒里。','be kept by 是被动说法，表示“被谁保存”。'],
 'My village looks very different.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['比较级小抄','短词加 er：fast→faster，high→higher，比较的对象放在 than 后面。','正在做的事用 be + 动词 ing：They are practising now.','开一场三项小比赛，赛后用五句比较级句子写成战报。'],
 ['诚实练习册','承认做过的事：I broke it. I did it. 过去式要记牢。','被动的简单说法：An honest child is trusted by everyone.','写一张“诚实卡”，正面写一句承诺，背面写你打算怎么做到。'],
 ['人物名片','介绍过去的人用 was / were，做过的事用过去式。','最高级前面要加 the：the greatest、the most famous。','给一位了不起的人做一张英文名片：姓名、身份、一件大事。'],
 ['聚会计划表','现在进行时也能说马上发生的事：Eight friends are coming.','be made by 是谁做的，be made from 是用什么做的，别弄混。','和同学合办一次十分钟小聚会，把流程用五句英文写下来。'],
 ['城市保洁岗','被动说法：The river is polluted by the rubbish.','比较级前加 much 表示“……得多”：much cleaner。','给校园画三个保洁标志，每个配一句英文说明。'],
 ['环保行动卡','将来被动：They are going to be recycled.','动名词作主语：Taking a bus is greener. 整句当一件事看。','连续三天记录你的环保行动，每天写一句 I saved …。'],
 ['旧物改造间','can be + 过去分词：It can be turned into a pencil box.','动名词作主语后面的动词用单数：Making things is fun.','做一件旧物改造，拍张照片，配上三句英文说明步骤。'],
 ['今昔对照表','过去用 was / were 和动词过去式，现在用一般现在时。','比较时用 than，最高用 the + 最高级：the widest road。','画一张“从前—现在”对照表，左右各写三句英文。']
]

;[
 [
 ['听线索猜场面','They are running on the playground for tomorrow\u2019s race.',['在练习赛跑','在教室写作业','在打扫操场'],'practise for the race 是为比赛做练习。'],
 ['两个人比较','Mike runs ___ than me.','faster','fast','fastest','两者比较用 faster，后面跟 than。'],
 ['说正在做的事','They ___ practising now.','are','is','be','主语是 they，用 are 加动词 ing。'],
 ['鼓励同伴','Never ___ up!','give','gives','gave','祈使句里的动词用原形。'],
 ['找出 a 读短音的词','哪个声音短？','bag','fast','class','bag 里的 a 读短音。']
 ],[
 ['听线索选回应','I broke your cup. I am really sorry.',['Never mind. Thank you for telling me.','Happy birthday to you!','Let\u2019s take a bus.'],'对方承认错误并道歉，应该表示原谅。'],
 ['承认做过的事','Who broke it? ___ did.','I','Me','My','承认时用主语 I 加 did。'],
 ['被动的说法','An honest child ___ trusted by everyone.','is','does','has','被动用 be 加过去分词。'],
 ['给出建议','You ___ tell the truth.','should','should to','shoulds','should 后面接动词原形。'],
 ['找出 i 读长音的词','哪个声音更长？','kind','big','win','kind 里的 i 读长音。']
 ],[
 ['听线索猜身份','He studied rice all his life and fed many people.',['scientist','painter','driver'],'一生研究水稻的是科学家。'],
 ['介绍过去的人','He ___ a great writer.','was','is','were','说已经去世的人用 was。'],
 ['说他做过的事','He ___ rice for many years.','studied','study','studies','过去的事用过去式 studied。'],
 ['用最高级','He is ___ famous painter in our city.','the most','more','most','最高级前面要加 the。'],
 ['找出 e 读短音的词','哪个声音短？','red','she','these','red 里的 e 读短音。']
 ],[
 ['听线索猜准备','I am cutting it into eight pieces for the guests.',['watermelon','music','game'],'切成八块分给客人的是西瓜。'],
 ['说正在做的事','I ___ cutting the fruit.','am','is','are','主语是 I，用 am 加动词 ing。'],
 ['三者以上比较','The orange is ___ sweetest of all.','the','a','more','最高级前面要加 the。'],
 ['说明是谁做的','The juice is made ___ my mother.','by','from','of','说“被谁做的”用 by。'],
 ['找出舌头不碰上面的词','读一读感觉舌头','yes','juice','jump','yes 开头的 y 舌头不碰上面。']
 ],[
 ['听线索猜原因','People throw rubbish into the river every day.',['河水被污染了','街道更干净了','空气很新鲜'],'往河里扔垃圾会造成污染。'],
 ['被动说法','The river ___ polluted by the rubbish.','is','does','has','被动用 be 加过去分词。'],
 ['说正在做的事','The volunteers ___ picking up bottles.','are','is','be','主语是复数，用 are。'],
 ['加强比较','Our street is ___ cleaner now.','much','very','more','比较级前面用 much 表示“……得多”。'],
 ['找出送气不振动的词','把纸片放嘴前读一读','park','bin','bag','park 开头的 p 只送气，喉咙不振动。']
 ],[
 ['听线索猜做法','We put the bottles into the blue bin so they can be used again.',['回收再利用','扔进河里','烧掉'],'放进回收箱是为了再利用。'],
 ['将来被动','They are going to ___ recycled.','be','is','being','be going to be 后面接过去分词。'],
 ['动名词作主语','___ a bus is greener than driving.','Taking','Take','Takes','动名词 Taking 可以作主语。'],
 ['说将来要做的事','I ___ plant two trees tomorrow.','will','am','does','will 后面接动词原形。'],
 ['找出 o 读长音的词','哪个声音更长？','open','stop','lot','open 里的 o 读长音。']
 ],[
 ['听线索猜改造','We cut the top off and put pencils inside it.',['把旧盒子变成笔盒','把盒子扔掉','把盒子送人'],'剪开放笔，是把盒子改成了笔盒。'],
 ['能被变成','It can ___ turned into a pencil box.','be','is','being','can 后面用 be 加过去分词。'],
 ['动名词作主语','___ new things from old ones is fun.','Making','Make','Makes','动名词 Making 作主语。'],
 ['多者比较','Yours is ___ cleverest idea in our class.','the','a','more','最高级前面要加 the。'],
 ['找出 u 读长音的词','声音长的是哪个？','use','cup','but','use 里的 u 读长音。']
 ],[
 ['听线索比今昔','Twenty years ago people wrote letters, but now they send emails.',['现在传消息更快了','现在传消息更慢了','从前就有电子邮件'],'从写信到发邮件，速度快多了。'],
 ['说从前的事','They ___ letters twenty years ago.','wrote','write','writes','过去的事用过去式 wrote。'],
 ['用比较级','Life is ___ now than before.','easier','easy','easiest','两者比较用 easier，后面跟 than。'],
 ['被动说法','The old photos ___ kept by my grandpa.','are','do','have','被动用 be 加过去分词。'],
 ['找出舌尖卷起来的词','读一读感觉舌头','road','life','letter','road 开头的 r 舌尖卷起来不碰上面。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'autumn',
 title:'英语金色农庄', grade:'六年级上册', icon:'🌾', key:'english-yl6a-1',
 blurb:'尽力而为、讲诚实、护城市、看今昔。八段农庄故事，学会用英语表达想法。',
 edition:'苏教译林版', anchor:'english-yilin',
 map:'map-3900e0248c37d353.webp',
 titles:['拼搏飞行队','诚实翻翻乐','人物猜猜看','聚会小邮差','清洁小邮差','环保热气球','旧物寻宝记','今昔飞行队'],
 modes:['flight','memory','pictures','post','post','floaters','memory','flight','storm'],
 rooms:[0,1,3,2,0,3,1,2,3]
}
// 场景取自春日农场这张图，每格的热点都是画面里真实画着的东西。
const landmarks=[
[1212,65,[1330,238,'slide','滑梯','I climb the slide faster than you.','我爬滑梯比你快。'],[1458,237,'dog','狗','The dog runs the fastest here.','这只狗跑得最快。'],[1558,258,'swing','秋千','They are playing on the swing.','他们在荡秋千。'],[1412,330,'ball','球','Try your best and catch the ball!','尽力去接住球！']],
[817,65,[1045,120,'bell','铃铛','The bell tells us the truth about time.','铃铛老老实实地报时。'],[936,253,'window','窗户','Who broke this window?','谁打碎了这扇窗？'],[1055,274,'rabbit','兔子','The rabbit never tells a lie.','兔子从不说谎。'],[1162,300,'flower','花','An honest child is loved by everyone.','诚实的孩子人人喜欢。']],
[1212,440,[1442,508,'rainbow','彩虹','This rainbow was painted by a great painter.','这道彩虹是一位了不起的画家画的。'],[1344,578,'cloud','云','The cloud is in his most famous work.','这朵云在他最有名的作品里。'],[1396,610,'red','红色的','Red is used in many of his pictures.','红色被用在他许多画里。'],[1550,610,'brush','画笔','He kept this brush all his life.','这支画笔他用了一辈子。']],
[0,440,[224,487,'apple','苹果','The juice is made from apples.','果汁是用苹果做的。'],[127,630,'banana','香蕉','I am cutting the bananas now.','我正在切香蕉。'],[214,660,'orange','橙子','The orange is the sweetest of all.','橙子是最甜的。'],[321,619,'watermelon','西瓜','Eight guests are sharing the watermelon.','八位客人在分西瓜。']],
[400,65,[514,197,'globe','地球仪','Our earth is protected by everyone.','我们的地球靠大家保护。'],[665,222,'blackboard','黑板','The blackboard is cleaner than before.','黑板比以前干净了。'],[593,286,'panda','熊猫','The panda is picking up rubbish.','熊猫在捡垃圾。'],[704,312,'bucket','水桶','Pour the dirty water into the bucket.','把脏水倒进水桶里。']],
[817,440,[955,523,'giraffe','长颈鹿','The giraffe needs green trees.','长颈鹿需要绿树。'],[1138,511,'monkey','猴子','The monkey is saving paper.','猴子在节约用纸。'],[994,651,'elephant','大象','Plastic bags are kept away from the elephant.','塑料袋都离大象远远的。'],[1176,641,'lion','狮子','The lion will plant a tree with us.','狮子要和我们一起种树。']],
[0,65,[175,168,'pencil','铅笔','My old pencils are still useful.','我的旧铅笔还能用。'],[265,160,'book','书','This book was repaired by my sister.','这本书是姐姐修好的。'],[345,188,'ruler','尺子','A broken ruler can be turned into a bookmark.','断尺子能变成书签。'],[235,285,'schoolbag','书包','Keeping an old schoolbag saves money.','留着旧书包能省钱。']],
[400,440,[590,514,'barn','谷仓','This barn was built many years ago.','这座谷仓是很多年前建的。'],[543,660,'cow','奶牛','Then we milked the cow by hand.','那时我们用手挤奶。'],[659,688,'pig','猪','Life is easier for the pigs now.','现在猪过得舒服多了。'],[746,695,'duck','鸭子','The ducks walked along a narrow road then.','那时鸭子走的是一条窄路。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@admit":"assets/english-3a/voice/860681e966a14de0.mp3","@after":"assets/english-3a/voice/575901b3b43b2aa3.mp3","@again":"assets/english-3a/voice/2a9606567ba5742b.mp3","@ago":"assets/english-3a/voice/8a64effcff89ed5f.mp3","@air":"assets/english-3a/voice/6f2146c3ce7e9d0b.mp3","@apple":"assets/english-3a/voice/7f65d1ad73ca03ed.mp3","@bag":"assets/english-3a/voice/93d0d0572cc1d595.mp3","@banana":"assets/english-3a/voice/eb4cd608245352f2.mp3","@before":"assets/english-3a/voice/b247b45319e94e06.mp3","@best":"assets/english-3a/voice/993697299a6793e4.mp3","@bin":"assets/english-3a/voice/2417e4de69c3f980.mp3","@book":"assets/english-3a/voice/2283582af28bb086.mp3","@born":"assets/english-3a/voice/3e4e92842119d97d.mp3","@bottle":"assets/english-3a/voice/b1c820fc9eed9beb.mp3","@box":"assets/english-3a/voice/c6df782aebb902bc.mp3","@brave":"assets/english-3a/voice/3ced205bf4da0315.mp3","@break":"assets/english-3a/voice/ca2548579ec9ab79.mp3","@broken":"assets/english-3a/voice/8b94b23c58b62f03.mp3","@bus":"assets/english-3a/voice/4e10841e11fa0f1f.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@cheer":"assets/english-3a/voice/704c93ff9ea3f4e5.mp3","@city":"assets/english-3a/voice/d2471702f2c38185.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@clever":"assets/english-3a/voice/1920c3e59a08758b.mp3","@different":"assets/english-3a/voice/b12177abc7405d79.mp3","@dirty":"assets/english-3a/voice/f9cf1495f53794bd.mp3","@discover":"assets/english-3a/voice/b107db9db7fc02b1.mp3","@doctor":"assets/english-3a/voice/9b8deee3d10d974c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@earth":"assets/english-3a/voice/5f769abf9e76fa46.mp3","@email":"assets/english-3a/voice/6a875b5386ded352.mp3","@energy":"assets/english-3a/voice/2c86ebf5ae7c70f7.mp3","@enjoy":"assets/english-3a/voice/f7615458c58a307e.mp3","@famous":"assets/english-3a/voice/cf6e80e9ed46c009.mp3","@farm":"assets/english-3a/voice/99dfd2bbc8ddbb7d.mp3","@fast":"assets/english-3a/voice/4681a6c99e282e1e.mp3","@faster":"assets/english-3a/voice/cba905a9ab31adad.mp3","@forgive":"assets/english-3a/voice/381e843a942ef5f4.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","@future":"assets/english-3a/voice/4b78ba19d011f414.mp3","@game":"assets/english-3a/voice/10fee8b3f1471ead.mp3","@get together":"assets/english-3a/voice/b01c2932e4832d95.mp3","@give up":"assets/english-3a/voice/742f1440b229b850.mp3","@great":"assets/english-3a/voice/8d2dab5bd73bb7a0.mp3","@green":"assets/english-3a/voice/9b1e9932a6fbc9a7.mp3","@guest":"assets/english-3a/voice/89fd689c164be95f.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@hero":"assets/english-3a/voice/9a8342fc58c7e1bb.mp3","@hide":"assets/english-3a/voice/4ccac8c00ef2e73b.mp3","@honest":"assets/english-3a/voice/2bf3ba60bbb19121.mp3","@honesty":"assets/english-3a/voice/4f776d875b1a3ade.mp3","@horse":"assets/english-3a/voice/206159fb4677fba2.mp3","@idea":"assets/english-3a/voice/2cc651e7bc930fde.mp3","@important":"assets/english-3a/voice/ef4e47450c2a301c.mp3","@invent":"assets/english-3a/voice/8fa9217eba98374e.mp3","@invite":"assets/english-3a/voice/d7c12b5df773ffe2.mp3","@juice":"assets/english-3a/voice/d20a67e6035e89a3.mp3","@jump":"assets/english-3a/voice/8e98bbb019f912dc.mp3","@keep":"assets/english-3a/voice/a771637cf95cffa9.mp3","@kitchen":"assets/english-3a/voice/91a751d7e530f306.mp3","@laugh":"assets/english-3a/voice/9c6457b1ce6652a2.mp3","@letter":"assets/english-3a/voice/6dc2a785c7102f4f.mp3","@lie":"assets/english-3a/voice/cb0d853539b31585.mp3","@life":"assets/english-3a/voice/91c63e883038d3ab.mp3","@light":"assets/english-3a/voice/ec6b6f83af70d904.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@lose":"assets/english-3a/voice/413cf7907a0c7ca2.mp3","@mistake":"assets/english-3a/voice/6516839bca9d99a7.mp3","@music":"assets/english-3a/voice/523ec266675ef55e.mp3","@new":"assets/english-3a/voice/6ac77e5f35d7c2c1.mp3","@noise":"assets/english-3a/voice/c2d9ba208cb36de5.mp3","@now":"assets/english-3a/voice/44d47b12e8ea1773.mp3","@old":"assets/english-3a/voice/f4866b8f350869fe.mp3","@orange":"assets/english-3a/voice/2cbbf6c9ac683c0b.mp3","@painter":"assets/english-3a/voice/d7b44d657d0fc0d3.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@paper":"assets/english-3a/voice/5c96e01e5e0ba871.mp3","@past":"assets/english-3a/voice/a1de81446501968d.mp3","@pencil":"assets/english-3a/voice/8c9347132c8efa84.mp3","@people":"assets/english-3a/voice/0e3117844de4145c.mp3","@phone":"assets/english-3a/voice/2793ed090c6f662e.mp3","@pick up":"assets/english-3a/voice/5986cdb3797fc25e.mp3","@plant":"assets/english-3a/voice/1d6669ffa81df5f8.mp3","@plastic":"assets/english-3a/voice/cca2b5e7d6edcb84.mp3","@plate":"assets/english-3a/voice/8235264d132cb686.mp3","@pollution":"assets/english-3a/voice/8f9e4d209e1c942d.mp3","@power":"assets/english-3a/voice/7614ceb08b7ad52a.mp3","@practise":"assets/english-3a/voice/a7a8e6ab03858c6c.mp3","@promise":"assets/english-3a/voice/53fd6c8b2272bf55.mp3","@protect":"assets/english-3a/voice/e8f25bf79d4f7107.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@race":"assets/english-3a/voice/742fab811113aecb.mp3","@ready":"assets/english-3a/voice/fc91ad2fd64d584f.mp3","@recycle":"assets/english-3a/voice/ee180d3d868f8242.mp3","@remember":"assets/english-3a/voice/2fb391701813350f.mp3","@repair":"assets/english-3a/voice/4d7a5801d0e72fb4.mp3","@reuse":"assets/english-3a/voice/ade4d71cceebd6f8.mp3","@right":"assets/english-3a/voice/0e39c6fe48158320.mp3","@river":"assets/english-3a/voice/e71f97194334bdb7.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@rubbish":"assets/english-3a/voice/14e2fc307dccc5f7.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","@ruler":"assets/english-3a/voice/d3502d0938e0ccce.mp3","@run":"assets/english-3a/voice/bfda9217d008d898.mp3","@save":"assets/english-3a/voice/aaa4a728ee2c5274.mp3","@schoolbag":"assets/english-3a/voice/fb2bfe12c62c0d79.mp3","@scientist":"assets/english-3a/voice/5922bcd04b4cec90.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@sign":"assets/english-3a/voice/680eecf3758fe383.mp3","@smoke":"assets/english-3a/voice/13f3d03b5646701a.mp3","@sorry":"assets/english-3a/voice/421679866679f28e.mp3","@sports":"assets/english-3a/voice/0c2e69a30d1ee046.mp3","@street":"assets/english-3a/voice/a9f201291b3bc588.mp3","@strong":"assets/english-3a/voice/afe4b2e4169269f7.mp3","@study":"assets/english-3a/voice/956f19792df0c4e4.mp3","@team":"assets/english-3a/voice/9fbccd58c312d121.mp3","@tell":"assets/english-3a/voice/3308edc51f40fcd0.mp3","@then":"assets/english-3a/voice/d81413ca31a1284d.mp3","@thing":"assets/english-3a/voice/c4ab7f9fd3e2af98.mp3","@throw":"assets/english-3a/voice/53507751b30356c4.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@tree":"assets/english-3a/voice/a677105e0a519fce.mp3","@trust":"assets/english-3a/voice/7a05aad1c252f3f4.mp3","@truth":"assets/english-3a/voice/66c33fd111d9de3f.mp3","@try":"assets/english-3a/voice/e9a00d0513d97629.mp3","@turn":"assets/english-3a/voice/e819b50c95cb5e41.mp3","@use":"assets/english-3a/voice/a714b5d8926ed8b2.mp3","@useful":"assets/english-3a/voice/658fd2552edc795e.mp3","@village":"assets/english-3a/voice/d2c389a819151c4a.mp3","@volunteer":"assets/english-3a/voice/0ebdaa66198ccca0.mp3","@walk":"assets/english-3a/voice/84a74b81a8b6f7aa.mp3","@waste":"assets/english-3a/voice/51b4cb3442666533.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@watermelon":"assets/english-3a/voice/d9aa60c7403e8fc2.mp3","@welcome":"assets/english-3a/voice/3e64654d26e5f7a1.mp3","@win":"assets/english-3a/voice/0ed1f633efa09a4a.mp3","@work":"assets/english-3a/voice/be2e5b7f159109fd.mp3","@world":"assets/english-3a/voice/038fc78b5e96a54b.mp3","@writer":"assets/english-3a/voice/f52e210fbb18ea0e.mp3","@wrong":"assets/english-3a/voice/19fa1bfb90d93d15.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A broken ruler can be turned into a bookmark.":"assets/english-3a/voice/440b24ee98770275.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","An honest child is loved by everyone.":"assets/english-3a/voice/ff0ed375c2a098e3.mp3","Are the old photos kept by your grandpa?":"assets/english-3a/voice/ce6c59fe756384ed.mp3","Are these bottles going to be thrown away?":"assets/english-3a/voice/a75bd4d33c10ad49.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","Because an honest child is trusted by everyone.":"assets/english-3a/voice/bb989169e83ad270.mp3","Can you jump higher than last year?":"assets/english-3a/voice/b725dd496abb4cb7.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Eight friends are coming at five.":"assets/english-3a/voice/1bb7bfddfa17fea0.mp3","Eight guests are sharing the watermelon.":"assets/english-3a/voice/5ae4ac8f40d57540.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Getting together":"assets/english-3a/voice/10ba60066b8cdf40.mp3","Going green":"assets/english-3a/voice/9a2533ead432b389.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Great people":"assets/english-3a/voice/0d0f1774b8b45bb7.mp3","He keeps his old ruler.":"assets/english-3a/voice/90cdc8685c3a3896.mp3","He kept this brush all his life.":"assets/english-3a/voice/3883ffe59c1c76c4.mp3","He studied rice and helped many people.":"assets/english-3a/voice/704e95462cddacbe.mp3","He was a great scientist in China.":"assets/english-3a/voice/eaa9e511348489a8.mp3","Honesty":"assets/english-3a/voice/af3f0f411cc1dbbf.mp3","How can we save energy at home?":"assets/english-3a/voice/32519438bbcd1325.mp3","How did people send news twenty years ago?":"assets/english-3a/voice/62e249296ef7ff18.mp3","How many guests are coming?":"assets/english-3a/voice/1f3d0c2077463cdf.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I am cutting the bananas now.":"assets/english-3a/voice/34d361c6c4c5765b.mp3","I am cutting the watermelon.":"assets/english-3a/voice/798e86494b606d1f.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I climb the slide faster than you.":"assets/english-3a/voice/49baa9bcd1c5f1d5.mp3","I did. I am sorry about it.":"assets/english-3a/voice/c5197adf6dc31e6f.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I will plant two small trees.":"assets/english-3a/voice/bafff707ea90f49b.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is it hard to admit a mistake?":"assets/english-3a/voice/a5905ce372a88c0c.mp3","Is life easier now than before?":"assets/english-3a/voice/3da589ec64f77bb4.mp3","Is our street cleaner than before?":"assets/english-3a/voice/ca59b5d66043d239.mp3","Is the juice made by your mother?":"assets/english-3a/voice/63c48c57bc8fa475.mp3","Is this book written by a famous writer?":"assets/english-3a/voice/23751dd584a2677c.mp3","Is your schoolbag still useful?":"assets/english-3a/voice/f67178ee5cc0c6d5.mp3","It can be turned into a pencil box.":"assets/english-3a/voice/febdf68edf8a6d82.mp3","It is hard, but it makes you braver.":"assets/english-3a/voice/d4b9f948254a4580.mp3","It is polluted by the rubbish.":"assets/english-3a/voice/ec1409b99704e7e3.mp3","It was narrow, and now it is the widest one here.":"assets/english-3a/voice/a21428cd89ae4251.mp3","J":"assets/english-3a/voice/d27907d83e502e8c.mp3","Keeping an old schoolbag saves money.":"assets/english-3a/voice/42e493ff6166d574.mp3","Keeping our city clean":"assets/english-3a/voice/fd7561052f832220.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Life is easier for the pigs now.":"assets/english-3a/voice/04830c9cab5d9aa7.mp3","Making new things from old ones is fun.":"assets/english-3a/voice/575053b705061ac4.mp3","Mike runs faster than me.":"assets/english-3a/voice/0c83a1afd5aa9dc0.mp3","My brother keeps his promise.":"assets/english-3a/voice/72afea193d3fcb6f.mp3","My old pencils are still useful.":"assets/english-3a/voice/f6d78473cb4d25fc.mp3","My village looks very different.":"assets/english-3a/voice/570bd77f5fb5a34d.mp3","Never give up. Try your best next time.":"assets/english-3a/voice/e700c653c6b6873e.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, they are going to be recycled.":"assets/english-3a/voice/7c2dedd3c174cf26.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Old things, new life":"assets/english-3a/voice/37e7e6d93441ae60.mp3","Our earth is protected by everyone.":"assets/english-3a/voice/30f17095a2b3c1a5.mp3","Our team lost the game.":"assets/english-3a/voice/bc44a078620425e9.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","Plastic bags are kept away from the elephant.":"assets/english-3a/voice/d4c7e6666c0dc3f1.mp3","Please put the plates here.":"assets/english-3a/voice/8a01345d596bf13a.mp3","Pour the dirty water into the bucket.":"assets/english-3a/voice/cc333e9a435b79c6.mp3","Put it into that green bin, please.":"assets/english-3a/voice/0d3c04524f3556cf.mp3","Qi Baishi is the most famous one here.":"assets/english-3a/voice/82ec75029790c395.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","Red is used in many of his pictures.":"assets/english-3a/voice/8e5d78ffed032a24.mp3","Taking a bus is much greener.":"assets/english-3a/voice/68544c00d2e8b6c0.mp3","The air smells fresh today.":"assets/english-3a/voice/16c4ad8135b8b952.mp3","The ball is under the chair.":"assets/english-3a/voice/83cfb549006065fe.mp3","The bell tells us the truth about time.":"assets/english-3a/voice/15bbf5a5959df386.mp3","The blackboard is cleaner than before.":"assets/english-3a/voice/9d2808b527277f19.mp3","The cloud is in his most famous work.":"assets/english-3a/voice/a1a7c9ff38960b56.mp3","The dog runs the fastest here.":"assets/english-3a/voice/83b4592fc6c95328.mp3","The ducks walked along a narrow road then.":"assets/english-3a/voice/6d4f45ffc29820cf.mp3","The giraffe needs green trees.":"assets/english-3a/voice/97883c1b221e1fe8.mp3","The juice is made from apples.":"assets/english-3a/voice/db1b2da25849b7ac.mp3","The lion will plant a tree with us.":"assets/english-3a/voice/2610d6343d731013.mp3","The monkey is saving paper.":"assets/english-3a/voice/6a07e32e03febd0c.mp3","The orange is the sweetest of all.":"assets/english-3a/voice/9cb1c9d3b74e84e9.mp3","The panda is picking up rubbish.":"assets/english-3a/voice/f13b3054ea9cfa0b.mp3","The rabbit never tells a lie.":"assets/english-3a/voice/db346b45eecd7c70.mp3","Then and now":"assets/english-3a/voice/81dae6c36075a5bb.mp3","Then we milked the cow by hand.":"assets/english-3a/voice/3e8c90bc4b58ccc9.mp3","They are picking up the bottles.":"assets/english-3a/voice/665cfc129e669d95.mp3","They are playing on the swing.":"assets/english-3a/voice/05768b4a4f9e9fcb.mp3","They are practising for the race.":"assets/english-3a/voice/286c0071fef86a2d.mp3","They wrote letters to each other.":"assets/english-3a/voice/d7f17c81d809fe9e.mp3","This barn was built many years ago.":"assets/english-3a/voice/cad7c0621796fc8f.mp3","This book was repaired by my sister.":"assets/english-3a/voice/7e92b33c85847070.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This rainbow was painted by a great painter.":"assets/english-3a/voice/cc9f86f878a34145.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Try your best":"assets/english-3a/voice/b0194af8eef87885.mp3","Try your best and catch the ball!":"assets/english-3a/voice/fd20486b4505a114.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","We can turn off the lights at noon.":"assets/english-3a/voice/f5aa75a7a6d5bb9d.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We reuse these paper bags.":"assets/english-3a/voice/d845e71b50c15aa7.mp3","We visited the museum last Friday.":"assets/english-3a/voice/5ac9828648418fd2.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are the volunteers doing?":"assets/english-3a/voice/ae11ec25dbadc65e.mp3","What are they doing on the playground?":"assets/english-3a/voice/2832babdf4c44ece.mp3","What are you doing in the kitchen?":"assets/english-3a/voice/60e1189437a8726f.mp3","What can we do with this old box?":"assets/english-3a/voice/bb7ddaf788188852.mp3","What did he do for the world?":"assets/english-3a/voice/4e06fe1c3bbd8358.mp3","What should I do now?":"assets/english-3a/voice/ebe24ca3504158b7.mp3","What was this road like then?":"assets/english-3a/voice/36194b5da1815881.mp3","What will you do on Tree Planting Day?":"assets/english-3a/voice/9361a8f3f9701748.mp3","Where should I throw this paper?":"assets/english-3a/voice/359db7bd2a8fa33f.mp3","Which fruit is the sweetest?":"assets/english-3a/voice/7fabd66855f6c067.mp3","Which is greener, taking a bus or driving?":"assets/english-3a/voice/b2655eaa32dbd0de.mp3","Who broke the window?":"assets/english-3a/voice/be8d9789fe7942d6.mp3","Who broke this window?":"assets/english-3a/voice/4eee3b23493fd29c.mp3","Who is the greatest painter to you?":"assets/english-3a/voice/0bf2a92131d441e3.mp3","Who runs faster, you or Mike?":"assets/english-3a/voice/d78459a04c395c5c.mp3","Who was Yuan Longping?":"assets/english-3a/voice/117886131f7435c4.mp3","Whose idea is cleverer, yours or mine?":"assets/english-3a/voice/e582c1802d4abd06.mp3","Why did you tell the truth?":"assets/english-3a/voice/2cf4aef416c1cde3.mp3","Why is the river so dirty?":"assets/english-3a/voice/8e5bb8c3e750a88e.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Y":"assets/english-3a/voice/c923b74d28cf0c4d.mp3","Yes, I practise every morning.":"assets/english-3a/voice/66d3daf99fc63c75.mp3","Yes, and it saves a lot of paper.":"assets/english-3a/voice/ea89ba78579a7ebf.mp3","Yes, it is made from fresh apples.":"assets/english-3a/voice/236573c02d1d8947.mp3","Yes, it is much cleaner now.":"assets/english-3a/voice/b53ad0995fe14477.mp3","Yes, it is read by children everywhere.":"assets/english-3a/voice/69b1801bda3acd3b.mp3","Yes, my mother repaired it last week.":"assets/english-3a/voice/bd81b7dc3978f609.mp3","Yes, they are kept in a wooden box.":"assets/english-3a/voice/2a97fa0e90fda8b3.mp3","Yes, we send emails in one second.":"assets/english-3a/voice/56dafc1f4ed9c574.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You should say sorry and fix it.":"assets/english-3a/voice/2644f4ecda98398a.mp3","Yours is the cleverest in our class.":"assets/english-3a/voice/aee1dcf0164e22a8.mp3","admit":"assets/english-3a/voice/82202d929d43fd23.mp3","admit 是承认，braver 是 brave 的比较级。":"assets/english-3a/voice/b778b35f74e61b78.mp3","after":"assets/english-3a/voice/67173f2dc1d3f01c.mp3","again":"assets/english-3a/voice/6965f4f64806f90b.mp3","ago":"assets/english-3a/voice/7df4a1f0792a41f4.mp3","air":"assets/english-3a/voice/2f409d9020e112ab.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","barn":"assets/english-3a/voice/bf8a3b0aa88d8916.mp3","be going to be + 过去分词，表示“将被……”。":"assets/english-3a/voice/ca7a7f8103ec1287.mp3","be kept by 是被动说法，表示“被谁保存”。":"assets/english-3a/voice/5045a7e56b33544e.mp3","be made by 是“由谁做的”，be made from 是“用什么做的”。":"assets/english-3a/voice/ee22b9b5d3e01e06.mp3","before":"assets/english-3a/voice/5b5eab2103a34921.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","best":"assets/english-3a/voice/0bca0d6566cad38b.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","bin":"assets/english-3a/voice/fc1296a1cca05420.mp3","blackboard":"assets/english-3a/voice/a611e5e7a75ab086.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","born":"assets/english-3a/voice/fbee780d20e6934e.mp3","bottle":"assets/english-3a/voice/177fc28e005881e8.mp3","box":"assets/english-3a/voice/9de5d80d5f9f4786.mp3","brave":"assets/english-3a/voice/d126f109df909b3f.mp3","break":"assets/english-3a/voice/303dfaaf3fe850c6.mp3","broken":"assets/english-3a/voice/48d0dec5fa9a3267.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","bucket":"assets/english-3a/voice/26ac8ccc0d117efe.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","but":"assets/english-3a/voice/eac9a375fe527f79.mp3","can be + 过去分词，表示“能被……”。":"assets/english-3a/voice/3af46fff38a5a433.mp3","can 后面接动词原形，turn off 是关掉。":"assets/english-3a/voice/259c3bd5b0296882.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","cheer":"assets/english-3a/voice/8e8982b55caa81f0.mp3","city":"assets/english-3a/voice/9b07d96550485e1c.mp3","class":"assets/english-3a/voice/6c65785c80a91a95.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","clean 的比较级是 cleaner，much 用来加强比较。":"assets/english-3a/voice/0c8a045abcdc1d55.mp3","clever":"assets/english-3a/voice/3b343c0055d6c700.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","cow":"assets/english-3a/voice/8177749436103196.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","cute":"assets/english-3a/voice/322c3287be5c97e9.mp3","different":"assets/english-3a/voice/c834379e255795b9.mp3","dirty":"assets/english-3a/voice/e01ab24820a3bd47.mp3","discover":"assets/english-3a/voice/e54d574101c96457.mp3","doctor":"assets/english-3a/voice/f257984ac93969ee.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","earth":"assets/english-3a/voice/01567350598bd52d.mp3","easier 是 easy 的比较级，than 后面接比较的对象。":"assets/english-3a/voice/2279a4fe21b265e4.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","email":"assets/english-3a/voice/a7b419b10b4ac913.mp3","energy":"assets/english-3a/voice/47ec1b658354179e.mp3","enjoy":"assets/english-3a/voice/1143c520f5b5b9f4.mp3","famous":"assets/english-3a/voice/a06db7b1285c57ac.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","fast":"assets/english-3a/voice/8df9ba8d2d6dade2.mp3","faster":"assets/english-3a/voice/a6b97c82d6bf5e15.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","forgive":"assets/english-3a/voice/eedf33fc5c05d263.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","future":"assets/english-3a/voice/c03f635cf80fb76b.mp3","game":"assets/english-3a/voice/f12239bd24616a06.mp3","get together":"assets/english-3a/voice/9222d17c6f5838b5.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","give up":"assets/english-3a/voice/50d4bb1e0c5e652b.mp3","give up 是放弃，try your best 是尽全力。":"assets/english-3a/voice/6ca3fdaa10eae541.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","go":"assets/english-3a/voice/4bad44851dbb7884.mp3","great":"assets/english-3a/voice/b6ec647b1054ccdb.mp3","green":"assets/english-3a/voice/a0dcfcefdca8cb60.mp3","guest":"assets/english-3a/voice/2e4c3bad83299423.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","hero":"assets/english-3a/voice/ea4162d3ca369f4f.mp3","hide":"assets/english-3a/voice/1f7875ee515df376.mp3","high 的比较级是 higher，than 后面接要比的对象。":"assets/english-3a/voice/bd5c6fea83dfb5ad.mp3","honest":"assets/english-3a/voice/23af86c8a44c392d.mp3","honesty":"assets/english-3a/voice/01d77e7b2779ccd4.mp3","horse":"assets/english-3a/voice/3b19fce81ca23a9a.mp3","idea":"assets/english-3a/voice/2c9f4367b2b28235.mp3","important":"assets/english-3a/voice/b6cd2f0c99ea1908.mp3","invent":"assets/english-3a/voice/5ce839c32e74fd8e.mp3","invite":"assets/english-3a/voice/3707438c5e924833.mp3","juice":"assets/english-3a/voice/dace104941d23feb.mp3","jump":"assets/english-3a/voice/bea274792a37036b.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","kind":"assets/english-3a/voice/c00d35d088a1ca9c.mp3","kitchen":"assets/english-3a/voice/0008385572cc4d2b.mp3","laugh":"assets/english-3a/voice/a40a8476fe9eb57f.mp3","letter":"assets/english-3a/voice/2d8eef393cb01e44.mp3","lie":"assets/english-3a/voice/1848664219df89b9.mp3","life":"assets/english-3a/voice/dc3b9b0ec961653f.mp3","light":"assets/english-3a/voice/671474052b515b0b.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","lose":"assets/english-3a/voice/fb87177618fcf6bd.mp3","lot":"assets/english-3a/voice/176ed8a702ae41b3.mp3","mind":"assets/english-3a/voice/a2351a8ba0a74ee4.mp3","mistake":"assets/english-3a/voice/964ffaec164ea9cc.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","new":"assets/english-3a/voice/1098995f6393a22a.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","noise":"assets/english-3a/voice/7d4af1add2e9d832.mp3","now":"assets/english-3a/voice/a1df59083ff0ed39.mp3","old":"assets/english-3a/voice/f852bab81e35aba4.mp3","open":"assets/english-3a/voice/884a44d027b2b051.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","painter":"assets/english-3a/voice/ae1f9e89801847fa.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","paper":"assets/english-3a/voice/76888861b2fd92e5.mp3","park":"assets/english-3a/voice/bedce5e338a76a3b.mp3","past":"assets/english-3a/voice/ab5b269fa0cc8b92.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","pencil":"assets/english-3a/voice/ada2a89b2b1c3cc9.mp3","people":"assets/english-3a/voice/87e78a263da792bf.mp3","phone":"assets/english-3a/voice/2cd2403f6414e61a.mp3","pick":"assets/english-3a/voice/2ddc5b3d9510c416.mp3","pick up":"assets/english-3a/voice/20274e1cca932c75.mp3","pig":"assets/english-3a/voice/233809f36c369baa.mp3","plant":"assets/english-3a/voice/b67d0da7d38a52e7.mp3","plastic":"assets/english-3a/voice/63ebff7ee9959bd8.mp3","plate":"assets/english-3a/voice/ede1d43c7b12dfae.mp3","pollution":"assets/english-3a/voice/1c9df67bfe1d86f9.mp3","power":"assets/english-3a/voice/8093d801c2f710ae.mp3","practise":"assets/english-3a/voice/d7ab1bc31cfe4038.mp3","promise":"assets/english-3a/voice/c81be80ac123babd.mp3","protect":"assets/english-3a/voice/3e54a445d9369bae.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","race":"assets/english-3a/voice/d134c0480dd8c8a8.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","ready":"assets/english-3a/voice/bd2dd62e5c5dc3ee.mp3","recycle":"assets/english-3a/voice/ca3fc173df869e04.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","remember":"assets/english-3a/voice/57fd6cbbd58dd062.mp3","repair":"assets/english-3a/voice/cb3e0d341d86e2e0.mp3","repair 是修理，过去的事用过去式 repaired。":"assets/english-3a/voice/9da9e4b2bc382ab7.mp3","reuse":"assets/english-3a/voice/520bf6de92cb6e65.mp3","right":"assets/english-3a/voice/a9a6ea378bd89df0.mp3","river":"assets/english-3a/voice/9c144067a1b6f996.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","rubbish":"assets/english-3a/voice/ddb7778994225a67.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","ruler":"assets/english-3a/voice/33e02187854440db.mp3","run":"assets/english-3a/voice/cdb5077b07b76afa.mp3","save":"assets/english-3a/voice/d6e377d6b2ae8add.mp3","schoolbag":"assets/english-3a/voice/e99bfdd0c47bdae4.mp3","scientist":"assets/english-3a/voice/c0510783437c8da7.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","she":"assets/english-3a/voice/ac50821f8de07853.mp3","should 后面接动词原形，用来给建议。":"assets/english-3a/voice/ecf0d0e8bc7ecbb5.mp3","should 问“该怎么做”，回答用祈使句给出做法。":"assets/english-3a/voice/bc8f2f83fb1f53e8.mp3","sign":"assets/english-3a/voice/3e803d7969b13aac.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","slide":"assets/english-3a/voice/24bb780acdf32314.mp3","smoke":"assets/english-3a/voice/0970eb09c2e69fb2.mp3","sorry":"assets/english-3a/voice/15301e0745ae7f7f.mp3","sports":"assets/english-3a/voice/1b29ddbba708d50b.mp3","stop":"assets/english-3a/voice/7d073e8bfaad2692.mp3","street":"assets/english-3a/voice/38c5f26ca6a1e6ea.mp3","strong":"assets/english-3a/voice/51a8f82ee77e707d.mp3","study":"assets/english-3a/voice/14a504105164eed5.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","swing":"assets/english-3a/voice/652c2fd8ec59be70.mp3","team":"assets/english-3a/voice/016b27bbb3fbf54a.mp3","tell":"assets/english-3a/voice/f64dda3af21ac521.mp3","then":"assets/english-3a/voice/b57200c2d6189747.mp3","these":"assets/english-3a/voice/c9bd43083056de76.mp3","thing":"assets/english-3a/voice/0b4ac3d6a4835be7.mp3","throw":"assets/english-3a/voice/612f61478776d501.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","trust":"assets/english-3a/voice/dedb6ccf8c9c4965.mp3","truth":"assets/english-3a/voice/0e227a84b5aab166.mp3","try":"assets/english-3a/voice/977bd43b5cdf7483.mp3","turn":"assets/english-3a/voice/239426abaa1e0fa2.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","use":"assets/english-3a/voice/84d7e703d01da664.mp3","useful":"assets/english-3a/voice/8160b54fbc301a57.mp3","village":"assets/english-3a/voice/9702e658c9741754.mp3","volunteer":"assets/english-3a/voice/04d5593a1904850a.mp3","walk":"assets/english-3a/voice/2252eadc6ecc9f00.mp3","was 是 is 的过去式，the widest 是最高级。":"assets/english-3a/voice/90ebaa6a53a413c2.mp3","waste":"assets/english-3a/voice/a1844b02d1c7bd46.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","watermelon":"assets/english-3a/voice/11fa021977351098.mp3","welcome":"assets/english-3a/voice/0e569fe7faac3a3b.mp3","will 加动词原形，表示将来要做的事。":"assets/english-3a/voice/6b99f658e1abf37c.mp3","win":"assets/english-3a/voice/277e28fc734ff0c0.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","work":"assets/english-3a/voice/68209313b9d1b3fe.mp3","world":"assets/english-3a/voice/041f9ba91e452b6f.mp3","writer":"assets/english-3a/voice/5e463f69a53c3abd.mp3","wrong":"assets/english-3a/voice/5824d78913686fb5.mp3","yes":"assets/english-3a/voice/52946c821677de2f.mp3","young":"assets/english-3a/voice/e6c282b761105fe4.mp3","三个以上比较用最高级 the greatest、the most famous。":"assets/english-3a/voice/a30f1812c862a2ab.mp3","三个以上比较用最高级，前面要加 the。":"assets/english-3a/voice/e0f4e0ea44184bce.mp3","两个人比较，用“形容词或副词 + er + than”。":"assets/english-3a/voice/e5193187b63a5db9.mp3","两者比较用 cleverer，多者比较用 the cleverest。":"assets/english-3a/voice/d25a969378e7c0ad.mp3","动名词 taking 作主语，把一件事当成一个整体。":"assets/english-3a/voice/c2a7a4c73d892cd6.mp3","动名词短语 making … 作主语，后面的动词用单数形式。":"assets/english-3a/voice/8fb5f0c301de93b6.mp3","和同桌比三样本事：跑、跳、拍球。用 I run faster than you. 这样的句子把结果说出来。":"assets/english-3a/voice/7c99a627497a1462.mp3","在校园里走一圈，数一数有几个垃圾箱，再用英文写两条你能做到的保洁规则。":"assets/english-3a/voice/555463caad11053f.mp3","想一件自己做错又承认过的小事，用三句英文说出来：做了什么、怎么承认、后来怎样。":"assets/english-3a/voice/3dde38d11b7056f7.mp3","找一件家里要扔的旧东西，想一个新用法，用 It can be turned into … 说出来。":"assets/english-3a/voice/56e8d0586ae5f4ff.mp3","承认做过的事可以只说 I did。break 的过去式是 broke。":"assets/english-3a/voice/2cca69ce3565485c.mp3","挑一位你佩服的人，用四句英文介绍：他是谁、做过什么、为什么重要、你学到什么。":"assets/english-3a/voice/9f951cec04253df3.mp3","正在做的事用 be 动词加动词 ing。":"assets/english-3a/voice/1a43a4a72dc8971d.mp3","正在做的事用 be 动词加动词的 ing 形式。":"assets/english-3a/voice/b0b1dcced42fc6cf.mp3","现在进行时用来说此刻正在做的事。":"assets/english-3a/voice/8463f05c1155aff1.mp3","给同学办一次小聚会：写请柬、分水果、点一首歌，每一步都用一句英文说明。":"assets/english-3a/voice/b7b4b461692843d4.mp3","被动的简单说法是 be + 过去分词 + by，表示“被谁做的”。":"assets/english-3a/voice/1b570f82dec2a88b.mp3","被动的简单说法是 be 加过去分词，表示“被……”。":"assets/english-3a/voice/76e2080de91e45b2.mp3","被动说法 be + 过去分词 + by，表示被什么弄脏。":"assets/english-3a/voice/75330a169948c787.mp3","记一天的“绿色小账”：关了几次灯、少用几个塑料袋，用 I saved … 把结果说出来。":"assets/english-3a/voice/d0d3bf63f3834156.mp3","说已经去世的人用 was，后面接身份。":"assets/english-3a/voice/3b2adc317b3d745b.mp3","读 bin 和 bag，双唇合上再弹开，喉咙会振动。读 pick 和 park，动作一样，但只送出一股气，吹得动纸片。":"assets/english-3a/voice/4e0295af0e1d021f.mp3","读 cute 和 use，声音拉长，像在说“优”。读 cup 和 but，嘴巴放松，声音又短又闷。":"assets/english-3a/voice/46dbdf24f27ec34c.mp3","读 fast 和 class，嘴巴张大，声音往后拖得长。读 cat 和 bag，嘴巴张开就停住，声音又短又亮。":"assets/english-3a/voice/e6d5e77f2bcd9cc8.mp3","读 go 和 open，嘴巴圆起来往外滑，声音拉长。读 stop 和 lot，嘴巴张开就收住，声音短。":"assets/english-3a/voice/f7946cf4d7c7c0ad.mp3","读 juice 和 jump，舌头先顶住上面再放开，像在说“朱”。读 yes 和 young，舌头不碰上面，声音直接滑出去。":"assets/english-3a/voice/3c76b30020c5b01d.mp3","读 kind 和 mind，声音从大滑到小，拉得长。读 big 和 win，嘴巴只张开一点，声音短。":"assets/english-3a/voice/b8b9e75ed9762929.mp3","读 life 和 letter，舌尖顶住上牙床再放开，声音清亮。读 road 和 red，舌尖卷起来不碰上面，声音含在嘴里。":"assets/english-3a/voice/15aff78eac3b1898.mp3","读 she 和 these，嘴角往两边拉开，声音长。读 pen 和 red，嘴巴微微张开，声音短。":"assets/english-3a/voice/2cb49ff488698c09.mp3","过去的事用过去式，study 变成 studied。":"assets/english-3a/voice/e186ff6bbc161f06.mp3","过去的事用过去式，write 变成 wrote。":"assets/english-3a/voice/1c4953d5c234e192.mp3","进行时也能表示马上就要发生的事。":"assets/english-3a/voice/cc209da465d5ca76.mp3","采访家里的长辈：以前怎么写信、怎么出门。用 Then … Now … 写两组对比句。":"assets/english-3a/voice/1feb5af60da6a539.mp3"};
const packs=["assets/english-3a/listen-c5cdb15e4157ecc5.json","assets/english-3a/listen-b1d1e3e7405b013c.json","assets/english-3a/listen-e226b4f37a7edba7.json","assets/english-3a/listen-2ac8096d8e42d4cf.json","assets/english-3a/listen-a1f5a2e717e62d8f.json","assets/english-3a/listen-df98f199fc6333ba.json","assets/english-3a/listen-5471a9d79a6a916c.json","assets/english-3a/listen-b613f06a4f60e828.json"];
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
const journeyModes=[flight,memory,pictures,post,post,floaters,memory,flight,storm]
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
 const group=units.slice(mode*4,mode*4+4)
 const parts=group.map((u,i)=>{
  const n=i+4*mode,p=state.script?.[n]||0,[q,c,a,d]=u.lines[p]
  return '<section><strong>'+u.theme+'</strong><div class="cast">'+u.lines.map((_,j)=>btn('cast '+(10*n+j),'台词 '+(j+1),p===j?'active':'')).join('')+'</div>'+sayBtn(q,'🐰 '+q)+'<small>'+c+'</small>'+sayBtn(a,'🦊 '+a)+'<small>'+d+'</small></section>'
 })
 panel('创作工坊','<div class="work"><nav>'+['Project 1','Project 2'].map((t,i)=>btn('projects '+i,t,i===mode?'active':'')).join('')+'</nav><h3>'+title+'</h3><p>'+task+'</p>'+btn('speech',icon('play')+'听完整表演','cta')+parts.join('')+'</div>')
}
function pick(code){
 const n=Math.floor(code/10),top=view.scrollTop
 state.script=state.script||{}
 state.script[n]=code%10
 save()
 projects(Math.floor(n/4))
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
  <header><a class="pill catalogLink" href="index.html#english-yilin" aria-label="返回英语选课">${icon('back')}<span><span class="wideLabel">返回</span>选课</span></a><div class="brand"><h1>英语<span>${parkName.slice(2)}</span></h1><b>苏教译林版 · ${bookInfo?.grade||'三年级上册'}</b></div>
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
})({"map":"assets/english-3a/map-3900e0248c37d353-autumn.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})