// 人教版 PEP（三年级起点，2024 新版）五年级下册 · 英语远行群岛
// 单元名依据新版目录：Following the rules / Our community / Life in different seasons /
// My hometown / Travelling around / Making a travel plan
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['规则小岛','Following the rules','守规则才自在',
 'rule规则 follow遵守 must必须 must_not不可以 should应该 queue排队 litter垃圾 bin垃圾桶 quiet安静的 sign标志 safe安全的 cross穿过 wait等待 seat座位 noise噪音 keep保持 allow允许 polite有礼貌的',
 'i:sign标志 i:bike自行车 i:sit坐 i:litter垃圾','读 sign、bike，嘴巴滑一下，像在说字母 I；读 sit、litter，声音又短又紧，一下子收住。',
 '在教室门口找一个标志，用 We must … 或 We mustn\u2019t … 把它说成一句话。',
 ['What must we do here?','在这里我们必须做什么？','We must keep quiet.','我们必须保持安静。','must 表示必须，后面直接跟动词原形。'],
 ['Can I take photos?','我可以拍照吗？','No, you can\u2019t. Look at the sign.','不行，看看那个标志。','问许可用 Can I …?，不许可就回答 No, you can\u2019t.'],
 ['Should I wait in line?','我应该排队等吗？','Yes, you should. Everyone waits here.','是的，大家都在这里等。','should 表示“应该”，回答用 Yes, you should.'],
 ['Where can I put the litter?','垃圾可以扔在哪里？','Put it in the bin by the door.','扔到门边的垃圾桶里。','用动词开头的祈使句，直接告诉别人怎么做。'],
 'The bin is behind the gate.'],

 ['社区小岛','Our community','我们住的社区',
 'community社区 neighbour邻居 library图书馆 hospital医院 post_office邮局 shop商店 park公园 street街道 corner拐角 beside在旁边 between在中间 behind在后面 in_front_of在前面 near靠近 bank银行 market市场 help帮助 clean干净的',
 'g:gate大门 g:garden花园 g:giraffe长颈鹿 g:gym体育馆','读 gate、garden，g 在喉咙里“咯”地顿一下；读 giraffe、gym，g 轻轻一声“吉”，舌头往前。',
 '画一张自己社区的小地图，用 There is / There are 加方位词，说清三个地方在哪里。',
 ['Is there a library in your community?','你们社区有图书馆吗？','Yes, there is. It\u2019s near the park.','有的，就在公园附近。','There is 问有没有，肯定回答是 Yes, there is.'],
 ['Where is the post office?','邮局在哪里？','It\u2019s between the bank and the market.','在银行和市场中间。','between A and B 表示在两者中间。'],
 ['How many shops are there on this street?','这条街上有几家商店？','There are five shops.','有五家商店。','问数量用 How many，复数要用 There are.'],
 ['Who lives behind the gate?','谁住在大门后面？','My neighbour Mr Li lives there.','我的邻居李先生住那儿。','behind 表示在……的后面。'],
 'The tower is open on Sunday.'],

 ['四季小岛','Life in different seasons','四季里的日子',
 'season季节 spring春天 summer夏天 autumn秋天 winter冬天 weather天气 rainy下雨的 sunny晴朗的 snowy下雪的 windy有风的 warm温暖的 hot炎热的 cool凉爽的 cold寒冷的 kite风筝 swim游泳 snowman雪人 leaf树叶',
 'u:summer夏天 u:sun太阳 u:June六月 u:music音乐','读 summer、sun，u 又短又松，像一下子松口气；读 June、music，u 拉得长，像在说字母 U。',
 '写四张小纸条，每张一个季节，用 It was … 和 I … 各说一句去年这个季节的事。',
 ['Which season do you like best?','你最喜欢哪个季节？','I like autumn best. It\u2019s cool and dry.','我最喜欢秋天，凉爽又干燥。','like … best 表示最喜欢；回答后面补一句原因。'],
 ['What was the weather like last winter?','去年冬天天气怎么样？','It was snowy and very cold.','下雪，而且非常冷。','问过去的天气用 What was the weather like，was 是 is 的过去式。'],
 ['What did you do last summer?','去年夏天你做了什么？','I swam in the river every day.','我每天在河里游泳。','did 提问，回答要用动词的过去式 swam.'],
 ['Can we fly a kite in spring?','春天能放风筝吗？','Yes. There is a soft wind today.','能，今天有柔和的风。','can 表示能够；There is 说明有什么条件。'],
 'We made a big snowman last January.'],

 ['家乡小岛','My hometown','我的家乡模样',
 'hometown家乡 village村庄 town城镇 city城市 river河 bridge桥 hill小山 field田野 tree树 road路 factory工厂 school学校 beautiful美丽的 busy繁忙的 wide宽的 narrow窄的 change变化 live居住',
 'b:bridge桥 b:busy繁忙的 p:park公园 p:pine松树','读 bridge、busy，手摸着喉咙会感觉到抖；读 park、pine，喉咙不抖，只送出一股气。',
 '用三句话介绍家乡：有什么、在哪里、以前是什么样，第三句要用 There was / There wasn\u2019t.',
 ['What is your hometown like?','你的家乡是什么样的？','It\u2019s a small town beside a river.','是一座河边的小镇。','What is … like? 用来问事物是什么样子。'],
 ['Was there a bridge here before?','以前这里有桥吗？','No, there wasn\u2019t. There was only a boat.','没有，只有一条小船。','was / wasn\u2019t 是 there be 的过去式。'],
 ['Is the road wide now?','现在这条路宽吗？','Yes, it is. Two buses can pass easily.','宽，两辆公交车能轻松通过。','回答 Is …? 用 Yes, it is.，后面补一句具体情况。'],
 ['Do you like living in the village?','你喜欢住在村子里吗？','Yes. It\u2019s quiet and beautiful.','喜欢，又安静又美。','like 后面接动词加 ing，表示喜欢做某事。'],
 'There is a new factory near the hill.'],

 ['旅行小岛','Travelling around','到处去旅行',
 'travel旅行 trip旅程 train火车 plane飞机 ship轮船 bus公交车 subway地铁 ticket车票 map地图 suitcase行李箱 camera相机 visit参观 mountain山 beach海滩 waterfall瀑布 zoo动物园 photo照片 far远的',
 'o:photo照片 o:boat小船 o:shop商店 o:stop停','读 photo、boat，o 拉得长，像在说字母 O；读 shop、stop，嘴巴张成圆形，声音短促。',
 '说一次去过的旅行：怎么去的、看到了什么、拍了几张照，三句话都要用过去式。',
 ['How do you go to the zoo?','你怎么去动物园？','I go there by subway.','我坐地铁去。','by 后面接交通工具，表示乘某种车。'],
 ['Where did you travel last year?','去年你去哪里旅行了？','We travelled to a big waterfall.','我们去了一个大瀑布。','过去的事用过去式，travel 变成 travelled.'],
 ['Are you going to take a plane?','你们打算坐飞机吗？','No. We are going to take the train.','不，我们打算坐火车。','be going to 表示打算做某事，后面接动词原形。'],
 ['Did you see the giraffes there?','你在那里看到长颈鹿了吗？','Yes, I did. I took many photos.','看到了，我拍了很多照片。','Did you …? 用 Yes, I did. 回答，提问时动词回到原形。'],
 'The tickets are in my suitcase.'],

 ['计划小岛','Making a travel plan','做一份旅行计划',
 'plan计划 first首先 then然后 next接下来 finally最后 morning上午 afternoon下午 evening傍晚 pack收拾 bring带上 need需要 cost花费 together一起 pick采摘 farm农场 picnic野餐 ready准备好的 weekend周末',
 'c:car汽车 c:cake蛋糕 c:city城市 c:cinema电影院','读 car、cake，c 发 /k/，喉咙里顿一下；读 city、cinema，c 发 /s/，像小蛇轻轻吐气。',
 '给周末排一张计划表：几点出发、先做什么、最后做什么，每句都用 be going to.',
 ['What are you going to do this weekend?','这个周末你打算做什么？','I\u2019m going to visit a strawberry farm.','我打算去一个草莓农场。','be going to 后面接动词原形，说出打算。'],
 ['When are we going to start?','我们打算几点出发？','At eight in the morning.','早上八点。','问时间用 When，回答用 at 加钟点。'],
 ['What should we bring?','我们该带些什么？','We should bring water and a map.','我们该带水和一张地图。','should 表示建议；带东西用 bring.'],
 ['First we pick mushrooms. Then what?','我们先采蘑菇，然后呢？','Then we have a picnic under the tree.','然后在树下野餐。','first、then 把计划按先后顺序说清楚。'],
 'My sister is going to pack her bag tonight.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['规则三件套','must 表示必须，mustn\u2019t 表示不可以，后面都跟动词原形。','问许可用 Can I …? 给建议用 should；要求别人做事用动词开头的祈使句。','给教室定三条规则，一条用 must，一条用 mustn\u2019t，一条用 should，贴在门后。'],
 ['方位词小地图','in front of、behind、beside、between … and … 都用来说明位置。','有一样东西用 There is，有几样东西用 There are，问数量用 How many。','画一张社区地图，让同桌闭着眼听你描述，再指出图书馆在哪。'],
 ['过去的天气','问过去的天气用 What was the weather like? 回答用 It was …。','说过去做过的事，动词要变过去式：swim 变 swam，fly 变 flew。','做一张四季卡片，每季写一句 It was … 和一句 I …。'],
 ['家乡今昔','问样子用 What is … like? 回答用 It\u2019s 加形容词。','说过去有什么用 There was / There were，否定是 wasn\u2019t / weren\u2019t。','采访家里的长辈，问出家乡以前没有的三样东西，用 There wasn\u2019t 写下来。'],
 ['出行方式','by 加交通工具：by train、by plane、by subway，中间不加 the。','问过去用 Did you …? 回答 Yes, I did. / No, I didn\u2019t.','把一次旅行画成四格漫画，每格配一句过去式的英文。'],
 ['计划的顺序','be going to 表示打算，be 要跟主语配：I\u2019m going to、We are going to。','first、then、next、finally 把几件事按顺序串起来。','两人一组做一份周末计划，用四个顺序词说满四句，再交换修改。']
]

