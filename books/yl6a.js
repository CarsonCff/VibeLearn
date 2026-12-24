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
