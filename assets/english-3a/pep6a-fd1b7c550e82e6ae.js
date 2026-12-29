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
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@always":"assets/english-3a/voice/2e7dee6cc292457e.mp3","@amazing":"assets/english-3a/voice/8141582b4e2b5df1.mp3","@astronaut":"assets/english-3a/voice/e322344734d25049.mp3","@bag":"assets/english-3a/voice/93d0d0572cc1d595.mp3","@birthday":"assets/english-3a/voice/5d0327844379f374.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","@bright":"assets/english-3a/voice/1ece209c9c5629b5.mp3","@buy":"assets/english-3a/voice/1243277d6338b4f5.mp3","@candle":"assets/english-3a/voice/c381f59a7b75cae0.mp3","@canyon":"assets/english-3a/voice/040035cae055ce1a.mp3","@card":"assets/english-3a/voice/fdb9c716b4ad7547.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@celebrate":"assets/english-3a/voice/47cf2444710f8cef.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@cheap":"assets/english-3a/voice/2350eab17eb322d7.mp3","@coin":"assets/english-3a/voice/06cd16bbed96485b.mp3","@cost":"assets/english-3a/voice/d44e076b72db52d6.mp3","@dark":"assets/english-3a/voice/f65d2500c0c81ff5.mp3","@deep":"assets/english-3a/voice/3da72911c018bdfb.mp3","@desert":"assets/english-3a/voice/a6000d2c9b466733.mp3","@dinner":"assets/english-3a/voice/104c5877a085cd7c.mp3","@discover":"assets/english-3a/voice/b107db9db7fc02b1.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@dream":"assets/english-3a/voice/0de35eeb0af5127a.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@earth":"assets/english-3a/voice/5f769abf9e76fa46.mp3","@electricity":"assets/english-3a/voice/b561ad3b4522c004.mp3","@energy":"assets/english-3a/voice/2c86ebf5ae7c70f7.mp3","@exercise":"assets/english-3a/voice/2ffeb243e46c49f2.mp3","@expensive":"assets/english-3a/voice/ce06a9685aa38578.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","@famous":"assets/english-3a/voice/cf6e80e9ed46c009.mp3","@far":"assets/english-3a/voice/cf74109f7ad006b5.mp3","@festival":"assets/english-3a/voice/17d12d4b251a2b94.mp3","@fly":"assets/english-3a/voice/24223e0edd604df0.mp3","@forest":"assets/english-3a/voice/0d42b38812184586.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","@future":"assets/english-3a/voice/4b78ba19d011f414.mp3","@gift":"assets/english-3a/voice/31ac5f9d71f0f92b.mp3","@guest":"assets/english-3a/voice/89fd689c164be95f.mp3","@habit":"assets/english-3a/voice/cabd1513065f5c32.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","@healthy":"assets/english-3a/voice/2e14f4c35e66f780.mp3","@high":"assets/english-3a/voice/558af68aa79e6e91.mp3","@higher":"assets/english-3a/voice/6d05ceb0ef34f39e.mp3","@highest":"assets/english-3a/voice/69cb0af198dc2c2f.mp3","@ill":"assets/english-3a/voice/a9e25cb73f6e8ff8.mp3","@invite":"assets/english-3a/voice/d7c12b5df773ffe2.mp3","@island":"assets/english-3a/voice/545b0660b88a8934.mp3","@join":"assets/english-3a/voice/b19b435e7b744e3f.mp3","@lake":"assets/english-3a/voice/5a20f969f346673a.mp3","@land":"assets/english-3a/voice/307ffe7c1b8f5e1a.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@laugh":"assets/english-3a/voice/9c6457b1ce6652a2.mp3","@light":"assets/english-3a/voice/ec6b6f83af70d904.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@list":"assets/english-3a/voice/b1da876552da0cef.mp3","@long":"assets/english-3a/voice/d651cede3fcc06ce.mp3","@million":"assets/english-3a/voice/36dc7b41601c8175.mp3","@money":"assets/english-3a/voice/3758041bcfe442e3.mp3","@moon":"assets/english-3a/voice/9bd0e1ad161600d7.mp3","@nature":"assets/english-3a/voice/9dfaa61c11233815.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","@note":"assets/english-3a/voice/0350976bae6e6791.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@party":"assets/english-3a/voice/14c07ff47bffc6fc.mp3","@pay":"assets/english-3a/voice/a29a3f7069de4e60.mp3","@photo":"assets/english-3a/voice/b6c072573fdefc2c.mp3","@place":"assets/english-3a/voice/3a691e23655750a8.mp3","@planet":"assets/english-3a/voice/0270f7667fb08de1.mp3","@plastic":"assets/english-3a/voice/cca2b5e7d6edcb84.mp3","@pocket money":"assets/english-3a/voice/d1684efe09edbc2d.mp3","@pollute":"assets/english-3a/voice/4bca1e254a14821f.mp3","@power":"assets/english-3a/voice/7614ceb08b7ad52a.mp3","@price":"assets/english-3a/voice/07f5255626068b85.mp3","@protect":"assets/english-3a/voice/e8f25bf79d4f7107.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@recycle":"assets/english-3a/voice/ee180d3d868f8242.mp3","@relative":"assets/english-3a/voice/4962a8581d9acc03.mp3","@rest":"assets/english-3a/voice/c7be94370474975b.mp3","@reuse":"assets/english-3a/voice/ade4d71cceebd6f8.mp3","@rocket":"assets/english-3a/voice/68d80088d66a424c.mp3","@round":"assets/english-3a/voice/d7b680f4c2eb9fa6.mp3","@rubbish":"assets/english-3a/voice/14e2fc307dccc5f7.mp3","@save":"assets/english-3a/voice/aaa4a728ee2c5274.mp3","@seldom":"assets/english-3a/voice/0332b58e9b3b528f.mp3","@sell":"assets/english-3a/voice/0135e4c8fa53b08a.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@sleep":"assets/english-3a/voice/1de73b40a143785b.mp3","@solar":"assets/english-3a/voice/0e1327378d9e7a71.mp3","@space":"assets/english-3a/voice/7dcf0b3fe26f9e1f.mp3","@spaceship":"assets/english-3a/voice/d17e13a120c997e4.mp3","@spend":"assets/english-3a/voice/6cccabdcc9de1d63.mp3","@star":"assets/english-3a/voice/ccf5f576428b1f1c.mp3","@strong":"assets/english-3a/voice/afe4b2e4169269f7.mp3","@sugar":"assets/english-3a/voice/7ca64d33931f2d7b.mp3","@sun":"assets/english-3a/voice/c78d29e6c6a1bec4.mp3","@tired":"assets/english-3a/voice/7b686ec48bdf965f.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@tower":"assets/english-3a/voice/d3a037fef0583b33.mp3","@turn off":"assets/english-3a/voice/c9a6a7dc5b48a4f3.mp3","@twice":"assets/english-3a/voice/3aefe4dfa94f6c47.mp3","@vegetable":"assets/english-3a/voice/bb65cc5bd1682168.mp3","@visit":"assets/english-3a/voice/9aa0efa44a3daed6.mp3","@wall":"assets/english-3a/voice/ac6b1e4d7281405c.mp3","@want":"assets/english-3a/voice/96713ee29f26a0a5.mp3","@waste":"assets/english-3a/voice/51b4cb3442666533.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@wide":"assets/english-3a/voice/9ac02a266ad07ba5.mp3","@wind":"assets/english-3a/voice/dbafb37f8af34ca1.mp3","@yuan":"assets/english-3a/voice/234e42fb16a260de.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A deer looked up at the dark sky.":"assets/english-3a/voice/15bee5dd5d119c05.mp3","A fox lives in the biggest forest here.":"assets/english-3a/voice/be14e5be9a13977d.mp3","A little. The small one is cheaper.":"assets/english-3a/voice/5c5c9a0cde229520.mp3","About twelve, including my cousins.":"assets/english-3a/voice/20e1614534c26fc9.mp3","Amazing places":"assets/english-3a/voice/526b887a019f6a26.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Astronauts listen to music in the spaceship.":"assets/english-3a/voice/371857b9c6c2bde7.mp3","Because I went to bed too late.":"assets/english-3a/voice/ed45de1ae65880b6.mp3","Because we must save energy.":"assets/english-3a/voice/bbdf3d3863a10bec.mp3","Climbing the ladder is good exercise.":"assets/english-3a/voice/12202b70b97237da.mp3","Do you need it or just want it?":"assets/english-3a/voice/e7f4aeb2ec9d2140.mp3","Ducks need clean water in the pond.":"assets/english-3a/voice/07a0cb4f0d9576e3.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Energy, nature and us":"assets/english-3a/voice/c24c2d5cabfbd27d.mp3","Exploring space":"assets/english-3a/voice/48272c2b2cd185b5.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Getting together":"assets/english-3a/voice/10ba60066b8cdf40.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Have you ever seen the stars through a telescope?":"assets/english-3a/voice/047390adb8c1301c.mp3","Have you ever …? 问有没有做过，回答 Yes, I have.":"assets/english-3a/voice/13e243d166abe173.mp3","Have you had breakfast?":"assets/english-3a/voice/84b5a27b3bfccd5d.mp3","Have you invited Ben yet?":"assets/english-3a/voice/c316fa85fc53ce2a.mp3","Have you lit the candles yet?":"assets/english-3a/voice/9277aaa1afd1061f.mp3","Have you seen a bear near the lake?":"assets/english-3a/voice/ec2b95fa1283daaf.mp3","Have you visited the forest park?":"assets/english-3a/voice/bdb830598376441d.mp3","Have you …? 问做过没有，回答用 Yes, I have.":"assets/english-3a/voice/d0a7a04554cebe2b.mp3","Healthy life":"assets/english-3a/voice/badbb1932879e97a.mp3","How do you save your pocket money?":"assets/english-3a/voice/4cde0deb95f40f66.mp3","How far is the moon from the earth?":"assets/english-3a/voice/78c75f216a6c03d5.mp3","How far 问距离，回答常用 about 加数字。":"assets/english-3a/voice/c605609fa393d4a3.mp3","How long is the Great Wall?":"assets/english-3a/voice/a6d0c8ca15392c87.mp3","How long 问长度，回答用数字加 long。":"assets/english-3a/voice/9c011d1f48bc3c34.mp3","How many guests are coming?":"assets/english-3a/voice/1f3d0c2077463cdf.mp3","How many 后面接复数名词，回答可以用 about 加数字。":"assets/english-3a/voice/8e129ac36543d3ca.mp3","How much is this postcard?":"assets/english-3a/voice/1c39bb5ff33ea87f.mp3","How much rubbish do you throw away a day?":"assets/english-3a/voice/213946fe45c5e90b.mp3","How much 问不可数名词的量；less than 表示比……少。":"assets/english-3a/voice/fc7b09a0c6e3f0ee.mp3","How much 问价钱，回答直接说数目加钱的单位。":"assets/english-3a/voice/6c855f7d7a94d0c0.mp3","How often do you exercise?":"assets/english-3a/voice/b2809e69b2ad2854.mp3","How often 问频率，回答用 … times a week.":"assets/english-3a/voice/12b6fc13a472b8ab.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I eat an apple twice a day.":"assets/english-3a/voice/7f7b888d80df41c9.mp3","I just want it, so I won’t buy it today.":"assets/english-3a/voice/21e02170c6c9ad54.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I put ten yuan into a box every week.":"assets/english-3a/voice/d5e79f969f18502c.mp3","I run three times a week.":"assets/english-3a/voice/2f9309a0a4b37c24.mp3","I saved my pocket money and bought this lamp.":"assets/english-3a/voice/bcc95929bf1a8843.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is the lamp expensive?":"assets/english-3a/voice/922762d428c345bd.mp3","Is too much sugar bad for us?":"assets/english-3a/voice/b84c560e0f2a940f.mp3","It is about 380,000 kilometres away.":"assets/english-3a/voice/6d489d2b1416130a.mp3","It is more than twenty thousand kilometres long.":"assets/english-3a/voice/54e410c088290174.mp3","It is three yuan.":"assets/english-3a/voice/ea6f69cd3cecdfa7.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","Less than before. We use cloth bags now.":"assets/english-3a/voice/64e2e44c86bfcb7b.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Let’s share the photos we took.":"assets/english-3a/voice/6f49c4e2b3f8ec13.mp3","Let’s share the strawberries after dinner.":"assets/english-3a/voice/f3c2b3c9a567578c.mp3","Managing money well":"assets/english-3a/voice/8e9aabb0f1087a3c.mp3","Mount Qomolangma is the highest.":"assets/english-3a/voice/f9df7ee3bbe638ee.mp3","Mushrooms are healthy, but wash them first.":"assets/english-3a/voice/20cb317d8ced4af6.mp3","My brother seldom eats vegetables.":"assets/english-3a/voice/110e650d47a6f28e.mp3","My cousin brought a gift for me.":"assets/english-3a/voice/92b65bff919ab5f2.mp3","My uncle brought a big gift yesterday.":"assets/english-3a/voice/bb1054652f23a3dd.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","Open the window instead of using the fan.":"assets/english-3a/voice/40b3166cd0041635.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","Sending a letter costs one yuan here.":"assets/english-3a/voice/b1330663a6cb6719.mp3","She paid for the stamps with a coin.":"assets/english-3a/voice/b45621837d6b1cb2.mp3","Solar power is clean and free.":"assets/english-3a/voice/1893df102e75c401.mp3","Solar power keeps this house warm.":"assets/english-3a/voice/30e30aa67b76ebf7.mp3","Some of it comes from the wind.":"assets/english-3a/voice/3614e2c1cd195e35.mp3","The balloon flies higher than the tower.":"assets/english-3a/voice/c23d5d89e0321a6b.mp3","The desert is very dry in summer.":"assets/english-3a/voice/98449508f2d06b8e.mp3","The hedgehog sleeps early every night.":"assets/english-3a/voice/e3708ab2e554d1e3.mp3","The penguin toy is too expensive for me.":"assets/english-3a/voice/f3ba4c03c5a54534.mp3","The rocket landed safely last night.":"assets/english-3a/voice/c7ea701a1cf1d7d0.mp3","The stars look brighter far from the city.":"assets/english-3a/voice/057a7a550b1654d0.mp3","They will build a small base there.":"assets/english-3a/voice/f1303f4f53bccae2.mp3","This basket is wider than mine.":"assets/english-3a/voice/60fc632d763c52fa.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This one is deeper than that one.":"assets/english-3a/voice/5169dbd46be6b54b.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","We can recycle them into new things.":"assets/english-3a/voice/5839e1e06fe7e515.mp3","We cut the cake when all the guests arrived.":"assets/english-3a/voice/dd08b92072067f71.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We played the piano and sang a song about the stars.":"assets/english-3a/voice/2d413200063e51ae.mp3","We protect nature for every baby born today.":"assets/english-3a/voice/eb56670aff6d1d97.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What can we do with old bottles?":"assets/english-3a/voice/22ca89876c8f99eb.mp3","What is the highest mountain in the world?":"assets/english-3a/voice/06a71bda15bb136d.mp3","What shall we do after dinner?":"assets/english-3a/voice/c090d35301b96c8f.mp3","What will people do on the moon?":"assets/english-3a/voice/c9daab0fdf3bf645.mp3","Where does this electricity come from?":"assets/english-3a/voice/dee99247dd71ed80.mp3","Which lake is deeper?":"assets/english-3a/voice/f1ec0024c771fe04.mp3","Who was the first Chinese astronaut in space?":"assets/english-3a/voice/f5c77c9923bb49e6.mp3","Why do you look tired?":"assets/english-3a/voice/2885d5ed9b2bb433.mp3","Why should we turn off the lights?":"assets/english-3a/voice/662cc75b9b4a2434.mp3","Why 问原因，Because 回答；must 表示必须。":"assets/english-3a/voice/3bb869dd73bdd1bf.mp3","Why 问原因，回答用 Because 开头。":"assets/english-3a/voice/0ffd161b281f8d31.mp3","Would you like to come to my party?":"assets/english-3a/voice/77ffdfd27bf32259.mp3","Would you like to …? 是客气的邀请，答应说 I’d love to.":"assets/english-3a/voice/5285930974521bfa.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Y":"assets/english-3a/voice/c923b74d28cf0c4d.mp3","Yang Liwei was. He flew in 2003.":"assets/english-3a/voice/eb18664cad1efe77.mp3","Yes, I have already sent him a card.":"assets/english-3a/voice/dc72c4d77a4b7260.mp3","Yes, I have. I had an egg and some milk.":"assets/english-3a/voice/d8ad9e53c116c861.mp3","Yes, I have. It is amazing.":"assets/english-3a/voice/f787ebd071d887d6.mp3","Yes, I have. They looked so bright.":"assets/english-3a/voice/035d5238431c94f8.mp3","Yes, I’d love to. Thank you!":"assets/english-3a/voice/2b3db701371c7f2b.mp3","Yes. We should drink water instead.":"assets/english-3a/voice/cd3a80a716cdc1c1.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","always":"assets/english-3a/voice/d4f85dfd7e23b765.mp3","amazing":"assets/english-3a/voice/e769d4024c23610a.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","astronaut":"assets/english-3a/voice/3b904ec8805c9803.mp3","baby":"assets/english-3a/voice/3a35dff63cbe8228.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","basket":"assets/english-3a/voice/51877b141e5e4ba1.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","birthday":"assets/english-3a/voice/ab25016681931d71.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","bright":"assets/english-3a/voice/ac4dd9f4a0b5714a.mp3","buy":"assets/english-3a/voice/df12f3d4ccc3c72d.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","candle":"assets/english-3a/voice/19eeb38c6eaf0447.mp3","canyon":"assets/english-3a/voice/37d9efb1e373990c.mp3","card":"assets/english-3a/voice/5296c1b9e9e7b4aa.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","cave":"assets/english-3a/voice/a0ecbe4793accf7a.mp3","celebrate":"assets/english-3a/voice/2046261369494199.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","cheap":"assets/english-3a/voice/2a5ca1f1094392d2.mp3","cheaper 是 cheap 的比较级，表示“更便宜”。":"assets/english-3a/voice/6aed510625c99424.mp3","coin":"assets/english-3a/voice/ea8a390e1d827d0c.mp3","come from 表示来自；主语是单数时动词加 s。":"assets/english-3a/voice/16c4de7387ca7f96.mp3","cost":"assets/english-3a/voice/a4eb9620990deebe.mp3","dark":"assets/english-3a/voice/18bbbac25166b271.mp3","deep":"assets/english-3a/voice/92134313eb086c67.mp3","deer":"assets/english-3a/voice/bec7b27ac621ed37.mp3","desert":"assets/english-3a/voice/353b9e445d12cc0e.mp3","dinner":"assets/english-3a/voice/006552b6821206a7.mp3","discover":"assets/english-3a/voice/e54d574101c96457.mp3","dream":"assets/english-3a/voice/19570baad15ae6b6.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","earth":"assets/english-3a/voice/01567350598bd52d.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","electricity":"assets/english-3a/voice/01ac5884039a1b60.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","energy":"assets/english-3a/voice/47ec1b658354179e.mp3","exercise":"assets/english-3a/voice/8303ca3fbffc4fe3.mp3","expensive":"assets/english-3a/voice/2568e885b06ae5c8.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","famous":"assets/english-3a/voice/a06db7b1285c57ac.mp3","far":"assets/english-3a/voice/0f24474abee7a4c3.mp3","festival":"assets/english-3a/voice/d72c936a722b9b08.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","fly":"assets/english-3a/voice/e5079528bdff0a68.mp3","forest":"assets/english-3a/voice/9a913b8ab84c35f4.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","future":"assets/english-3a/voice/c03f635cf80fb76b.mp3","gift":"assets/english-3a/voice/bce4be9437abcdc6.mp3","guest":"assets/english-3a/voice/2e4c3bad83299423.mp3","habit":"assets/english-3a/voice/6095a915504b2e78.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","have had 表示已经吃过；had 是 have 的过去式。":"assets/english-3a/voice/dedef3426a9160ce.mp3","have 加过去分词，表示事情已经做完。":"assets/english-3a/voice/dad98cb80a5ce7f9.mp3","healthy":"assets/english-3a/voice/ebfc59326d5586a3.mp3","hedgehog":"assets/english-3a/voice/a41ae10756a465ed.mp3","high":"assets/english-3a/voice/ead83c6fc29d4517.mp3","higher":"assets/english-3a/voice/4304ce802c2617f4.mp3","highest":"assets/english-3a/voice/9cfa4b5e1dfd1c72.mp3","house":"assets/english-3a/voice/b5ce913a08495d2b.mp3","ill":"assets/english-3a/voice/a48672b3d0cd3270.mp3","invite":"assets/english-3a/voice/3707438c5e924833.mp3","island":"assets/english-3a/voice/4a740d1cea6b82a7.mp3","join":"assets/english-3a/voice/5ebca46044424c57.mp3","ladder":"assets/english-3a/voice/9218a66290929481.mp3","lake":"assets/english-3a/voice/62c4f82391ffcb5f.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","land":"assets/english-3a/voice/26b9a977d61ff3e3.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","laugh":"assets/english-3a/voice/a40a8476fe9eb57f.mp3","light":"assets/english-3a/voice/671474052b515b0b.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","list":"assets/english-3a/voice/49f92d9ed21c59c6.mp3","long":"assets/english-3a/voice/3e0e94de6de36173.mp3","map":"assets/english-3a/voice/272e3378aa7277ce.mp3","million":"assets/english-3a/voice/37806194908fc749.mp3","money":"assets/english-3a/voice/c8284910f9a4678c.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","moon":"assets/english-3a/voice/c8aad6eed075fac9.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","nature":"assets/english-3a/voice/2f84e4ea5b5f74e1.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","need 是真的需要，want 是想要；won’t 是 will not 的缩写。":"assets/english-3a/voice/836d09f498ea5d30.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","note":"assets/english-3a/voice/0849747062f642db.mp3","party":"assets/english-3a/voice/d3daf3f9ddab933b.mp3","pay":"assets/english-3a/voice/8d06abcbc6231392.mp3","penguin":"assets/english-3a/voice/9a4d4d3450087acb.mp3","photo":"assets/english-3a/voice/3bc07adef3bc3cdc.mp3","piano":"assets/english-3a/voice/c0e6a456a8e3f75f.mp3","place":"assets/english-3a/voice/18866f70970cd06c.mp3","planet":"assets/english-3a/voice/fac72ba8b6b76dab.mp3","plastic":"assets/english-3a/voice/63ebff7ee9959bd8.mp3","pocket money":"assets/english-3a/voice/f52c819ed7aabe25.mp3","pollute":"assets/english-3a/voice/bc2501f6160119b7.mp3","postbox":"assets/english-3a/voice/6c9daac66e74f499.mp3","postcard":"assets/english-3a/voice/21904b7c002bfa39.mp3","power":"assets/english-3a/voice/8093d801c2f710ae.mp3","price":"assets/english-3a/voice/bd2dda1d11a7a4f1.mp3","protect":"assets/english-3a/voice/3e54a445d9369bae.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","recycle":"assets/english-3a/voice/ca3fc173df869e04.mp3","recycle … into … 表示回收后做成别的东西。":"assets/english-3a/voice/b211e1344a8b0455.mp3","relative":"assets/english-3a/voice/385e87c575b2d6ec.mp3","rest":"assets/english-3a/voice/6f7c905f0c1c3a5a.mp3","reuse":"assets/english-3a/voice/520bf6de92cb6e65.mp3","rocket":"assets/english-3a/voice/04c7fe01605f800c.mp3","rose":"assets/english-3a/voice/e4df2a71778b344b.mp3","round":"assets/english-3a/voice/8fb1dd597660da55.mp3","rubbish":"assets/english-3a/voice/ddb7778994225a67.mp3","save":"assets/english-3a/voice/d6e377d6b2ae8add.mp3","save 是存起来；every week 表示每周一次。":"assets/english-3a/voice/6249dd9a3445bf0d.mp3","seldom":"assets/english-3a/voice/ec5d2d5eb7b6c9cf.mp3","sell":"assets/english-3a/voice/6a9a368603887435.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","shall we 用来商量，Let’s 用来提建议。":"assets/english-3a/voice/ee1d592303be6e84.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","sing":"assets/english-3a/voice/c6158362540b608e.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","sleep":"assets/english-3a/voice/1c72c549d0a02aeb.mp3","smile":"assets/english-3a/voice/d66e7b1e0aa0ae78.mp3","solar":"assets/english-3a/voice/1a42f67b3a1d181c.mp3","space":"assets/english-3a/voice/4984e3d9678d87ae.mp3","spaceship":"assets/english-3a/voice/9542ef72b21e520a.mp3","spend":"assets/english-3a/voice/892cd8de8dfb9713.mp3","star":"assets/english-3a/voice/b12d89eaebdb5e80.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","strong":"assets/english-3a/voice/51a8f82ee77e707d.mp3","sugar":"assets/english-3a/voice/9a0a9e0dadf414d6.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","tea":"assets/english-3a/voice/a3696e083cf9dfbd.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tired":"assets/english-3a/voice/a0f4eeca28c69158.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","too much 后面接不可数名词；instead 表示“换成、代替”。":"assets/english-3a/voice/e82c3118b6aa1e25.mp3","tower":"assets/english-3a/voice/e1da5f84f326bcee.mp3","turn off":"assets/english-3a/voice/fc236358ba739f86.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","twice":"assets/english-3a/voice/2ac4877f83c81345.mp3","vegetable":"assets/english-3a/voice/04f4feabb59540c2.mp3","very":"assets/english-3a/voice/fe6b9edf2f86794c.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","wall":"assets/english-3a/voice/c79c9a260b27a6e4.mp3","want":"assets/english-3a/voice/4ae0d7bf3f4a9de0.mp3","waste":"assets/english-3a/voice/a1844b02d1c7bd46.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","wide":"assets/english-3a/voice/ef8ed94a527aacbc.mp3","will 加动词原形，表示将来要做的事。":"assets/english-3a/voice/6b99f658e1abf37c.mp3","wind":"assets/english-3a/voice/f2bafa2970285e11.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","yes":"assets/english-3a/voice/52946c821677de2f.mp3","yuan":"assets/english-3a/voice/92bf9b2e0f804e16.mp3","三个以上比较用最高级，前面要加 the。":"assets/english-3a/voice/e0f4e0ea44184bce.mp3","列一张购物清单，在每样东西后面写价格，再算算一共多少钱，用 How much 互相问。":"assets/english-3a/voice/ee9828936b49df07.mp3","在家里找三样能省电或能回收的东西，用 We can … 各说一句。":"assets/english-3a/voice/84619798c9e83d97.mp3","序数词 first 前面要加 the；was、flew 都是过去式。":"assets/english-3a/voice/f9bc293ffbcdf2d4.mp3","挑两个你知道的地方，用 … is higher than … 和 … is the highest 各说一句。":"assets/english-3a/voice/0584ce9d9d1968e4.mp3","查一个航天知识，用 How far、Who 或 When 写成一问一答，再讲给同桌听。":"assets/english-3a/voice/359c025759c3c304.mp3","比较两样东西用比较级加 than。":"assets/english-3a/voice/fd127e1afddae6cd.mp3","给同学写一张英文邀请卡：时间、地点、做什么，开头用 Would you like to …?":"assets/english-3a/voice/8694c3235f71765d.mp3","记一周的习惯表：每天几点睡、锻炼几次，用 How often 互相提问。":"assets/english-3a/voice/eccf5ae843533a04.mp3","读 far、fly，上牙碰下唇送气，喉咙不抖；读 visit、very，嘴型一样，但喉咙要抖起来。":"assets/english-3a/voice/e8fe7de23676cfc9.mp3","读 lake、cave，a 像在说字母 A，词尾的 e 不发音；读 map、canyon，嘴巴张开，声音短促。":"assets/english-3a/voice/bd8ac3329ba3f6df.mp3","读 light、lamp，舌尖顶住上牙床再放开；读 rubbish、recycle，舌头卷起来，哪里都不碰。":"assets/english-3a/voice/289b76fab168e18a.mp3","读 sing、smile，s 像漏气，喉咙不抖；读 rose、nose，这里的 s 读成 /z/，摸喉咙会抖。":"assets/english-3a/voice/b7771e6df7404657.mp3","读 sleep、tea，e 拉得长，像在说字母 E；读 bed、rest，e 又短又平，嘴巴只开一点点。":"assets/english-3a/voice/efa91c4d042225ef.mp3","读 yuan、yes，y 在词头，发 /j/，像“呀”一下；读 money、buy，y 在词尾，发的是元音。":"assets/english-3a/voice/02febdd9fe697243.mp3"};
const packs=["assets/english-3a/listen-8db5ba2ff20cf011.json","assets/english-3a/listen-ad311a41a61ebf7f.json","assets/english-3a/listen-d2b8367795a1d4f4.json","assets/english-3a/listen-f77a2cfccd5eb30b.json","assets/english-3a/listen-cb2d5c21ab2e9ddc.json","assets/english-3a/listen-b499a43e53cb1542.json"];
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
const journeyModes=[floaters,memory,pictures,post,flight,memory,storm]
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
})({"map":"assets/english-3a/map-e47b586914399b6d-autumn.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})