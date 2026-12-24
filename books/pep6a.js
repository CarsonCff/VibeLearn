// 人教版 PEP（三年级起点，2024 新版）六年级上册 · 英语橡树小镇
// 单元名依据新版目录：Amazing places / Getting together / Healthy life /
// Managing money well / Exploring space / Energy, nature and us
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['奇景乐园','Amazing places','了不起的地方',
 'amazing了不起的 place地方 wall城墙 tower塔 desert沙漠 lake湖 island岛 forest森林 canyon峡谷 high高的 higher更高的 highest最高的 long长的 wide宽的 deep深的 famous著名的 visit参观 million百万',
 'a:lake湖 a:cave山洞 a:map地图 a:canyon峡谷','读 lake、cave，a 像在说字母 A，词尾的 e 不发音；读 map、canyon，嘴巴张开，声音短促。',
 '挑两个你知道的地方，用 … is higher than … 和 … is the highest 各说一句。',
 ['Which lake is deeper?','哪个湖更深？','This one is deeper than that one.','这个比那个更深。','比较两样东西用比较级加 than。'],
 ['What is the highest mountain in the world?','世界上最高的山是哪座？','Mount Qomolangma is the highest.','珠穆朗玛峰最高。','三个以上比较用最高级，前面要加 the。'],
 ['How long is the Great Wall?','长城有多长？','It is more than twenty thousand kilometres long.','有两万多千米长。','How long 问长度，回答用数字加 long。'],
 ['Have you visited the forest park?','你去过那个森林公园吗？','Yes, I have. It is amazing.','去过，太了不起了。','Have you …? 问做过没有，回答用 Yes, I have.'],
 'The desert is very dry in summer.'],

 ['相聚派对','Getting together','相聚的日子',
 'together一起 party聚会 invite邀请 guest客人 birthday生日 candle蜡烛 gift礼物 card贺卡 celebrate庆祝 festival节日 dinner晚餐 family家人 relative亲戚 join加入 share分享 laugh笑 photo照片 happy开心的',
 's:sing唱歌 s:smile微笑 s:rose玫瑰 s:nose鼻子','读 sing、smile，s 像漏气，喉咙不抖；读 rose、nose，这里的 s 读成 /z/，摸喉咙会抖。',
 '给同学写一张英文邀请卡：时间、地点、做什么，开头用 Would you like to …?',
 ['Would you like to come to my party?','你愿意来我的聚会吗？','Yes, I\u2019d love to. Thank you!','愿意，太谢谢了！','Would you like to …? 是客气的邀请，答应说 I\u2019d love to.'],
 ['Have you invited Ben yet?','你邀请本了吗？','Yes, I have already sent him a card.','邀请了，我已经给他寄了贺卡。','have 加过去分词，表示事情已经做完。'],
 ['How many guests are coming?','有多少客人要来？','About twelve, including my cousins.','大约十二个，包括我的堂兄妹。','How many 后面接复数名词，回答可以用 about 加数字。'],
 ['What shall we do after dinner?','晚饭后我们做什么？','Let\u2019s share the photos we took.','我们一起看拍的照片吧。','shall we 用来商量，Let\u2019s 用来提建议。'],
 'My uncle brought a big gift yesterday.'],

 ['健康树屋','Healthy life','健康的生活方式',
 'healthy健康的 exercise锻炼 habit习惯 sleep睡觉 early早的 late晚的 breakfast早餐 vegetable蔬菜 fruit水果 sugar糖 water水 rest休息 strong强壮的 tired疲倦的 ill生病的 twice两次 seldom很少 always总是',
 'e:sleep睡觉 e:tea茶 e:bed床 e:rest休息','读 sleep、tea，e 拉得长，像在说字母 E；读 bed、rest，e 又短又平，嘴巴只开一点点。',
 '记一周的习惯表：每天几点睡、锻炼几次，用 How often 互相提问。',
 ['How often do you exercise?','你多久锻炼一次？','I run three times a week.','我一周跑三次。','How often 问频率，回答用 … times a week.'],
 ['Why do you look tired?','你怎么看起来这么累？','Because I went to bed too late.','因为我睡得太晚了。','Why 问原因，回答用 Because 开头。'],
 ['Have you had breakfast?','你吃早饭了吗？','Yes, I have. I had an egg and some milk.','吃了，我吃了一个鸡蛋，喝了点牛奶。','have had 表示已经吃过；had 是 have 的过去式。'],
 ['Is too much sugar bad for us?','糖吃太多对我们不好吗？','Yes. We should drink water instead.','是的，我们应该改喝水。','too much 后面接不可数名词；instead 表示“换成、代替”。'],
 'My brother seldom eats vegetables.'],

 ['账本邮局','Managing money well','管好自己的钱',
 'money钱 yuan元 coin硬币 note纸币 price价格 cost花费 spend花掉 save存起来 pocket_money零花钱 cheap便宜的 expensive昂贵的 buy买 sell卖 pay付钱 change零钱 list清单 need需要 want想要',
 'y:yuan元 y:yes是的 y:money钱 y:buy买','读 yuan、yes，y 在词头，发 /j/，像“呀”一下；读 money、buy，y 在词尾，发的是元音。',
 '列一张购物清单，在每样东西后面写价格，再算算一共多少钱，用 How much 互相问。',
 ['How much is this postcard?','这张明信片多少钱？','It is three yuan.','三元。','How much 问价钱，回答直接说数目加钱的单位。'],
 ['Is the lamp expensive?','这盏灯贵吗？','A little. The small one is cheaper.','有一点，小的那盏更便宜。','cheaper 是 cheap 的比较级，表示“更便宜”。'],
 ['How do you save your pocket money?','你怎么存零花钱？','I put ten yuan into a box every week.','我每周往盒子里放十元。','save 是存起来；every week 表示每周一次。'],
 ['Do you need it or just want it?','你是需要它，还是只是想要？','I just want it, so I won\u2019t buy it today.','只是想要，所以今天不买。','need 是真的需要，want 是想要；won\u2019t 是 will not 的缩写。'],
 'She paid for the stamps with a coin.'],

 ['星光剧场','Exploring space','到太空去探索',
 'space太空 star星星 planet行星 moon月亮 sun太阳 earth地球 rocket火箭 spaceship飞船 astronaut宇航员 land着陆 fly飞 light光 dark黑暗的 bright明亮的 far远的 round圆的 discover发现 dream梦想',
 'f:far远的 f:fly飞 v:visit参观 v:very非常','读 far、fly，上牙碰下唇送气，喉咙不抖；读 visit、very，嘴型一样，但喉咙要抖起来。',
 '查一个航天知识，用 How far、Who 或 When 写成一问一答，再讲给同桌听。',
 ['How far is the moon from the earth?','月球离地球有多远？','It is about 380,000 kilometres away.','大约三十八万千米。','How far 问距离，回答常用 about 加数字。'],
 ['Who was the first Chinese astronaut in space?','第一位进入太空的中国宇航员是谁？','Yang Liwei was. He flew in 2003.','是杨利伟，他在二〇〇三年飞上太空。','序数词 first 前面要加 the；was、flew 都是过去式。'],
 ['Have you ever seen the stars through a telescope?','你用望远镜看过星星吗？','Yes, I have. They looked so bright.','看过，它们看起来特别亮。','Have you ever …? 问有没有做过，回答 Yes, I have.'],
 ['What will people do on the moon?','人们会在月球上做什么？','They will build a small base there.','他们会在那里建一个小基地。','will 加动词原形，表示将来要做的事。'],
 'The rocket landed safely last night.'],

 ['节能小屋','Energy, nature and us','能源自然和我们',
 'energy能源 electricity电 power电力 water水 wind风 solar太阳能的 waste浪费 save节约 reuse再利用 recycle回收 rubbish垃圾 plastic塑料 nature大自然 protect保护 pollute污染 turn_off关掉 bag袋子 future未来',
 'l:light灯 l:lamp台灯 r:rubbish垃圾 r:recycle回收','读 light、lamp，舌尖顶住上牙床再放开；读 rubbish、recycle，舌头卷起来，哪里都不碰。',
 '在家里找三样能省电或能回收的东西，用 We can … 各说一句。',
 ['Why should we turn off the lights?','我们为什么要关灯？','Because we must save energy.','因为我们必须节约能源。','Why 问原因，Because 回答；must 表示必须。'],
 ['Where does this electricity come from?','这些电是从哪里来的？','Some of it comes from the wind.','有一部分来自风。','come from 表示来自；主语是单数时动词加 s。'],
 ['What can we do with old bottles?','旧瓶子我们能做什么？','We can recycle them into new things.','我们可以回收它们做成新东西。','recycle … into … 表示回收后做成别的东西。'],
 ['How much rubbish do you throw away a day?','你一天扔多少垃圾？','Less than before. We use cloth bags now.','比以前少，我们现在用布袋。','How much 问不可数名词的量；less than 表示比……少。'],
 'Solar power is clean and free.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['比一比谁更高','两样东西比较，形容词后面加 er 再加 than：higher than、deeper than。','三样以上比较用最高级，前面加 the：the highest、the longest。','用三座山或三条河做一张卡片，写出 higher than 和 the highest 两句话。'],
 ['邀请和回应','邀请用 Would you like to …? 答应说 Yes, I\u2019d love to. 婉拒说 Sorry, I can\u2019t.','已经做完的事用 have 加过去分词：I have sent the card.','全班做一次邀请接力：每人邀请下一位，并用完整的句子回应。'],
 ['好习惯清单','问频率用 How often，回答用 once / twice / three times a week。','too much 接不可数名词，too many 接可数名词复数。','记录自己一周的睡觉时间和运动次数，用英语说出两条要改的习惯。'],
 ['零花钱账本','问价钱：单数用 How much is …? 复数用 How much are …?','便宜用 cheap，更便宜是 cheaper；贵是 expensive。','做一张一周零花钱账本，分成“需要”和“想要”两栏，再算出能存下多少。'],
 ['太空小问答','How far 问距离，How high 问高度，回答常用 about 加数字。','将来的事用 will 加动词原形；问经历用 Have you ever …?','查一位宇航员的资料，用四句英文做一张小名片。'],
 ['省下一点点','Why 问原因，Because 回答；must 和 should 都接动词原形。','不可数名词用 How much 提问，比较少用 less than。','连续三天记录家里关灯的次数，用 We saved … 写一句话。']
]

