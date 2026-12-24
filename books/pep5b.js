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