;[
 [
 ['听线索选回应','You are in the library and your friend is talking loudly.',['Please be quiet here.','Let\u2019s sing a song.','Open the window, please.'],'图书馆里要安静，先提醒同伴小声。'],
 ['说明必须做的事','We ___ keep the floor clean.','must','musts','musting','must 后面直接跟动词原形。'],
 ['礼貌地请求许可','___ I sit here?','Can','Do','Am','问许可用 Can I …?'],
 ['给出建议','You ___ wait in line.','should','shoulds','should to','should 后面接动词原形。'],
 ['找出 i 读字母名的词','嘴巴滑一下','bike','sit','litter','bike 里的 i 读字母 I 的音。']
 ],[
 ['听线索找地方','It is between the bank and the market.',['the post office','the hospital','the park'],'在银行和市场中间的那个就是邮局。'],
 ['说明有一家图书馆','There ___ a library near my home.','is','are','be','单数用 There is。'],
 ['在两者中间','The shop is ___ the bank and the park.','between','beside of','in front','between A and B 表示在中间。'],
 ['问商店的数量','___ many shops are there?','How','What','Where','问数量用 How many。'],
 ['找出 g 读 /g/ 的词','喉咙里顿一下','garden','giraffe','gym','garden 的 g 读 /g/。']
 ],[
 ['听线索猜季节','We made a snowman and our hands were cold.',['winter','summer','spring'],'堆雪人又手冷，说的是冬天。'],
 ['问过去的天气','What ___ the weather like yesterday?','was','is','were','问过去用 was。'],
 ['说去年夏天游泳','I ___ in the river last summer.','swam','swim','swimming','过去的事要用过去式 swam。'],
 ['说明最喜欢秋天','I like autumn ___.','best','better of','the most best','最喜欢用 like … best。'],
 ['找出 u 读长音的词','拉长，像字母 U','June','sun','summer','June 里的 u 读长音。']
 ],[
 ['听线索做判断','There was only a boat here, but now there is a bridge.',['家乡变化很大','家乡一直没变','以前就有桥'],'以前只有船，现在有桥，说明变化很大。'],
 ['问家乡是什么样','What is your hometown ___?','like','likes','liking','问样子用 What is … like?'],
 ['说以前没有桥','There ___ a bridge here before.','wasn\u2019t','isn\u2019t','weren\u2019t','单数的过去否定用 wasn\u2019t。'],
 ['说喜欢住在村里','I like ___ in the village.','living','live to','lived','like 后面用动词加 ing。'],
 ['找出 b 开头喉咙会抖的词','摸着喉咙读','busy','park','pine','busy 开头的 b 喉咙要振动。']
 ],[
 ['听线索选交通工具','It flies in the sky and it is the fastest.',['plane','ship','bus'],'在天上飞又最快的是飞机。'],
 ['说坐地铁去','I go to the zoo ___ subway.','by','on a','with the','乘交通工具用 by。'],
 ['说去年去了瀑布','We ___ to a big waterfall last year.','travelled','travel','travelling','去年的事用过去式。'],
 ['说打算坐火车','We are going ___ take the train.','to','for','at','be going to 后面接动词原形。'],
 ['找出 o 读长音的词','像在说字母 O','boat','shop','stop','boat 里的 o 读长音。']
 ],[
 ['听线索排顺序','First we pick mushrooms, then we have a picnic.',['先采蘑菇，再野餐','先野餐，再采蘑菇','只野餐不采蘑菇'],'first 在前，then 在后。'],
 ['说打算去农场','I\u2019m going to ___ a farm.','visit','visiting','visited','be going to 后面接动词原形。'],
 ['问出发时间','___ are we going to start?','When','How many','Which','问时间用 When。'],
 ['说最后一件事','___ we go home by bus.','Finally','Final','Finish','最后一件事用 Finally 开头。'],
 ['找出 c 读 /s/ 的词','像小蛇吐气','city','car','cake','city 的 c 读 /s/。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'twilight',
 title:'英语远行群岛', grade:'五年级下册', icon:'🧭', key:'english-pep5b-1',
 blurb:'守规则、逛社区、看四季、说家乡，再一起做一份旅行计划。六座小岛边走边说。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-c9a6276756a0def6.webp',
 titles:['规则找不同','社区小邮差','四季热气球','家乡翻翻乐','旅行飞行队','计划猜猜看'],
 rooms:[0,2,1,3,0,2,1],
 modes:['pictures','post','floaters','memory','flight','pictures','storm']
}
// 沿用奇遇岛那张图的六座小岛，热点都是画面里真实画着的东西。
const landmarks=[
[566,45,[808,265,'door','门','Please close the door quietly.','请轻轻把门关上。'],[698,218,'window','窗户','We mustn\u2019t throw litter out of the window.','我们不可以从窗户扔垃圾。'],[972,161,'apple','苹果','You should wash the apple first.','你应该先把苹果洗干净。'],[870,113,'roof','屋顶','Nobody can climb onto the roof.','谁都不可以爬到屋顶上。']],
[15,407,[300,530,'tower','塔','The old tower stands in the middle of our community.','那座旧塔立在社区中间。'],[336,453,'flag','旗子','A red flag is on top of the library.','图书馆顶上有一面红旗。'],[298,664,'gate','大门','The market is just behind the gate.','市场就在大门后面。'],[157,646,'pine tree','松树','Pine trees grow beside the street.','松树长在街边。']],
[518,421,[782,478,'rainbow','彩虹','A rainbow comes out after the summer rain.','夏雨过后出现了一道彩虹。'],[646,596,'cloud','云','Grey clouds mean a rainy day.','灰云意味着雨天。'],[786,623,'crystal','水晶','The ice looks like a crystal in winter.','冬天的冰像水晶一样。'],[726,685,'paint','颜料','Autumn paints the leaves yellow.','秋天把树叶染成了黄色。']],
[63,58,[396,135,'balloon','气球','Balloons fly over my hometown on National Day.','国庆节家乡上空飘着气球。'],[290,246,'rabbit','兔子','Rabbits live in the fields near the river.','兔子住在河边的田野里。'],[423,285,'fox','狐狸','A fox ran across the narrow road.','一只狐狸跑过那条窄路。'],[216,170,'tree','树','This old tree was here before the bridge.','这棵老树比那座桥还早。']],
[1071,57,[1322,217,'giraffe','长颈鹿','We saw giraffes at the zoo last Sunday.','上周日我们在动物园看到了长颈鹿。'],[1397,304,'elephant','大象','The elephant walked slowly past our bus.','大象从我们的公交车旁慢慢走过。'],[1480,192,'waterfall','瀑布','We travelled to this waterfall by train.','我们坐火车来到这个瀑布。'],[1225,210,'banana','香蕉','I kept two bananas in my suitcase.','我在行李箱里放了两根香蕉。']],
[994,410,[1250,522,'sunflower','向日葵','First we are going to see the sunflowers.','我们打算先去看向日葵。'],[1156,652,'strawberry','草莓','Then we are going to pick strawberries.','然后我们打算去采草莓。'],[1461,662,'mushroom','蘑菇','Next we will look for mushrooms in the wood.','接下来我们要去林子里找蘑菇。'],[1355,678,'watering can','浇水壶','Bring a watering can to help the farmer.','带上一个浇水壶去帮农民。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@afternoon":"assets/english-3a/voice/ee7dc798007e4bcf.mp3","@allow":"assets/english-3a/voice/a1560fea1b2a85f1.mp3","@autumn":"assets/english-3a/voice/ef250eef021638be.mp3","@bank":"assets/english-3a/voice/cf187f89eb0c1aae.mp3","@beach":"assets/english-3a/voice/f164c9ba61c0c75b.mp3","@beautiful":"assets/english-3a/voice/ad095c9d81aacdc0.mp3","@behind":"assets/english-3a/voice/9e23bb172f6d9c33.mp3","@beside":"assets/english-3a/voice/b6ea854cb6ba6ab8.mp3","@between":"assets/english-3a/voice/61bacfb5b244ba86.mp3","@bin":"assets/english-3a/voice/2417e4de69c3f980.mp3","@bridge":"assets/english-3a/voice/aa05c193ab0ee103.mp3","@bring":"assets/english-3a/voice/381bf5097308816e.mp3","@bus":"assets/english-3a/voice/4e10841e11fa0f1f.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@camera":"assets/english-3a/voice/c9780facb0e7b99b.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@city":"assets/english-3a/voice/d2471702f2c38185.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@cold":"assets/english-3a/voice/0f2637704ba2e58a.mp3","@community":"assets/english-3a/voice/1097365ecab80f4d.mp3","@cool":"assets/english-3a/voice/d995759937ae4642.mp3","@corner":"assets/english-3a/voice/ba761f119a570d33.mp3","@cost":"assets/english-3a/voice/d44e076b72db52d6.mp3","@cross":"assets/english-3a/voice/b1c6c36099be4e49.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@evening":"assets/english-3a/voice/9c89ab41ebc375e5.mp3","@factory":"assets/english-3a/voice/6dd21f400a7d7a34.mp3","@far":"assets/english-3a/voice/cf74109f7ad006b5.mp3","@farm":"assets/english-3a/voice/99dfd2bbc8ddbb7d.mp3","@field":"assets/english-3a/voice/e9a5b60d6ade2ac9.mp3","@finally":"assets/english-3a/voice/d33e0d6bc88e44c1.mp3","@first":"assets/english-3a/voice/95f967b77896dca2.mp3","@follow":"assets/english-3a/voice/36dec6830437e8d4.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@hill":"assets/english-3a/voice/d510f8f8cb9466d5.mp3","@hometown":"assets/english-3a/voice/e2cd49d8d2d9292b.mp3","@hospital":"assets/english-3a/voice/475445625927ea77.mp3","@hot":"assets/english-3a/voice/df4f79d440ca6f97.mp3","@in front of":"assets/english-3a/voice/79d7583cfb8c6945.mp3","@keep":"assets/english-3a/voice/a771637cf95cffa9.mp3","@kite":"assets/english-3a/voice/2290ccfd92abff68.mp3","@leaf":"assets/english-3a/voice/033986b213d7f0e9.mp3","@library":"assets/english-3a/voice/f9bbfd523408fae3.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@litter":"assets/english-3a/voice/26f6ee76d48e343b.mp3","@live":"assets/english-3a/voice/1f13686fa1b7fa70.mp3","@map":"assets/english-3a/voice/a6159e74a0f7008b.mp3","@market":"assets/english-3a/voice/ca373090365c9665.mp3","@morning":"assets/english-3a/voice/ca7e4823de282c64.mp3","@mountain":"assets/english-3a/voice/801e297c19d2cbce.mp3","@must":"assets/english-3a/voice/cd6241a6d6669c8a.mp3","@must not":"assets/english-3a/voice/4fb0e3e3d481b90b.mp3","@narrow":"assets/english-3a/voice/fb7e35fcae6f62a1.mp3","@near":"assets/english-3a/voice/c4f6efe5f437bd2e.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","@neighbour":"assets/english-3a/voice/0c96de261332225f.mp3","@next":"assets/english-3a/voice/6eb0727625e4e658.mp3","@noise":"assets/english-3a/voice/c2d9ba208cb36de5.mp3","@pack":"assets/english-3a/voice/a4f580e5907b9cd2.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@park":"assets/english-3a/voice/db767aaac835e757.mp3","@photo":"assets/english-3a/voice/b6c072573fdefc2c.mp3","@pick":"assets/english-3a/voice/397020b4e9e05f20.mp3","@picnic":"assets/english-3a/voice/2b25c5449dc1a86a.mp3","@plan":"assets/english-3a/voice/b241fc9c0c0dc85c.mp3","@plane":"assets/english-3a/voice/ba539341730df9c0.mp3","@polite":"assets/english-3a/voice/9c1e7e323ba3a9a9.mp3","@post office":"assets/english-3a/voice/5bbccc5e76b70905.mp3","@queue":"assets/english-3a/voice/6811f403bc0d36e7.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@rainy":"assets/english-3a/voice/d1b7d59160ad4a30.mp3","@ready":"assets/english-3a/voice/fc91ad2fd64d584f.mp3","@river":"assets/english-3a/voice/e71f97194334bdb7.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","@safe":"assets/english-3a/voice/26e1920b7cc02903.mp3","@school":"assets/english-3a/voice/6c21af00a18dc98c.mp3","@season":"assets/english-3a/voice/e567bd07cb3a1654.mp3","@seat":"assets/english-3a/voice/eb62f9a7a7eab388.mp3","@ship":"assets/english-3a/voice/b20d1e8b00192cd1.mp3","@shop":"assets/english-3a/voice/e81ad3db150a034d.mp3","@should":"assets/english-3a/voice/7db353c8a0fcc9be.mp3","@sign":"assets/english-3a/voice/680eecf3758fe383.mp3","@snowman":"assets/english-3a/voice/8d4f2fc28912e7fd.mp3","@snowy":"assets/english-3a/voice/684f306911f05cfa.mp3","@spring":"assets/english-3a/voice/f37db3e903dbe7df.mp3","@street":"assets/english-3a/voice/a9f201291b3bc588.mp3","@subway":"assets/english-3a/voice/8947d6f7f98739e3.mp3","@suitcase":"assets/english-3a/voice/29627c15f1a9e5eb.mp3","@summer":"assets/english-3a/voice/02b6cea21bd6c372.mp3","@sunny":"assets/english-3a/voice/dcab222c4600cb0f.mp3","@swim":"assets/english-3a/voice/41268dbafce4d957.mp3","@then":"assets/english-3a/voice/d81413ca31a1284d.mp3","@ticket":"assets/english-3a/voice/aac6657f5507594d.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@town":"assets/english-3a/voice/0e1e6fbaf8ae5f50.mp3","@train":"assets/english-3a/voice/f21b135dc5ab96b7.mp3","@travel":"assets/english-3a/voice/bba885f8785c8e2b.mp3","@tree":"assets/english-3a/voice/a677105e0a519fce.mp3","@trip":"assets/english-3a/voice/369fb16eb68f5b00.mp3","@village":"assets/english-3a/voice/d2c389a819151c4a.mp3","@visit":"assets/english-3a/voice/9aa0efa44a3daed6.mp3","@wait":"assets/english-3a/voice/7943fd901316b4e8.mp3","@warm":"assets/english-3a/voice/66a6e33e551242b7.mp3","@waterfall":"assets/english-3a/voice/4985c936a8c01cd6.mp3","@weather":"assets/english-3a/voice/eb29987355e53390.mp3","@weekend":"assets/english-3a/voice/1ee7e86afd7c9bba.mp3","@wide":"assets/english-3a/voice/9ac02a266ad07ba5.mp3","@windy":"assets/english-3a/voice/7036884d7ee68448.mp3","@winter":"assets/english-3a/voice/b146f4eeb5edf794.mp3","@zoo":"assets/english-3a/voice/a288a9fa96aac3bf.mp3","A fox ran across the narrow road.":"assets/english-3a/voice/b99beac764f44bf7.mp3","A rainbow comes out after the summer rain.":"assets/english-3a/voice/7efa2cd299005f8a.mp3","A red flag is on top of the library.":"assets/english-3a/voice/73926700a0df2bbf.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you going to take a plane?":"assets/english-3a/voice/1b96a5a4758ba1cb.mp3","At eight in the morning.":"assets/english-3a/voice/a980e0662c9e0ba7.mp3","Autumn paints the leaves yellow.":"assets/english-3a/voice/82eaa49faccc36c2.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","Balloons fly over my hometown on National Day.":"assets/english-3a/voice/c7dbdf4d8db75bc3.mp3","Bring a watering can to help the farmer.":"assets/english-3a/voice/db1decf0593f714c.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","Can I take photos?":"assets/english-3a/voice/e97e88f55482dc3c.mp3","Can we fly a kite in spring?":"assets/english-3a/voice/bc96aaf6574f13c4.mp3","Did you see the giraffes there?":"assets/english-3a/voice/06ae19f4ec5c919d.mp3","Did you …? 用 Yes, I did. 回答，提问时动词回到原形。":"assets/english-3a/voice/2ab8210310775827.mp3","Do you like living in the village?":"assets/english-3a/voice/0c80853cf52ee560.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","First we are going to see the sunflowers.":"assets/english-3a/voice/c49fb6c1f9096e81.mp3","First we pick mushrooms. Then what?":"assets/english-3a/voice/215e9cb53ab1bc7d.mp3","Following the rules":"assets/english-3a/voice/cf1c78c81dbc92c4.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Grey clouds mean a rainy day.":"assets/english-3a/voice/0e23258abc7430fd.mp3","How do you go to the zoo?":"assets/english-3a/voice/cbe0f15380daf2de.mp3","How many shops are there on this street?":"assets/english-3a/voice/84dd39621e0f5ed3.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I go there by subway.":"assets/english-3a/voice/d8fba044cdc7bc12.mp3","I kept two bananas in my suitcase.":"assets/english-3a/voice/c5674a1d2eba5396.mp3","I like autumn best. It’s cool and dry.":"assets/english-3a/voice/0bcbf444046a8ec1.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I swam in the river every day.":"assets/english-3a/voice/d423655cbe4bffb0.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is the road wide now?":"assets/english-3a/voice/45bd0ce86929e934.mp3","Is there a library in your community?":"assets/english-3a/voice/c3e3ef672d3ee18d.mp3","It was snowy and very cold.":"assets/english-3a/voice/e4213780fc9434db.mp3","It’s a small town beside a river.":"assets/english-3a/voice/00e26e7d756220a9.mp3","It’s between the bank and the market.":"assets/english-3a/voice/08a1539232bfcedc.mp3","I’m going to visit a strawberry farm.":"assets/english-3a/voice/5f841851ec88600f.mp3","June":"assets/english-3a/voice/ff3e632015ba5510.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Life in different seasons":"assets/english-3a/voice/8923a17fc3795fdf.mp3","Making a travel plan":"assets/english-3a/voice/90e788b346110450.mp3","My hometown":"assets/english-3a/voice/2b077ad302b430a8.mp3","My neighbour Mr Li lives there.":"assets/english-3a/voice/ecaf74f3be8f131b.mp3","My sister is going to pack her bag tonight.":"assets/english-3a/voice/e78c6001657acdd6.mp3","Next we will look for mushrooms in the wood.":"assets/english-3a/voice/17891514364ea767.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, there wasn’t. There was only a boat.":"assets/english-3a/voice/b6d17225d546e6e2.mp3","No, you can’t. Look at the sign.":"assets/english-3a/voice/c9d1da92c9ac5b2f.mp3","No. We are going to take the train.":"assets/english-3a/voice/92d8f4beba6bbb0a.mp3","Nobody can climb onto the roof.":"assets/english-3a/voice/13d3e3f8d3048995.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Our community":"assets/english-3a/voice/33d686e1b99b8e85.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","Pine trees grow beside the street.":"assets/english-3a/voice/98b1f2f336b8d84e.mp3","Please close the door quietly.":"assets/english-3a/voice/131211d587bfded4.mp3","Put it in the bin by the door.":"assets/english-3a/voice/1292bde24f44c401.mp3","Rabbits live in the fields near the river.":"assets/english-3a/voice/4224ae1d0ee2889b.mp3","Should I wait in line?":"assets/english-3a/voice/5165b2afe41a5bb7.mp3","The bin is behind the gate.":"assets/english-3a/voice/309dbe5c11c2fa71.mp3","The elephant walked slowly past our bus.":"assets/english-3a/voice/d4dd1efda48e1262.mp3","The ice looks like a crystal in winter.":"assets/english-3a/voice/0c8aa2aaeab14e79.mp3","The market is just behind the gate.":"assets/english-3a/voice/b5c7aa6ffc1ffa69.mp3","The old tower stands in the middle of our community.":"assets/english-3a/voice/644b8b6328d9a1d6.mp3","The tickets are in my suitcase.":"assets/english-3a/voice/0d9fa5f6df925809.mp3","The tower is open on Sunday.":"assets/english-3a/voice/6ae672863b2a64b4.mp3","Then we are going to pick strawberries.":"assets/english-3a/voice/5015edb1b4f859df.mp3","Then we have a picnic under the tree.":"assets/english-3a/voice/1206fb992bfcde9f.mp3","There are five shops.":"assets/english-3a/voice/083d107fa0afb7cc.mp3","There is a new factory near the hill.":"assets/english-3a/voice/5095b78868c3067b.mp3","There is 问有没有，肯定回答是 Yes, there is.":"assets/english-3a/voice/0019327de1ae7c60.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This old tree was here before the bridge.":"assets/english-3a/voice/313d6e51cfb37733.mp3","Travelling around":"assets/english-3a/voice/d21d5dc8cf0f609e.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","Was there a bridge here before?":"assets/english-3a/voice/6d18b28c0479f221.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We made a big snowman last January.":"assets/english-3a/voice/1100b0b4c2933cfd.mp3","We must keep quiet.":"assets/english-3a/voice/de2cbec5db4d1404.mp3","We mustn’t throw litter out of the window.":"assets/english-3a/voice/6dcc3b5e0b8e173b.mp3","We saw giraffes at the zoo last Sunday.":"assets/english-3a/voice/ffb34f18484b6ca5.mp3","We should bring water and a map.":"assets/english-3a/voice/d982313f7ce1e272.mp3","We travelled to a big waterfall.":"assets/english-3a/voice/914838c3eb391876.mp3","We travelled to this waterfall by train.":"assets/english-3a/voice/80331925ecac1da9.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are you going to do this weekend?":"assets/english-3a/voice/c19c5e0fd66b84eb.mp3","What did you do last summer?":"assets/english-3a/voice/4a609d4ba3345e38.mp3","What is your hometown like?":"assets/english-3a/voice/ade22532d58d4d32.mp3","What is … like? 用来问事物是什么样子。":"assets/english-3a/voice/48895c13e9ebdd40.mp3","What must we do here?":"assets/english-3a/voice/072652457bcf4011.mp3","What should we bring?":"assets/english-3a/voice/a22a8f5e87457962.mp3","What was the weather like last winter?":"assets/english-3a/voice/c4fc746975dd62f8.mp3","When are we going to start?":"assets/english-3a/voice/edbe6697a9659dd1.mp3","Where can I put the litter?":"assets/english-3a/voice/414210201ccb33b5.mp3","Where did you travel last year?":"assets/english-3a/voice/0a4c1470bc7617bb.mp3","Where is the post office?":"assets/english-3a/voice/797f78e65f105dae.mp3","Which season do you like best?":"assets/english-3a/voice/1177092de658073a.mp3","Who lives behind the gate?":"assets/english-3a/voice/c24e36425817c0e4.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I did. I took many photos.":"assets/english-3a/voice/d1e18d2e2eb7e618.mp3","Yes, it is. Two buses can pass easily.":"assets/english-3a/voice/e414a56ed58d5778.mp3","Yes, there is. It’s near the park.":"assets/english-3a/voice/9ab4f91d25f138be.mp3","Yes, you should. Everyone waits here.":"assets/english-3a/voice/9e0264fd8c411a5e.mp3","Yes. It’s quiet and beautiful.":"assets/english-3a/voice/85bdbad6b5075c91.mp3","Yes. There is a soft wind today.":"assets/english-3a/voice/e3056aae5bdc0d53.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You should wash the apple first.":"assets/english-3a/voice/3afc0358d30ef36c.mp3","afternoon":"assets/english-3a/voice/da3e6d8938af5c8c.mp3","allow":"assets/english-3a/voice/6e125e36df3836d4.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","bank":"assets/english-3a/voice/0100f3d7d9ae8e7c.mp3","be going to 后面接动词原形，说出打算。":"assets/english-3a/voice/c25bcd1a9116d1a6.mp3","be going to 表示打算做某事，后面接动词原形。":"assets/english-3a/voice/e75a51dce8ed8ed8.mp3","beach":"assets/english-3a/voice/748b2f41e5dec909.mp3","beautiful":"assets/english-3a/voice/ce19ed6283f3dba3.mp3","behind":"assets/english-3a/voice/48998857594a7841.mp3","behind 表示在……的后面。":"assets/english-3a/voice/0330ac844aa603fb.mp3","beside":"assets/english-3a/voice/9bcdbc67e849f93e.mp3","between":"assets/english-3a/voice/fd9dde87a75ec1b1.mp3","between A and B 表示在两者中间。":"assets/english-3a/voice/20ee82e8c1fc2ff5.mp3","bike":"assets/english-3a/voice/11a8930dfc2601c5.mp3","bin":"assets/english-3a/voice/fc1296a1cca05420.mp3","boat":"assets/english-3a/voice/acbd904e5c1a3aa8.mp3","bridge":"assets/english-3a/voice/7c3c562c54ef0f9c.mp3","bring":"assets/english-3a/voice/97a358cb37a9ee38.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","by 后面接交通工具，表示乘某种车。":"assets/english-3a/voice/3912036330830fe3.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","camera":"assets/english-3a/voice/a6cd621191511eec.mp3","can 表示能够；There is 说明有什么条件。":"assets/english-3a/voice/ab6230108821211c.mp3","car":"assets/english-3a/voice/559912dc5278ebd1.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","cinema":"assets/english-3a/voice/0af72e46562f5b80.mp3","city":"assets/english-3a/voice/9b07d96550485e1c.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","cold":"assets/english-3a/voice/7ba6df3d636bf709.mp3","community":"assets/english-3a/voice/41d6743756813274.mp3","cool":"assets/english-3a/voice/97967275181cdd6e.mp3","corner":"assets/english-3a/voice/d90a6f7b0464ba17.mp3","cost":"assets/english-3a/voice/a4eb9620990deebe.mp3","cross":"assets/english-3a/voice/2332cba6556fb203.mp3","crystal":"assets/english-3a/voice/9b65ca8d285e6ca5.mp3","did 提问，回答要用动词的过去式 swam.":"assets/english-3a/voice/1866212b714a6057.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","evening":"assets/english-3a/voice/319ab47455472f11.mp3","factory":"assets/english-3a/voice/c2ca2b17de214c2c.mp3","far":"assets/english-3a/voice/0f24474abee7a4c3.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","field":"assets/english-3a/voice/c92844f4504dc885.mp3","finally":"assets/english-3a/voice/7bca5dbedc646a00.mp3","first":"assets/english-3a/voice/134cd69b0cff8a40.mp3","first、then 把计划按先后顺序说清楚。":"assets/english-3a/voice/28b2f57cfce2bc65.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","flag":"assets/english-3a/voice/c56b0d2b53524c0b.mp3","follow":"assets/english-3a/voice/c4b2079821676907.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","garden":"assets/english-3a/voice/9ba293ef613d1a78.mp3","gate":"assets/english-3a/voice/8af2cabdab6e1d05.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","gym":"assets/english-3a/voice/083df47879c5900a.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","hill":"assets/english-3a/voice/0fdc737b7b992e14.mp3","hometown":"assets/english-3a/voice/33d94a6afc4a74a8.mp3","hospital":"assets/english-3a/voice/26b7bf63d0ba78d3.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","in front of":"assets/english-3a/voice/b0205376d84ebc50.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","kite":"assets/english-3a/voice/5dc6c0e69d70b7b8.mp3","leaf":"assets/english-3a/voice/74aae224e9f77377.mp3","library":"assets/english-3a/voice/a72d3dc0c9ee25c5.mp3","like … best 表示最喜欢；回答后面补一句原因。":"assets/english-3a/voice/1cc8a977046d544c.mp3","like 后面接动词加 ing，表示喜欢做某事。":"assets/english-3a/voice/621064d6344dcd05.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","litter":"assets/english-3a/voice/169c4f7ef8acb17a.mp3","live":"assets/english-3a/voice/44ec2a9d031eb0d4.mp3","map":"assets/english-3a/voice/272e3378aa7277ce.mp3","market":"assets/english-3a/voice/b4082307a7cf95c0.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","morning":"assets/english-3a/voice/6402b89bb84c3616.mp3","mountain":"assets/english-3a/voice/8ed9a6ea190ba48d.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","must":"assets/english-3a/voice/283cf007eee23776.mp3","must not":"assets/english-3a/voice/4e2b135f9b5e1b5b.mp3","must 表示必须，后面直接跟动词原形。":"assets/english-3a/voice/0b81db51587dd6b7.mp3","narrow":"assets/english-3a/voice/c0604f2a70b26928.mp3","near":"assets/english-3a/voice/561004de7eaeccad.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","neighbour":"assets/english-3a/voice/0c05a7689ff438d4.mp3","next":"assets/english-3a/voice/3ce95897fe27698b.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","noise":"assets/english-3a/voice/7d4af1add2e9d832.mp3","pack":"assets/english-3a/voice/0a4930092c14d996.mp3","paint":"assets/english-3a/voice/528e83f2d9050a3c.mp3","park":"assets/english-3a/voice/bedce5e338a76a3b.mp3","photo":"assets/english-3a/voice/3bc07adef3bc3cdc.mp3","pick":"assets/english-3a/voice/2ddc5b3d9510c416.mp3","picnic":"assets/english-3a/voice/5d7b4b99e4b907de.mp3","pine":"assets/english-3a/voice/b96b8a1a5ff6716c.mp3","pine tree":"assets/english-3a/voice/ebb6c7de613ce4a2.mp3","plan":"assets/english-3a/voice/d2fe9b6fa15a9527.mp3","plane":"assets/english-3a/voice/6c2f655a06ffc7af.mp3","polite":"assets/english-3a/voice/029f7831efdc07e6.mp3","post office":"assets/english-3a/voice/3ec9a96cd3137391.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","queue":"assets/english-3a/voice/975b487a1d4d13dd.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","rainy":"assets/english-3a/voice/dcf52dd304996dce.mp3","ready":"assets/english-3a/voice/bd2dd62e5c5dc3ee.mp3","river":"assets/english-3a/voice/9c144067a1b6f996.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","roof":"assets/english-3a/voice/647a8ca585fa40f6.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","safe":"assets/english-3a/voice/f0e558c9b8b3a857.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","season":"assets/english-3a/voice/899c6b9ee70c6fbc.mp3","seat":"assets/english-3a/voice/d64d2a8fe862f984.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","ship":"assets/english-3a/voice/d7e53c2a8859b1a0.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","should":"assets/english-3a/voice/e9e5f3afbc660b84.mp3","should 表示“应该”，回答用 Yes, you should.":"assets/english-3a/voice/5fcf74de0269b0f4.mp3","should 表示建议；带东西用 bring.":"assets/english-3a/voice/dbb770d874cd3cee.mp3","sign":"assets/english-3a/voice/3e803d7969b13aac.mp3","sit":"assets/english-3a/voice/ded1da5b5f01390e.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","snowman":"assets/english-3a/voice/bc3b709138c1718d.mp3","snowy":"assets/english-3a/voice/2dde92a070fd4d9f.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","stop":"assets/english-3a/voice/7d073e8bfaad2692.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","street":"assets/english-3a/voice/38c5f26ca6a1e6ea.mp3","subway":"assets/english-3a/voice/3d28ed8566f0c0bd.mp3","suitcase":"assets/english-3a/voice/b095ca2eb446f3e9.mp3","summer":"assets/english-3a/voice/79c67b8d5bd70769.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sunflower":"assets/english-3a/voice/cb0c450919594dcc.mp3","sunny":"assets/english-3a/voice/4923429438c62698.mp3","swim":"assets/english-3a/voice/5d96008e6872fdfc.mp3","then":"assets/english-3a/voice/b57200c2d6189747.mp3","ticket":"assets/english-3a/voice/c74132aa7abe65c7.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","tower":"assets/english-3a/voice/e1da5f84f326bcee.mp3","town":"assets/english-3a/voice/5dcb26c66833d305.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","travel":"assets/english-3a/voice/3cef79a4ddfd4038.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","trip":"assets/english-3a/voice/d313f26cc847aaf6.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","village":"assets/english-3a/voice/9702e658c9741754.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","wait":"assets/english-3a/voice/aa262526315902c0.mp3","warm":"assets/english-3a/voice/45da9702e9bf4766.mp3","was / wasn’t 是 there be 的过去式。":"assets/english-3a/voice/2ed29cc0d1d8e4b9.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","waterfall":"assets/english-3a/voice/140c6d81abe1b3e1.mp3","watering can":"assets/english-3a/voice/78a1244c4303a35d.mp3","weather":"assets/english-3a/voice/c966dd759c408ee1.mp3","weekend":"assets/english-3a/voice/865ead3e97cf6de1.mp3","wide":"assets/english-3a/voice/ef8ed94a527aacbc.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","windy":"assets/english-3a/voice/9e60cb1df650ee94.mp3","winter":"assets/english-3a/voice/3664ec42a616b147.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","写四张小纸条，每张一个季节，用 It was … 和 I … 各说一句去年这个季节的事。":"assets/english-3a/voice/a0ee2cfc554a8623.mp3","回答 Is …? 用 Yes, it is.，后面补一句具体情况。":"assets/english-3a/voice/727e2f5b2cb4c074.mp3","在教室门口找一个标志，用 We must … 或 We mustn’t … 把它说成一句话。":"assets/english-3a/voice/39334c0d5c32d0b5.mp3","用三句话介绍家乡：有什么、在哪里、以前是什么样，第三句要用 There was / There wasn’t.":"assets/english-3a/voice/4b69934785888989.mp3","用动词开头的祈使句，直接告诉别人怎么做。":"assets/english-3a/voice/e8a8b079824defd8.mp3","画一张自己社区的小地图，用 There is / There are 加方位词，说清三个地方在哪里。":"assets/english-3a/voice/213228aae6f40180.mp3","给周末排一张计划表：几点出发、先做什么、最后做什么，每句都用 be going to.":"assets/english-3a/voice/fe91a2bc867ed08d.mp3","说一次去过的旅行：怎么去的、看到了什么、拍了几张照，三句话都要用过去式。":"assets/english-3a/voice/46a2186eaed21154.mp3","读 bridge、busy，手摸着喉咙会感觉到抖；读 park、pine，喉咙不抖，只送出一股气。":"assets/english-3a/voice/7f64f997e4b5aa57.mp3","读 car、cake，c 发 /k/，喉咙里顿一下；读 city、cinema，c 发 /s/，像小蛇轻轻吐气。":"assets/english-3a/voice/3e575ccbfaadf5a3.mp3","读 gate、garden，g 在喉咙里“咯”地顿一下；读 giraffe、gym，g 轻轻一声“吉”，舌头往前。":"assets/english-3a/voice/6e5785cc58934596.mp3","读 photo、boat，o 拉得长，像在说字母 O；读 shop、stop，嘴巴张成圆形，声音短促。":"assets/english-3a/voice/8bb94e4112ea1d4c.mp3","读 sign、bike，嘴巴滑一下，像在说字母 I；读 sit、litter，声音又短又紧，一下子收住。":"assets/english-3a/voice/0d9b670a5a1214e9.mp3","读 summer、sun，u 又短又松，像一下子松口气；读 June、music，u 拉得长，像在说字母 U。":"assets/english-3a/voice/d18bb80227d1303f.mp3","过去的事用过去式，travel 变成 travelled.":"assets/english-3a/voice/5cbe992a513cd308.mp3","问数量用 How many，复数要用 There are.":"assets/english-3a/voice/9d2af1e4c168b674.mp3","问时间用 When，回答用 at 加钟点。":"assets/english-3a/voice/63a27a8e01214ce0.mp3","问许可用 Can I …?，不许可就回答 No, you can’t.":"assets/english-3a/voice/1f741d957d8ee218.mp3","问过去的天气用 What was the weather like，was 是 is 的过去式。":"assets/english-3a/voice/07b0d3eaab4e1bb1.mp3"};
const packs=["assets/english-3a/listen-275bcb0054b722b6.json","assets/english-3a/listen-00adf80672fe20ea.json","assets/english-3a/listen-1b127ac6cff6582e.json","assets/english-3a/listen-7f9c4d52084769e7.json","assets/english-3a/listen-1d9289a2a0671f4c.json","assets/english-3a/listen-fa7523dcd78a54fc.json"];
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
const journeyModes=[pictures,post,floaters,memory,flight,pictures,storm]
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
})({"map":"assets/english-3a/map-c9a6276756a0def6-twilight.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})