;[
 [
 ['听线索做判断','This lake is 50 metres deep. That one is 90 metres deep.',['那个湖更深','这个湖更深','两个一样深'],'九十米比五十米深。'],
 ['比较两个湖','This lake is ___ than that one.','deeper','deep','deepest','两者比较用比较级加 than。'],
 ['说世界最高的山','Mount Qomolangma is ___ highest mountain.','the','a','more','最高级前面要加 the。'],
 ['问长城有多长','How ___ is the Great Wall?','long','many','far','问长度用 How long。'],
 ['找出 a 读字母名的词','词尾的 e 不发音','cave','map','canyon','cave 里的 a 读字母 A 的音。']
 ],[
 ['听线索选回应','Would you like to come to my birthday party?',['Yes, I\u2019d love to.','It is ten yuan.','No, there isn\u2019t.'],'别人邀请你，要答应或婉拒。'],
 ['客气地邀请','___ you like to join us?','Would','Do','Are','客气的邀请用 Would you like to …?'],
 ['说已经寄了贺卡','I have ___ him a card.','sent','send','sending','have 后面用过去分词 sent。'],
 ['问客人的人数','How many ___ are coming?','guests','guest','guest\u2019s','How many 后面接复数名词。'],
 ['找出 s 读 /z/ 的词','摸着喉咙会抖','nose','sing','smile','nose 里的 s 读 /z/。']
 ],[
 ['听线索找原因','I went to bed at twelve and got up at six.',['他睡得太少了','他睡得很充足','他起得太晚了'],'十二点睡六点起，睡眠太少。'],
 ['问锻炼的频率','How ___ do you exercise?','often','long','much','问频率用 How often。'],
 ['回答一周三次','I run three ___ a week.','times','time','timing','次数用复数 times。'],
 ['糖不能吃太多','Too ___ sugar is bad for us.','much','many','more','sugar 不可数，用 too much。'],
 ['找出 e 读长音的词','拉长，像字母 E','tea','bed','rest','tea 里的 e 读长音。']
 ],[
 ['听线索做判断','I have ten yuan, and the book costs fifteen yuan.',['钱不够买这本书','钱正好够','还能剩五元'],'十元买十五元的书，钱不够。'],
 ['问明信片的价钱','How ___ is this postcard?','much','many','old','问价钱用 How much。'],
 ['说小的更便宜','The small one is ___.','cheaper','cheap than','more cheap','cheap 的比较级是 cheaper。'],
 ['说每周存十元','I ___ ten yuan every week.','save','saves to','saving','主语是 I，动词用原形。'],
 ['找出 y 在词头发 /j/ 的词','像“呀”一下','yes','money','buy','yes 开头的 y 读 /j/。']
 ],[
 ['听线索猜东西','It takes astronauts into space and comes back to the earth.',['a spaceship','a bike','a lamp'],'能把宇航员送上太空的是飞船。'],
 ['问月球有多远','How ___ is the moon from the earth?','far','long','old','问距离用 How far。'],
 ['问有没有见过火箭','Have you ___ seen a rocket?','ever','never been','already to','问经历用 Have you ever …?'],
 ['说将来会建基地','People ___ build a base on the moon.','will','will to','are will','will 后面接动词原形。'],
 ['找出 v 开头喉咙会抖的词','上牙碰下唇','very','far','fly','very 开头的 v 喉咙要振动。']
 ],[
 ['听线索做判断','We turn off the lights and use cloth bags every day.',['我们在节约和减少垃圾','我们在浪费电','我们每天买塑料袋'],'关灯又用布袋，说的是节约。'],
 ['说明原因','We save energy ___ it is important.','because','so that not','why','说原因用 because。'],
 ['说电来自风','Some electricity ___ from the wind.','comes','come','coming','主语是单数，动词加 s。'],
 ['问垃圾的量','How ___ rubbish do you throw away?','much','many','old','rubbish 不可数，用 How much。'],
 ['找出 r 要卷舌的词','舌头卷起来不碰牙','recycle','lamp','light','recycle 开头的 r 要卷舌。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'autumn',
 title:'英语橡树小镇', grade:'六年级上册', icon:'🌳', key:'english-pep6a-1',
 blurb:'奇妙的地方、热闹的相聚、健康、零花钱和太空。六站橡树小镇，用英语讲大一点的话题。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-e47b586914399b6d.webp',
 titles:['奇景热气球','派对翻翻乐','健康果树园','零花钱邮差','太空飞行队','自然翻翻乐'],
 rooms:[1,3,0,2,3,1,0],
 modes:['floaters','memory','pictures','post','flight','memory','storm']
}
// 从乡村小镇这张图的八格里挑了六格，热点都是画面里真实画着的东西。
const landmarks=[
[1216,57,[1448,100,'balloon','气球','The balloon flies higher than the tower.','气球飞得比塔还高。'],[1388,233,'fox','狐狸','A fox lives in the biggest forest here.','一只狐狸住在这里最大的森林里。'],[1498,237,'bear','熊','Have you seen a bear near the lake?','你在湖边见过熊吗？'],[1440,316,'basket','篮子','This basket is wider than mine.','这个篮子比我的宽。']],
[790,422,[1014,584,'cake','蛋糕','We cut the cake when all the guests arrived.','客人都到齐后我们切了蛋糕。'],[1006,461,'candle','蜡烛','Have you lit the candles yet?','蜡烛点上了吗？'],[908,686,'gift','礼物','My cousin brought a gift for me.','我的表姐给我带了礼物。'],[1099,541,'strawberry','草莓','Let\u2019s share the strawberries after dinner.','晚饭后我们一起吃草莓吧。']],
[405,420,[646,460,'apple','苹果','I eat an apple twice a day.','我一天吃两次苹果。'],[655,642,'ladder','梯子','Climbing the ladder is good exercise.','爬梯子是很好的锻炼。'],[486,657,'mushroom','蘑菇','Mushrooms are healthy, but wash them first.','蘑菇很健康，不过要先洗干净。'],[760,668,'hedgehog','刺猬','The hedgehog sleeps early every night.','刺猬每天晚上都睡得很早。']],
[414,96,[616,154,'postcard','明信片','How much is this postcard?','这张明信片多少钱？'],[748,301,'postbox','邮筒','Sending a letter costs one yuan here.','在这里寄一封信要一元。'],[624,310,'penguin','企鹅','The penguin toy is too expensive for me.','这个企鹅玩具对我来说太贵了。'],[490,226,'lamp','灯','I saved my pocket money and bought this lamp.','我存下零花钱买了这盏灯。']],
[1204,403,[1440,437,'star','星星','The stars look brighter far from the city.','离城市远的地方星星更亮。'],[1451,538,'music','音乐','Astronauts listen to music in the spaceship.','宇航员在飞船里听音乐。'],[1388,637,'piano','钢琴','We played the piano and sang a song about the stars.','我们弹着钢琴唱了一首关于星星的歌。'],[1511,604,'deer','鹿','A deer looked up at the dark sky.','一只鹿抬头望着漆黑的天空。']],
[0,455,[176,684,'duck','鸭子','Ducks need clean water in the pond.','鸭子需要池塘里干净的水。'],[302,700,'baby','宝宝','We protect nature for every baby born today.','我们保护自然，是为今天出生的每个宝宝。'],[239,544,'house','房子','Solar power keeps this house warm.','太阳能让这座房子保持温暖。'],[80,577,'window','窗户','Open the window instead of using the fan.','开窗户，不要用电扇。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
