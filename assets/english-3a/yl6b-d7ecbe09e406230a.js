// 译林版六年级下册 · 英语梦想星港
// 单元名依据教材目录：The lion and the mouse / Good habits / A healthy diet / Road safety /
// A party / An interesting country / Summer holiday plans / Our dreams
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['学科城堡','The lion and the mouse','读寓言讲过去的事',
 'lion狮子 mouse老鼠 forest森林 sleep睡觉 wake吵醒 catch抓住 let_go放走 net网 bite咬 rope绳子 free自由的 small小的 strong强壮的 laugh笑 help帮助 friend朋友 afraid害怕的 thank感谢',
 'i:lion狮子 i:nine九 i:big大的 i:little小的','读 lion 和 nine，声音从大滑到小，拉得很长。读 big 和 little，嘴巴只张开一点，声音又短又轻。',
 '把故事分成四步：吵醒、放走、被网住、咬断绳子。每一步用一句过去式说出来。',
 ['What did the lion do to the mouse?','狮子对老鼠做了什么？','He caught it but let it go.','他抓住了它，又把它放了。','过去的事用过去式，catch 变成 caught。'],
 ['Why did the mouse help the lion?','老鼠为什么帮狮子？','Because the lion was kind to him before.','因为狮子以前对它很好。','was 是 be 动词的过去式，before 指更早的时候。'],
 ['Could a small mouse save a big lion?','小老鼠能救大狮子吗？','Yes, biting the rope was easy for him.','能，咬断绳子对它来说很容易。','动名词 biting 作主语，把一个动作当成一件事。'],
 ['What will you do for a friend in trouble?','朋友有麻烦时你会怎么做？','I will help him at once.','我会马上帮他。','will 后面接动词原形，表示将来要做的事。'],
 'The forest is very quiet.'],

 ['时钟小镇','Good habits','养成好的作息习惯',
 'habit习惯 good好的 bad坏的 early早地 late晚地 sleep睡觉 wake_up醒来 brush刷 tooth牙齿 wash洗 tidy整理 finish完成 homework作业 on_time准时 never从不 often经常 always总是 lazy懒的',
 'a:late晚地 a:take拿 a:bad坏的 a:habit习惯','读 late 和 take，嘴巴张开再收住，像在念字母 A。读 bad 和 habit，嘴巴张开就停住，声音短。',
 '写一张一天的作息表，好习惯打勾、坏习惯打叉，再用一句 I am going to … 说打算改哪一条。',
 ['What time do you get up?','你几点起床？','I wake up at six every morning.','我每天早上六点醒。','问时间用 What time，回答具体时刻前面用 at。'],
 ['Going to bed early is a good habit.','早睡是个好习惯。','Yes, and I never stay up late.','是的，我从不熬夜。','动名词短语 Going to bed early 在这里作主语。'],
 ['Did you finish your homework on time?','你按时写完作业了吗？','Yes, I finished it before dinner.','写完了，晚饭前就写好了。','过去的事用过去式 finished，on time 是准时。'],
 ['Are you going to change your bad habits?','你打算改掉坏习惯吗？','I am going to brush my teeth twice a day.','我打算一天刷两次牙。','be going to 表示打算，twice a day 是一天两次。'],
 'My brother gets up late.'],

 ['七彩日历','A healthy diet','吃得健康又均衡',
 'diet饮食 healthy健康的 meal一餐 breakfast早餐 lunch午餐 dinner晚餐 meat肉 fish鱼 egg鸡蛋 milk牛奶 vegetable蔬菜 fruit水果 sweet甜食 candy糖果 seldom很少 enough足够的 a_lot_of许多 keep_fit保持健康',
 'e:meal一餐 e:meat肉 e:egg鸡蛋 e:bread面包','读 meal 和 meat，嘴角往两边拉开，声音长。读 egg 和 bread，嘴巴微微张开，声音短。',
 '记三天的一日三餐，数一数吃了几种蔬菜和水果，再用英文写一条改进的建议。',
 ['What do you have for lunch?','你午饭吃什么？','I have rice, fish and vegetables.','我吃米饭、鱼和蔬菜。','说吃什么用 have，几样东西用 and 连起来。'],
 ['Eating too much candy is bad for your teeth.','吃太多糖对牙齿不好。','I know. I seldom eat sweets now.','我知道，现在我很少吃甜食。','动名词短语作主语，seldom 表示“很少”。'],
 ['Did you drink enough water yesterday?','你昨天水喝够了吗？','No, I only drank two glasses.','没有，只喝了两杯。','过去的事用过去式，drink 变成 drank。'],
 ['How are you going to keep fit?','你打算怎么保持健康？','I will eat more fruit and run every day.','我要多吃水果，每天跑步。','be going to 和 will 都说将来，后面都接动词原形。'],
 'She likes milk for breakfast.'],

 ['气象灯塔','Road safety','在路上注意安全',
 'road马路 safety安全 cross穿过 crossing人行横道 light灯 red红色的 green绿色的 wait等待 look看 run跑 bike自行车 helmet头盔 rule规则 careful小心的 danger危险 pavement人行道 umbrella雨伞 slow慢的',
 'o:road马路 o:slow慢的 o:stop停下 o:cross穿过','读 road 和 slow，嘴巴圆起来往外滑，声音拉长。读 stop 和 cross，嘴巴张开就收住，声音短。',
 '画一张雨天上学路线图，标出两个危险点，各写一句 We should … 的提醒。',
 ['What happened at the crossing yesterday?','昨天人行横道上出了什么事？','A boy ran into the road and fell down.','一个男孩冲上马路摔倒了。','过去的事用过去式，run 变 ran，fall 变 fell。'],
 ['Running on the road is very dangerous.','在马路上奔跑很危险。','Yes, we should walk on the pavement.','是的，我们该走人行道。','动名词短语作主语，should 用来提建议。'],
 ['Are you going to ride your bike in the rain?','下雨天你还打算骑车吗？','No, I am going to take the bus today.','不骑了，我今天坐公交。','be going to 表示打算做的事。'],
 ['What will happen if we cross on a red light?','闯红灯会怎么样？','A car may hit us. Always wait for the green light.','车可能撞到我们，一定要等绿灯。','will 说将来会发生的事，may 表示“可能”。'],
 'He wears a yellow helmet.'],

 ['变装舞台','A party','办一场热闹的聚会',
 'party聚会 invite邀请 invitation请柬 dress连衣裙 hat帽子 scarf围巾 boots靴子 wear穿 balloon气球 music音乐 dance跳舞 game游戏 cake蛋糕 drink饮料 guest客人 ready准备好的 fun有趣的 plan计划',
 'u:music音乐 u:use使用 u:fun有趣的 u:but但是','读 music 和 use，声音拉长，像在说“优”。读 fun 和 but，嘴巴放松，声音又短又闷。',
 '给班级聚会写一张英文请柬：时间、地点、穿什么、带什么，四句话写清楚。',
 ['What are you going to wear to the party?','聚会你打算穿什么？','I am going to wear my red dress.','我打算穿我的红裙子。','be going to 后面接动词原形，说打算做的事。'],
 ['Dancing with friends is the best part.','和朋友跳舞是最开心的部分。','I agree. The music starts at seven.','我同意，音乐七点开始。','动名词 Dancing 作主语，把这件事当成一个整体。'],
 ['Did you send the invitations yesterday?','请柬你昨天发了吗？','Yes, I gave them to ten guests.','发了，给了十位客人。','过去的事用过去式，send 变 sent，give 变 gave。'],
 ['Will you bring some drinks?','你会带些饮料来吗？','Sure, I will bring apple juice.','好的，我带苹果汁。','Will you …? 用来问对方愿不愿意做某事。'],
 'The hat is too big.'],

 ['四季花园','An interesting country','认识有意思的国家',
 'country国家 interesting有趣的 England英国 Australia澳大利亚 Canada加拿大 America美国 China中国 visit参观 travel旅行 language语言 people人们 autumn秋天 spring春天 snow雪 kangaroo袋鼠 flag旗帜 capital首都 famous著名的',
 's:spring春天 s:snow雪 z:zoo动物园 z:zero零','读 spring 和 snow，舌尖靠近牙齿只送气，像小蛇吐信。读 zoo 和 zero，口型一样，但喉咙会振动，像小蜜蜂。',
 '挑一个国家，用四句英文介绍：在哪儿、首都是什么、那里的季节、你想看什么。',
 ['Which country would you like to visit?','你想去哪个国家？','I would like to visit Australia.','我想去澳大利亚。','would like to 后面接动词原形，表示想做某事。'],
 ['Travelling in autumn is very comfortable.','秋天旅行很舒服。','Yes, the weather there is cool and dry.','是的，那里又凉爽又干燥。','动名词 Travelling 在这里作主语。'],
 ['Did your uncle live in Canada before?','你叔叔以前住在加拿大吗？','Yes, he stayed there for three years.','是的，他在那儿待了三年。','过去的事用过去式，stay 变成 stayed。'],
 ['What are you going to see there?','你打算去那里看什么？','I am going to see kangaroos and the sea.','我打算去看袋鼠和大海。','be going to 用来说将来的打算。'],
 'Many people speak this language.'],

 ['活力球场','Summer holiday plans','安排我的暑假',
 'summer夏天 holiday假期 plan计划 beach海滩 swim游泳 camp露营 climb爬 mountain山 museum博物馆 football足球 basketball篮球 ticket票 train火车 plane飞机 week星期 stay停留 relax放松 exciting令人兴奋的',
 'f:football足球 f:fly飞 v:visit参观 v:village村庄','读 football 和 fly，上牙轻碰下唇，只送气不出声。读 visit 和 village，口型一样，喉咙会振动。',
 '给自己排一张暑假周计划表，每周写一件事，用 I am going to … 开头。',
 ['What are you going to do this summer?','今年夏天你打算做什么？','I am going to swim at the beach.','我打算去海滩游泳。','be going to 后面接动词原形，说将来的打算。'],
 ['Climbing the mountain is tiring but fun.','爬山很累，但很有意思。','Yes, we will start early in the morning.','是啊，我们一早就出发。','动名词 Climbing 作主语，will 说将来的安排。'],
 ['Did you go camping last year?','你去年去露营了吗？','Yes, we stayed there for a week.','去了，我们待了一个星期。','过去的事用过去式，go 变 went，stay 变 stayed。'],
 ['How will you get to Beijing?','你们怎么去北京？','We will take a train on the first of July.','我们七月一号坐火车去。','will 说将来怎么做，具体日期前面用 on。'],
 'The museum opens at nine.'],

 ['玩具工坊','Our dreams','说说我们的梦想',
 'dream梦想 future未来 job工作 pilot飞行员 engineer工程师 writer作家 doctor医生 teacher老师 robot机器人 build建造 design设计 study学习 hard努力地 work工作 come_true实现 hope希望 proud自豪的 brave勇敢的',
 'c:come来 c:cool酷的 g:go去 g:good好的','读 come 和 cool，舌根顶住上面再放开，只送出一股气。读 go 和 good，动作一样，但喉咙要振动。',
 '做一张“十年后的我”卡片：画一个职业，写三句英文说你会做什么、现在要先做什么。',
 ['What do you want to be in the future?','你将来想做什么？','I want to be an engineer.','我想当工程师。','want to be 后面接职业，元音开头的词前面用 an。'],
 ['Working hard makes dreams come true.','努力能让梦想成真。','Yes, I study maths every evening.','是的，我每晚都学数学。','动名词短语 Working hard 作主语，make … come true 是让……实现。'],
 ['What did you dream about last night?','你昨晚梦见什么了？','I dreamed that I flew a big plane.','我梦见自己开了一架大飞机。','过去的事用过去式，fly 变成 flew。'],
 ['Are you going to build robots one day?','你将来打算造机器人吗？','Yes, I will design a robot for farmers.','是的，我要为农民设计一个机器人。','be going to 和 will 都用来说将来的打算。'],
 'My sister hopes to be a nurse.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['寓言时间线','讲故事用过去式：caught、let、was、bit，一串动作连起来。','动名词作主语：Biting the rope was easy. 整个短语当一件事。','把这个寓言画成四格漫画，每格配一句英文。'],
 ['作息打卡表','动名词作主语：Going to bed early is a good habit.','频率词放在动词前：always、often、seldom、never。','连续七天给自己的作息打卡，每天写一句英文总结。'],
 ['三餐记录本','说饮食用 have：have milk for breakfast。','动名词作主语：Eating too much candy is bad for your teeth.','给家人设计一份健康午餐，用五句英文写出菜单和理由。'],
 ['安全提醒牌','说发生过的事用过去式：ran、fell、stopped。','给建议用 should，说可能用 may：A car may hit us.','在上学路上找两个危险点，各做一块英文提醒牌。'],
 ['聚会筹备单','说打算用 be going to，说会不会用 will，后面都接动词原形。','动名词作主语：Dancing with friends is fun.','分工办一次十分钟小聚会，把每个人的任务用英文写下来。'],
 ['国家小档案','想做某事用 would like to，后面接动词原形。','动名词作主语：Travelling in autumn is comfortable.','给一个国家做一张英文小档案：首都、语言、季节、特色动物。'],
 ['暑假计划表','说安排用 be going to 或 will：I am going to swim.','日期前面用 on：on the first of July。','做一张暑假周计划表，每周一句英文，开学前回头打勾。'],
 ['梦想卡片','说愿望用 want to be 或 hope to be，后面接职业。','动名词作主语：Working hard makes dreams come true.','写一封给十年后自己的英文短信，不少于五句话。']
]

;[
 [
 ['听线索猜角色','He was caught in a net, and a small animal bit the rope for him.',['the lion','the mouse','the farmer'],'被网住、被老鼠救的是狮子。'],
 ['说过去的动作','The lion ___ the mouse but let it go.','caught','catch','catches','过去的事用过去式 caught。'],
 ['动名词作主语','___ the rope was easy for the mouse.','Biting','Bite','Bites','动名词 Biting 可以作主语。'],
 ['说将来要做的事','I ___ help my friend at once.','will','am','does','will 后面接动词原形。'],
 ['找出 i 读短音的词','哪个声音短？','little','lion','nine','little 里的 i 读短音。']
 ],[
 ['听线索猜习惯','I go to bed at nine and never stay up late.',['早睡早起','熬夜看电视','不写作业'],'九点睡又不熬夜，是早睡的好习惯。'],
 ['动名词作主语','___ to bed early is a good habit.','Going','Go','Goes','动名词 Going 作主语。'],
 ['说做完的事','I ___ my homework before dinner.','finished','finish','finishes','过去的事用过去式 finished。'],
 ['说打算改变','I am going ___ brush my teeth twice a day.','to','for','be','be going to 后面接动词原形。'],
 ['找出 a 读短音的词','哪个声音短？','bad','late','take','bad 里的 a 读短音。']
 ],[
 ['听线索猜餐盘','There are rice, fish and green vegetables on it.',['a healthy lunch','a box of candy','a cup of juice'],'米饭、鱼和蔬菜搭在一起是健康午餐。'],
 ['动名词作主语','___ too much candy is bad for your teeth.','Eating','Eat','Eats','动名词 Eating 作主语。'],
 ['说昨天喝了多少','I only ___ two glasses of water yesterday.','drank','drink','drinks','过去的事用过去式 drank。'],
 ['说打算怎么做','I am going to eat ___ fruit.','more','much','most','more 表示“更多”，后面接名词。'],
 ['找出 e 读短音的词','哪个声音短？','egg','meal','meat','egg 里的 e 读短音。']
 ],[
 ['听线索做判断','The light is still red and a car is coming fast.',['停下来等绿灯','快点跑过去','骑车穿过去'],'红灯又有车来，必须停下等待。'],
 ['说发生过的事','A boy ___ into the road yesterday.','ran','run','runs','过去的事用过去式 ran。'],
 ['动名词作主语','___ on the road is very dangerous.','Running','Run','Runs','动名词 Running 作主语。'],
 ['说打算怎么走','I am going ___ take the bus today.','to','for','be','be going to 后面接动词原形。'],
 ['找出 o 读长音的词','哪个声音更长？','slow','stop','cross','slow 里的 o 读长音。']
 ],[
 ['听线索猜准备','We blow them up and hang them over the door.',['balloons','cakes','tickets'],'吹起来挂在门上的是气球。'],
 ['说打算穿什么','I am going to ___ my red dress.','wear','wearing','wore','be going to 后面接动词原形。'],
 ['动名词作主语','___ with friends is the best part.','Dancing','Dance','Dances','动名词 Dancing 作主语。'],
 ['说昨天做过的事','I ___ the invitations to ten guests.','gave','give','gives','过去的事用过去式 gave。'],
 ['找出 u 读长音的词','声音长的是哪个？','music','fun','but','music 里的 u 读长音。']
 ],[
 ['听线索猜国家','You can see kangaroos there, and its spring begins in September.',['Australia','Canada','England'],'有袋鼠、季节相反的是澳大利亚。'],
 ['说想去哪里','I would like ___ visit Canada.','to','for','of','would like to 后面接动词原形。'],
 ['动名词作主语','___ in autumn is very comfortable.','Travelling','Travel','Travels','动名词 Travelling 作主语。'],
 ['说以前住过','He ___ there for three years.','stayed','stay','stays','过去的事用过去式 stayed。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','zoo','snow','spring','zoo 开头的 z 要振动喉咙。']
 ],[
 ['听线索猜计划','We will take a tent and sleep near the mountain.',['go camping','go swimming','visit a museum'],'带帐篷睡在山边是去露营。'],
 ['说暑假打算','I am going ___ swim at the beach.','to','for','be','be going to 后面接动词原形。'],
 ['动名词作主语','___ the mountain is tiring but fun.','Climbing','Climb','Climbs','动名词 Climbing 作主语。'],
 ['说具体日期','We will leave ___ the first of July.','on','in','at','具体某一天前面用 on。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','visit','football','fly','visit 开头的 v 要振动喉咙。']
 ],[
 ['听线索猜职业','He designs machines and builds robots for farmers.',['engineer','writer','pilot'],'设计机器、造机器人的是工程师。'],
 ['说将来的职业','I want to be ___ engineer.','an','a','the','engineer 以元音音素开头，用 an。'],
 ['动名词作主语','___ hard makes dreams come true.','Working','Work','Works','动名词 Working 作主语。'],
 ['说昨晚的梦','I dreamed that I ___ a big plane.','flew','fly','flies','过去的事用过去式 flew。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','good','come','cool','good 开头的 g 要振动喉咙。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'night',
 title:'英语梦想星港', grade:'六年级下册', icon:'🚀', key:'english-yl6b-1',
 blurb:'狮子与老鼠、健康饮食、暑假计划、各自的梦想。登上星港，用英语聊聊未来。',
 edition:'苏教译林版', anchor:'english-yilin',
 map:'map-92bc03e12d58ccc1.webp',
 titles:['寓言飞行队','习惯翻翻乐','三餐翻翻乐','安全闯关道','派对小邮差','国家猜猜看','暑假热气球','梦想翻翻乐'],
 modes:['flight','memory','memory','floaters','post','pictures','floaters','memory','storm'],
 rooms:[0,3,1,2,0,1,3,2,1]
}
// 场景取自云端王国这张图，每格的热点都是画面里真实画着的东西。
const landmarks=[
[0,40,[142,184,'globe','地球仪','The lion lives far away on this globe.','狮子住在地球仪上很远的地方。'],[251,143,'music','音乐','We put music into the old story.','我们给这个老故事配上音乐。'],[301,231,'art','美术','Our art class drew the mouse.','我们美术课画了那只老鼠。'],[107,283,'book','书','This book tells the fable.','这本书讲的就是这个寓言。']],
[393,40,[518,181,'clock','钟','The clock says it is time to sleep.','钟告诉我们该睡了。'],[614,260,'lamp','灯','Turn off the lamp before ten.','十点前把灯关掉。'],[681,177,'bear','熊','The bear wakes up early every day.','小熊每天都早起。'],[742,261,'bed','床','Going to bed early is a good habit.','早睡是个好习惯。']],
[824,40,[930,231,'rabbit','兔子','The rabbit eats a lot of vegetables.','兔子吃很多蔬菜。'],[1035,152,'calendar','日历','I write my meals on the calendar.','我把三餐记在日历上。'],[1125,236,'week','星期','We had fish twice this week.','这个星期我们吃了两次鱼。'],[978,298,'read','阅读','Reading food labels is useful.','看食品标签很有用。']],
[393,436,[525,533,'sun','太阳','Wait for the green light in the sun.','大太阳底下也要等绿灯。'],[544,666,'rain','雨','The road is slippery in the rain.','下雨天路很滑。'],[695,606,'umbrella','雨伞','Hold your umbrella low and look up.','伞要压低，眼睛往前看。'],[652,724,'duck','鸭子','The ducks crossed the road slowly.','鸭子们慢慢地过了马路。']],
[1212,436,[1455,500,'hat','帽子','I am going to wear this party hat.','我打算戴这顶派对帽。'],[1403,680,'dress','连衣裙','She wore a red dress last night.','她昨晚穿了红裙子。'],[1523,708,'boots','靴子','Dancing in boots is not easy.','穿靴子跳舞可不容易。'],[1584,651,'scarf','围巾','I will bring a scarf for you.','我会给你带一条围巾。']],
[824,436,[901,569,'autumn','秋天','Travelling in autumn is comfortable.','秋天旅行很舒服。'],[1033,573,'snow','雪','Canada has a lot of snow.','加拿大雪很多。'],[1092,667,'snowman','雪人','We made a snowman there last year.','去年我们在那里堆了雪人。'],[1168,571,'spring','春天','Spring begins in September in Australia.','澳大利亚的春天从九月开始。']],
[1212,40,[1372,184,'panda','熊猫','The panda will relax all summer.','熊猫整个夏天都在放松。'],[1506,150,'goal','球门','I am going to shoot at that goal.','我打算朝那个球门射门。'],[1419,278,'football','足球','Playing football is my holiday plan.','踢足球是我的假期计划。'],[1555,282,'basketball','篮球','We will play basketball every Friday.','我们每周五打篮球。']],
[0,436,[108,658,'train','火车','I dreamed that I drove a train.','我梦见自己开火车。'],[181,580,'teddy bear','玩具熊','This teddy bear knows all my dreams.','这只玩具熊知道我所有的梦想。'],[294,573,'robot','机器人','I will design a robot for farmers.','我要为农民设计一个机器人。'],[329,696,'blocks','积木','Building with blocks is my first step.','搭积木是我的第一步。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"@America":"assets/english-3a/voice/dbba54d698de5dab.mp3","@Australia":"assets/english-3a/voice/09b3286868f70a72.mp3","@Canada":"assets/english-3a/voice/9cd18773a104dc84.mp3","@China":"assets/english-3a/voice/5e1148e7ff8006b2.mp3","@England":"assets/english-3a/voice/98caf38d1f72fd50.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@a lot of":"assets/english-3a/voice/1c4ea7120f3d75af.mp3","@afraid":"assets/english-3a/voice/49d5ca14453d54c1.mp3","@always":"assets/english-3a/voice/2e7dee6cc292457e.mp3","@autumn":"assets/english-3a/voice/ef250eef021638be.mp3","@bad":"assets/english-3a/voice/80a62bbdee0d93dc.mp3","@balloon":"assets/english-3a/voice/432a4b8c3d101aef.mp3","@basketball":"assets/english-3a/voice/15c776565381ab35.mp3","@beach":"assets/english-3a/voice/f164c9ba61c0c75b.mp3","@bike":"assets/english-3a/voice/c88a6d55e316dfac.mp3","@bite":"assets/english-3a/voice/63611cc5a78eb959.mp3","@boots":"assets/english-3a/voice/524416663815be9d.mp3","@brave":"assets/english-3a/voice/3ced205bf4da0315.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","@brush":"assets/english-3a/voice/f7fa1716402959ac.mp3","@build":"assets/english-3a/voice/077f0297cc6c095d.mp3","@cake":"assets/english-3a/voice/d8090117a236e1d6.mp3","@camp":"assets/english-3a/voice/b776ea7350b3a2ff.mp3","@candy":"assets/english-3a/voice/ed52556ad7e993da.mp3","@capital":"assets/english-3a/voice/820ab4b6e913def8.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@catch":"assets/english-3a/voice/8ac82eb477ff1f7a.mp3","@climb":"assets/english-3a/voice/6464ca80c90ce9fd.mp3","@come true":"assets/english-3a/voice/71d49e4bc0e704da.mp3","@country":"assets/english-3a/voice/f39c3eba0d178af4.mp3","@cross":"assets/english-3a/voice/b1c6c36099be4e49.mp3","@crossing":"assets/english-3a/voice/a1a689fc336c193e.mp3","@dance":"assets/english-3a/voice/7e9cbbb3163ba6b1.mp3","@danger":"assets/english-3a/voice/9c119a4b807c0c5a.mp3","@design":"assets/english-3a/voice/528b460ad97428ef.mp3","@diet":"assets/english-3a/voice/620452d473a87eee.mp3","@dinner":"assets/english-3a/voice/104c5877a085cd7c.mp3","@doctor":"assets/english-3a/voice/9b8deee3d10d974c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@dream":"assets/english-3a/voice/0de35eeb0af5127a.mp3","@dress":"assets/english-3a/voice/91b4955df59c3b32.mp3","@drink":"assets/english-3a/voice/cc7251d9fb3c03e7.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@egg":"assets/english-3a/voice/7e1eee649bf0ccc8.mp3","@engineer":"assets/english-3a/voice/f0761b9853596dbf.mp3","@enough":"assets/english-3a/voice/43a17da67a60049a.mp3","@exciting":"assets/english-3a/voice/5dcce327b6e6fd86.mp3","@famous":"assets/english-3a/voice/cf6e80e9ed46c009.mp3","@finish":"assets/english-3a/voice/ba94d681a6c5ef22.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","@flag":"assets/english-3a/voice/1af6f73f4ae20f1c.mp3","@football":"assets/english-3a/voice/3bb9f88201158ef3.mp3","@forest":"assets/english-3a/voice/0d42b38812184586.mp3","@free":"assets/english-3a/voice/d9b291f11dc2b0f6.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","@fun":"assets/english-3a/voice/7ae3b8b7f9a2b9b1.mp3","@future":"assets/english-3a/voice/4b78ba19d011f414.mp3","@game":"assets/english-3a/voice/10fee8b3f1471ead.mp3","@good":"assets/english-3a/voice/08a451d850208c72.mp3","@green":"assets/english-3a/voice/9b1e9932a6fbc9a7.mp3","@guest":"assets/english-3a/voice/89fd689c164be95f.mp3","@habit":"assets/english-3a/voice/cabd1513065f5c32.mp3","@hard":"assets/english-3a/voice/8088799b253a4007.mp3","@hat":"assets/english-3a/voice/bd82271815259a0c.mp3","@healthy":"assets/english-3a/voice/2e14f4c35e66f780.mp3","@helmet":"assets/english-3a/voice/0ebb95d4914c9be7.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@holiday":"assets/english-3a/voice/18b53632ec6b69ca.mp3","@homework":"assets/english-3a/voice/98620afd65fe5d8a.mp3","@hope":"assets/english-3a/voice/2129a4778b20b7a0.mp3","@interesting":"assets/english-3a/voice/c2fede5699b0fddc.mp3","@invitation":"assets/english-3a/voice/7808af0f0da41057.mp3","@invite":"assets/english-3a/voice/d7c12b5df773ffe2.mp3","@job":"assets/english-3a/voice/72d8392e2dadc0a1.mp3","@kangaroo":"assets/english-3a/voice/4ff6a523475498f3.mp3","@keep fit":"assets/english-3a/voice/1910f5fee479aca2.mp3","@language":"assets/english-3a/voice/e539f08b80ae3be4.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@laugh":"assets/english-3a/voice/9c6457b1ce6652a2.mp3","@lazy":"assets/english-3a/voice/63a90d34758f3313.mp3","@let go":"assets/english-3a/voice/d8ce51ea4990f0f0.mp3","@light":"assets/english-3a/voice/ec6b6f83af70d904.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","@lunch":"assets/english-3a/voice/e172cb55a76e7975.mp3","@meal":"assets/english-3a/voice/10a298fe2c37a777.mp3","@meat":"assets/english-3a/voice/c61b522f550e9d69.mp3","@milk":"assets/english-3a/voice/e9bfa35ffdef045b.mp3","@mountain":"assets/english-3a/voice/801e297c19d2cbce.mp3","@mouse":"assets/english-3a/voice/d85add049c6e9ac0.mp3","@museum":"assets/english-3a/voice/3323f8781360b1e7.mp3","@music":"assets/english-3a/voice/523ec266675ef55e.mp3","@net":"assets/english-3a/voice/6d30463a095977d8.mp3","@never":"assets/english-3a/voice/7bb511c8a1e4e080.mp3","@often":"assets/english-3a/voice/d650a6019f6d2204.mp3","@on time":"assets/english-3a/voice/cb95123c56c3f25c.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@party":"assets/english-3a/voice/14c07ff47bffc6fc.mp3","@pavement":"assets/english-3a/voice/11ff3e8e565c232a.mp3","@people":"assets/english-3a/voice/0e3117844de4145c.mp3","@pilot":"assets/english-3a/voice/4571ddb60521bf52.mp3","@plan":"assets/english-3a/voice/b241fc9c0c0dc85c.mp3","@plane":"assets/english-3a/voice/ba539341730df9c0.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@ready":"assets/english-3a/voice/fc91ad2fd64d584f.mp3","@red":"assets/english-3a/voice/9b9931fb6eeb18df.mp3","@relax":"assets/english-3a/voice/6b61514116b79672.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@robot":"assets/english-3a/voice/7ed04f4254700be6.mp3","@rope":"assets/english-3a/voice/434a091978778a5c.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","@run":"assets/english-3a/voice/bfda9217d008d898.mp3","@safety":"assets/english-3a/voice/619ec56d2068aa14.mp3","@scarf":"assets/english-3a/voice/671d76af8941c7de.mp3","@seldom":"assets/english-3a/voice/0332b58e9b3b528f.mp3","@sleep":"assets/english-3a/voice/1de73b40a143785b.mp3","@slow":"assets/english-3a/voice/df0d9a5ed1829206.mp3","@small":"assets/english-3a/voice/12f89d4b4bf6c8d8.mp3","@snow":"assets/english-3a/voice/57df46a08231adb3.mp3","@spring":"assets/english-3a/voice/f37db3e903dbe7df.mp3","@stay":"assets/english-3a/voice/4ed2985292ea587b.mp3","@strong":"assets/english-3a/voice/afe4b2e4169269f7.mp3","@study":"assets/english-3a/voice/956f19792df0c4e4.mp3","@summer":"assets/english-3a/voice/02b6cea21bd6c372.mp3","@sweet":"assets/english-3a/voice/02fa8e5628a7b17c.mp3","@swim":"assets/english-3a/voice/41268dbafce4d957.mp3","@teacher":"assets/english-3a/voice/6a30e200cf8eea5f.mp3","@thank":"assets/english-3a/voice/b1244033de938dc6.mp3","@ticket":"assets/english-3a/voice/aac6657f5507594d.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@tooth":"assets/english-3a/voice/bdcddd2af2eaefef.mp3","@train":"assets/english-3a/voice/f21b135dc5ab96b7.mp3","@travel":"assets/english-3a/voice/bba885f8785c8e2b.mp3","@umbrella":"assets/english-3a/voice/71c15a1463578ea9.mp3","@vegetable":"assets/english-3a/voice/bb65cc5bd1682168.mp3","@visit":"assets/english-3a/voice/9aa0efa44a3daed6.mp3","@wait":"assets/english-3a/voice/7943fd901316b4e8.mp3","@wake":"assets/english-3a/voice/57633c09dabe0df6.mp3","@wake up":"assets/english-3a/voice/c04c355c7f5c6138.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@wear":"assets/english-3a/voice/8b862b0c8f9a1884.mp3","@week":"assets/english-3a/voice/4905d3f0b621c274.mp3","@work":"assets/english-3a/voice/be2e5b7f159109fd.mp3","@writer":"assets/english-3a/voice/f52e210fbb18ea0e.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A boy ran into the road and fell down.":"assets/english-3a/voice/03058a35b3a5acde.mp3","A car may hit us. Always wait for the green light.":"assets/english-3a/voice/96863c08e0106db9.mp3","A healthy diet":"assets/english-3a/voice/774bda0237566051.mp3","A party":"assets/english-3a/voice/58102bf23becbb92.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","America":"assets/english-3a/voice/7b4d92995772c260.mp3","An interesting country":"assets/english-3a/voice/1847c4e07a052734.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you going to build robots one day?":"assets/english-3a/voice/631ebb1802f3e38d.mp3","Are you going to change your bad habits?":"assets/english-3a/voice/af1237c786e76294.mp3","Are you going to ride your bike in the rain?":"assets/english-3a/voice/584c58d1193c3026.mp3","Australia":"assets/english-3a/voice/6a27fdaa662dec31.mp3","Because the lion was kind to him before.":"assets/english-3a/voice/e49e07136d6faa4e.mp3","Building with blocks is my first step.":"assets/english-3a/voice/80f7448a8fb6a315.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","Canada":"assets/english-3a/voice/48e8fcd09822f1a7.mp3","Canada has a lot of snow.":"assets/english-3a/voice/2a2d2800bc01890d.mp3","China":"assets/english-3a/voice/c72d39521905d1ae.mp3","Climbing the mountain is tiring but fun.":"assets/english-3a/voice/e2f30e5390aa82fd.mp3","Could a small mouse save a big lion?":"assets/english-3a/voice/506b39e68ec23550.mp3","Dancing in boots is not easy.":"assets/english-3a/voice/a6a9256404c228c5.mp3","Dancing with friends is the best part.":"assets/english-3a/voice/65571a334297213a.mp3","Did you drink enough water yesterday?":"assets/english-3a/voice/a9bc24d4b2e3f8b7.mp3","Did you finish your homework on time?":"assets/english-3a/voice/823f91a782d3b6d0.mp3","Did you go camping last year?":"assets/english-3a/voice/3af39e61ca365699.mp3","Did you send the invitations yesterday?":"assets/english-3a/voice/6a754bb2244d5e9c.mp3","Did your uncle live in Canada before?":"assets/english-3a/voice/cbbc05937dedacd0.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Eating too much candy is bad for your teeth.":"assets/english-3a/voice/48277e2e9a2b28dc.mp3","England":"assets/english-3a/voice/37507219bf7d283b.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","Going to bed early is a good habit.":"assets/english-3a/voice/815ae221c0170cb2.mp3","Good habits":"assets/english-3a/voice/c299d8fcee6dc655.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","He caught it but let it go.":"assets/english-3a/voice/e56dc4733e719def.mp3","He wears a yellow helmet.":"assets/english-3a/voice/15a83a1e7facbc28.mp3","Hold your umbrella low and look up.":"assets/english-3a/voice/156d26540a69c366.mp3","How are you going to keep fit?":"assets/english-3a/voice/d9396a2771a63373.mp3","How will you get to Beijing?":"assets/english-3a/voice/4a32764f4320cbbc.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I agree. The music starts at seven.":"assets/english-3a/voice/291213d040c07cd2.mp3","I am going to brush my teeth twice a day.":"assets/english-3a/voice/b81022278570d77a.mp3","I am going to see kangaroos and the sea.":"assets/english-3a/voice/0d11b12da4fdeb75.mp3","I am going to shoot at that goal.":"assets/english-3a/voice/7cb284b4c01fc7af.mp3","I am going to swim at the beach.":"assets/english-3a/voice/06158f85c918862a.mp3","I am going to wear my red dress.":"assets/english-3a/voice/1ae706b8ee37bdf0.mp3","I am going to wear this party hat.":"assets/english-3a/voice/4dd164cb354d3da8.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I dreamed that I drove a train.":"assets/english-3a/voice/fb72d97d924cc3d6.mp3","I dreamed that I flew a big plane.":"assets/english-3a/voice/136360ca24f76d6c.mp3","I have rice, fish and vegetables.":"assets/english-3a/voice/cb68728c6a7a7321.mp3","I know. I seldom eat sweets now.":"assets/english-3a/voice/cd1e09477c1f2aa9.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I wake up at six every morning.":"assets/english-3a/voice/fa893f32534a607e.mp3","I want to be an engineer.":"assets/english-3a/voice/9d8e81f5f9c428e3.mp3","I will bring a scarf for you.":"assets/english-3a/voice/6a05536c38629ab8.mp3","I will design a robot for farmers.":"assets/english-3a/voice/e7b8cdacffdc7239.mp3","I will eat more fruit and run every day.":"assets/english-3a/voice/64d6f24686bddd59.mp3","I will help him at once.":"assets/english-3a/voice/adb41f7949e5a093.mp3","I would like to visit Australia.":"assets/english-3a/voice/35b8e804778ee4bf.mp3","I write my meals on the calendar.":"assets/english-3a/voice/406c90358761579b.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Many people speak this language.":"assets/english-3a/voice/382d17d527d4f7ff.mp3","My brother gets up late.":"assets/english-3a/voice/2b0ffbee2711a4ec.mp3","My sister hopes to be a nurse.":"assets/english-3a/voice/6fb6e285f8d9f89d.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I am going to take the bus today.":"assets/english-3a/voice/55e080cdcdf628c1.mp3","No, I only drank two glasses.":"assets/english-3a/voice/24cab010b47abb69.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Our art class drew the mouse.":"assets/english-3a/voice/725bf55cc2f5dbfe.mp3","Our dreams":"assets/english-3a/voice/c53fad7413fe9bb7.mp3","Playing football is my holiday plan.":"assets/english-3a/voice/ef3b4bc3b17d8a5e.mp3","Reading food labels is useful.":"assets/english-3a/voice/0cbdbfa8a75256ba.mp3","Road safety":"assets/english-3a/voice/a5d50c4301f518f1.mp3","Running on the road is very dangerous.":"assets/english-3a/voice/30b0c45b694d3d50.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","She likes milk for breakfast.":"assets/english-3a/voice/5a082f161863c71c.mp3","She wore a red dress last night.":"assets/english-3a/voice/2bf2080452f79ed8.mp3","Spring begins in September in Australia.":"assets/english-3a/voice/b21e525e580a00d0.mp3","Summer holiday plans":"assets/english-3a/voice/158e900101d8de6a.mp3","Sure, I will bring apple juice.":"assets/english-3a/voice/3471ac738b52ad09.mp3","The bear wakes up early every day.":"assets/english-3a/voice/0e9d37d864e03626.mp3","The clock says it is time to sleep.":"assets/english-3a/voice/e2dc1c8da51d3b00.mp3","The ducks crossed the road slowly.":"assets/english-3a/voice/3e86773662a91747.mp3","The forest is very quiet.":"assets/english-3a/voice/3c51bc3bc110b5e4.mp3","The hat is too big.":"assets/english-3a/voice/994a12ee831af7df.mp3","The lion and the mouse":"assets/english-3a/voice/67fa6825777a8857.mp3","The lion lives far away on this globe.":"assets/english-3a/voice/7beb8966ce2b8d35.mp3","The museum opens at nine.":"assets/english-3a/voice/b40dc3b95f23f11f.mp3","The panda will relax all summer.":"assets/english-3a/voice/c94dbcc73665878e.mp3","The rabbit eats a lot of vegetables.":"assets/english-3a/voice/4321652d2fa29de0.mp3","The road is slippery in the rain.":"assets/english-3a/voice/e0bd47345ff5c032.mp3","This book tells the fable.":"assets/english-3a/voice/d02d4b57cf6f8873.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This teddy bear knows all my dreams.":"assets/english-3a/voice/7ad659d5f60c86f3.mp3","Travelling in autumn is comfortable.":"assets/english-3a/voice/786000c9f5f2ef01.mp3","Travelling in autumn is very comfortable.":"assets/english-3a/voice/08cac119ab561762.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Turn off the lamp before ten.":"assets/english-3a/voice/7b1801b552689cc7.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","Wait for the green light in the sun.":"assets/english-3a/voice/5905777fbfb53451.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We had fish twice this week.":"assets/english-3a/voice/7d4d3c33f6849851.mp3","We made a snowman there last year.":"assets/english-3a/voice/b265f9547504bc11.mp3","We put music into the old story.":"assets/english-3a/voice/79fe5fa89eacacf0.mp3","We will play basketball every Friday.":"assets/english-3a/voice/2cef14e4e2097e35.mp3","We will take a train on the first of July.":"assets/english-3a/voice/c1e34d40503bcdf1.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are you going to do this summer?":"assets/english-3a/voice/ab65363d33c977fc.mp3","What are you going to see there?":"assets/english-3a/voice/716506028241c429.mp3","What are you going to wear to the party?":"assets/english-3a/voice/ae4db3aa83f9b7a5.mp3","What did the lion do to the mouse?":"assets/english-3a/voice/650dbc8086f60714.mp3","What did you dream about last night?":"assets/english-3a/voice/72ae55a723f86a18.mp3","What do you have for lunch?":"assets/english-3a/voice/48226f7c412b9123.mp3","What do you want to be in the future?":"assets/english-3a/voice/e445095315f03f41.mp3","What happened at the crossing yesterday?":"assets/english-3a/voice/edd9ceacefe22859.mp3","What time do you get up?":"assets/english-3a/voice/6277304b09649bcd.mp3","What will happen if we cross on a red light?":"assets/english-3a/voice/c085bda7334cadd8.mp3","What will you do for a friend in trouble?":"assets/english-3a/voice/e5e4b8d3fde225ae.mp3","Which country would you like to visit?":"assets/english-3a/voice/d398759766d2f607.mp3","Why did the mouse help the lion?":"assets/english-3a/voice/dba9164fe640a48e.mp3","Will you bring some drinks?":"assets/english-3a/voice/82fb03f1f1422bf8.mp3","Will you …? 用来问对方愿不愿意做某事。":"assets/english-3a/voice/d2e0b42e16f4f003.mp3","Working hard makes dreams come true.":"assets/english-3a/voice/73d2c87680af0668.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I finished it before dinner.":"assets/english-3a/voice/048c55176828195a.mp3","Yes, I gave them to ten guests.":"assets/english-3a/voice/ffce03250379a74c.mp3","Yes, I study maths every evening.":"assets/english-3a/voice/6393c14b33fe10f7.mp3","Yes, I will design a robot for farmers.":"assets/english-3a/voice/82db3f22b66c8a51.mp3","Yes, and I never stay up late.":"assets/english-3a/voice/8013c0f7ae127ef3.mp3","Yes, biting the rope was easy for him.":"assets/english-3a/voice/cc2c40bbaa02a919.mp3","Yes, he stayed there for three years.":"assets/english-3a/voice/ef75d6a8b68ca4ca.mp3","Yes, the weather there is cool and dry.":"assets/english-3a/voice/bac12d54fa88fc22.mp3","Yes, we should walk on the pavement.":"assets/english-3a/voice/bed49f76157a6f3f.mp3","Yes, we stayed there for a week.":"assets/english-3a/voice/d471d6380737d4f3.mp3","Yes, we will start early in the morning.":"assets/english-3a/voice/d1854f3982aaf5cc.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Z":"assets/english-3a/voice/8fa2b94d400ca5b0.mp3","a lot of":"assets/english-3a/voice/2ded6e947ac7622d.mp3","afraid":"assets/english-3a/voice/2d42ac6dc1cb4bf2.mp3","always":"assets/english-3a/voice/d4f85dfd7e23b765.mp3","art":"assets/english-3a/voice/739b22a7d88cb54d.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","bad":"assets/english-3a/voice/578acea8dac7091e.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","basketball":"assets/english-3a/voice/0414b3a7d7f28242.mp3","be going to 后面接动词原形，说将来的打算。":"assets/english-3a/voice/ad0df3d968f40016.mp3","be going to 后面接动词原形，说打算做的事。":"assets/english-3a/voice/88698312dbb54937.mp3","be going to 和 will 都用来说将来的打算。":"assets/english-3a/voice/1ceaaecbc15939a4.mp3","be going to 和 will 都说将来，后面都接动词原形。":"assets/english-3a/voice/fd676a73b3b085b2.mp3","be going to 用来说将来的打算。":"assets/english-3a/voice/36f64ebbb4566ba2.mp3","be going to 表示打算做的事。":"assets/english-3a/voice/e8eea45b89d3214e.mp3","be going to 表示打算，twice a day 是一天两次。":"assets/english-3a/voice/e7720dc9dadd7b51.mp3","beach":"assets/english-3a/voice/748b2f41e5dec909.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","bike":"assets/english-3a/voice/11a8930dfc2601c5.mp3","bite":"assets/english-3a/voice/9685b87a2b903045.mp3","blocks":"assets/english-3a/voice/9a3942a0eb550f7e.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","boots":"assets/english-3a/voice/9b0d2e6ed6ed8360.mp3","brave":"assets/english-3a/voice/d126f109df909b3f.mp3","bread":"assets/english-3a/voice/a1952d98685e4dc8.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","build":"assets/english-3a/voice/1ceada2a130ee697.mp3","but":"assets/english-3a/voice/eac9a375fe527f79.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","calendar":"assets/english-3a/voice/a13dbe0223639c9b.mp3","camp":"assets/english-3a/voice/181ed66ff1b56d38.mp3","candy":"assets/english-3a/voice/e7b7bfc08067ebdf.mp3","capital":"assets/english-3a/voice/bc94a01ff03c0932.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","catch":"assets/english-3a/voice/8498a498b3828770.mp3","climb":"assets/english-3a/voice/f54c2c0ef87cc251.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","come":"assets/english-3a/voice/565c23869e1ba6bc.mp3","come true":"assets/english-3a/voice/b0be83b4a8f9bc78.mp3","cool":"assets/english-3a/voice/97967275181cdd6e.mp3","country":"assets/english-3a/voice/2a076945c8d4d8e6.mp3","cross":"assets/english-3a/voice/2332cba6556fb203.mp3","crossing":"assets/english-3a/voice/76b6905a2f6191f4.mp3","dance":"assets/english-3a/voice/fe515c33e5dc8129.mp3","danger":"assets/english-3a/voice/e92869a7449e5cc1.mp3","design":"assets/english-3a/voice/e7d7d401fe70064e.mp3","diet":"assets/english-3a/voice/8daac3b89d376844.mp3","dinner":"assets/english-3a/voice/006552b6821206a7.mp3","doctor":"assets/english-3a/voice/f257984ac93969ee.mp3","dream":"assets/english-3a/voice/19570baad15ae6b6.mp3","dress":"assets/english-3a/voice/1f7931910a79682a.mp3","drink":"assets/english-3a/voice/537c0bcdc92852b2.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","engineer":"assets/english-3a/voice/37e25deae978580f.mp3","enough":"assets/english-3a/voice/a47e697fef7c233c.mp3","exciting":"assets/english-3a/voice/5e292613d42a9e46.mp3","famous":"assets/english-3a/voice/a06db7b1285c57ac.mp3","finish":"assets/english-3a/voice/cfe55b53e3080d48.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","flag":"assets/english-3a/voice/c56b0d2b53524c0b.mp3","fly":"assets/english-3a/voice/e5079528bdff0a68.mp3","football":"assets/english-3a/voice/c9af8301a2c5a127.mp3","forest":"assets/english-3a/voice/9a913b8ab84c35f4.mp3","free":"assets/english-3a/voice/8dc6987ec96dc4b6.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","fun":"assets/english-3a/voice/0a60b57c08fe2cca.mp3","future":"assets/english-3a/voice/c03f635cf80fb76b.mp3","game":"assets/english-3a/voice/f12239bd24616a06.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","go":"assets/english-3a/voice/4bad44851dbb7884.mp3","goal":"assets/english-3a/voice/f2e7dbd4781278c9.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","green":"assets/english-3a/voice/a0dcfcefdca8cb60.mp3","guest":"assets/english-3a/voice/2e4c3bad83299423.mp3","habit":"assets/english-3a/voice/6095a915504b2e78.mp3","hard":"assets/english-3a/voice/631c5e1ee2aecdd7.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","healthy":"assets/english-3a/voice/ebfc59326d5586a3.mp3","helmet":"assets/english-3a/voice/68c9b746e45768ed.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","holiday":"assets/english-3a/voice/bd8cb537ab7dbe89.mp3","homework":"assets/english-3a/voice/314be9c077421050.mp3","hope":"assets/english-3a/voice/017d30092b36c4fb.mp3","interesting":"assets/english-3a/voice/5c803504d8167f4f.mp3","invitation":"assets/english-3a/voice/46098a655d0c37ca.mp3","invite":"assets/english-3a/voice/3707438c5e924833.mp3","job":"assets/english-3a/voice/312ffbd84bc0f33c.mp3","kangaroo":"assets/english-3a/voice/7170f2217143c780.mp3","keep fit":"assets/english-3a/voice/b9c8d1a39cd1a2cc.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","language":"assets/english-3a/voice/a2330bdc6296fe13.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","laugh":"assets/english-3a/voice/a40a8476fe9eb57f.mp3","lazy":"assets/english-3a/voice/1b6edb5bd2d5fa48.mp3","let go":"assets/english-3a/voice/ea2c2afe59e85e16.mp3","light":"assets/english-3a/voice/671474052b515b0b.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","little":"assets/english-3a/voice/caf5102a36c02960.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","lunch":"assets/english-3a/voice/02736a74bc12cc6b.mp3","meal":"assets/english-3a/voice/e95a0c7ff3723623.mp3","meat":"assets/english-3a/voice/1a255c1bd23e3e41.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","mountain":"assets/english-3a/voice/8ed9a6ea190ba48d.mp3","mouse":"assets/english-3a/voice/0977b19852fb74f9.mp3","museum":"assets/english-3a/voice/bdc09d3d233840de.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","net":"assets/english-3a/voice/e40c0e0ad11e6397.mp3","never":"assets/english-3a/voice/6a91d3d01aab58a9.mp3","nine":"assets/english-3a/voice/b517f3f15ba2a6f2.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","often":"assets/english-3a/voice/b474d7ab0badd25e.mp3","on time":"assets/english-3a/voice/b1128c6f96d9b6d1.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","party":"assets/english-3a/voice/d3daf3f9ddab933b.mp3","pavement":"assets/english-3a/voice/1138938e7d5fb1fa.mp3","people":"assets/english-3a/voice/87e78a263da792bf.mp3","pilot":"assets/english-3a/voice/2bc87c231462491b.mp3","plan":"assets/english-3a/voice/d2fe9b6fa15a9527.mp3","plane":"assets/english-3a/voice/6c2f655a06ffc7af.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rain":"assets/english-3a/voice/e3f9d674612e5017.mp3","read":"assets/english-3a/voice/49683512b0a5fe38.mp3","ready":"assets/english-3a/voice/bd2dd62e5c5dc3ee.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","relax":"assets/english-3a/voice/295e365046d87f66.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","robot":"assets/english-3a/voice/9a7ca0ee9b5dd036.mp3","rope":"assets/english-3a/voice/730f10f75f995919.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","run":"assets/english-3a/voice/cdb5077b07b76afa.mp3","safety":"assets/english-3a/voice/615c5f04623f9214.mp3","scarf":"assets/english-3a/voice/b48bb64089773b40.mp3","seldom":"assets/english-3a/voice/ec5d2d5eb7b6c9cf.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","sleep":"assets/english-3a/voice/1c72c549d0a02aeb.mp3","slow":"assets/english-3a/voice/fe5cd98f01bb6c3d.mp3","small":"assets/english-3a/voice/af3b5a9fcd254e71.mp3","snow":"assets/english-3a/voice/44381099dd7f3a93.mp3","snowman":"assets/english-3a/voice/bc3b709138c1718d.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","stay":"assets/english-3a/voice/3073e7cfeae82e09.mp3","stop":"assets/english-3a/voice/7d073e8bfaad2692.mp3","strong":"assets/english-3a/voice/51a8f82ee77e707d.mp3","study":"assets/english-3a/voice/14a504105164eed5.mp3","summer":"assets/english-3a/voice/79c67b8d5bd70769.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sweet":"assets/english-3a/voice/53bd3a4806bfbdc0.mp3","swim":"assets/english-3a/voice/5d96008e6872fdfc.mp3","take":"assets/english-3a/voice/d47df19da26f4a8e.mp3","teacher":"assets/english-3a/voice/d95826adb6dcde9d.mp3","teddy bear":"assets/english-3a/voice/0e0c2112ed1f6154.mp3","thank":"assets/english-3a/voice/b79c3ced5623e565.mp3","ticket":"assets/english-3a/voice/c74132aa7abe65c7.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tooth":"assets/english-3a/voice/600bd67f081dddc9.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","travel":"assets/english-3a/voice/3cef79a4ddfd4038.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","use":"assets/english-3a/voice/84d7e703d01da664.mp3","vegetable":"assets/english-3a/voice/04f4feabb59540c2.mp3","village":"assets/english-3a/voice/9702e658c9741754.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","wait":"assets/english-3a/voice/aa262526315902c0.mp3","wake":"assets/english-3a/voice/87e9570443a3cc0b.mp3","wake up":"assets/english-3a/voice/1232b296c8c974f9.mp3","want to be 后面接职业，元音开头的词前面用 an。":"assets/english-3a/voice/cc585c3d1c0bc0ad.mp3","was 是 be 动词的过去式，before 指更早的时候。":"assets/english-3a/voice/07681aeeb37efa81.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","wear":"assets/english-3a/voice/aba86daf74beb171.mp3","week":"assets/english-3a/voice/fc52dc4d0b8003a5.mp3","will 后面接动词原形，表示将来要做的事。":"assets/english-3a/voice/a020d375cc002988.mp3","will 说将来会发生的事，may 表示“可能”。":"assets/english-3a/voice/88c6ed35e3475280.mp3","will 说将来怎么做，具体日期前面用 on。":"assets/english-3a/voice/7d739043335122ca.mp3","work":"assets/english-3a/voice/68209313b9d1b3fe.mp3","would like to 后面接动词原形，表示想做某事。":"assets/english-3a/voice/f42ccbf0da4e8671.mp3","writer":"assets/english-3a/voice/5e463f69a53c3abd.mp3","zero":"assets/english-3a/voice/83a92eebd8e05e23.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","做一张“十年后的我”卡片：画一个职业，写三句英文说你会做什么、现在要先做什么。":"assets/english-3a/voice/5661ad3e7d74490d.mp3","写一张一天的作息表，好习惯打勾、坏习惯打叉，再用一句 I am going to … 说打算改哪一条。":"assets/english-3a/voice/83fc945634ae7eb1.mp3","动名词 Climbing 作主语，will 说将来的安排。":"assets/english-3a/voice/1eed3bd293854aaf.mp3","动名词 Dancing 作主语，把这件事当成一个整体。":"assets/english-3a/voice/760f9067d74e6e3d.mp3","动名词 Travelling 在这里作主语。":"assets/english-3a/voice/00cd3ec8501588fb.mp3","动名词 biting 作主语，把一个动作当成一件事。":"assets/english-3a/voice/dc596a40f0462dd0.mp3","动名词短语 Going to bed early 在这里作主语。":"assets/english-3a/voice/9782c7c51163e437.mp3","动名词短语 Working hard 作主语，make … come true 是让……实现。":"assets/english-3a/voice/7f380ba2bfe1a73d.mp3","动名词短语作主语，seldom 表示“很少”。":"assets/english-3a/voice/a6b6ddd51b0c1827.mp3","动名词短语作主语，should 用来提建议。":"assets/english-3a/voice/91fc3f089457bcb9.mp3","把故事分成四步：吵醒、放走、被网住、咬断绳子。每一步用一句过去式说出来。":"assets/english-3a/voice/e3830a91a56f5124.mp3","挑一个国家，用四句英文介绍：在哪儿、首都是什么、那里的季节、你想看什么。":"assets/english-3a/voice/9100b1fcdc3fcda3.mp3","画一张雨天上学路线图，标出两个危险点，各写一句 We should … 的提醒。":"assets/english-3a/voice/8841e1c80c5ba6f5.mp3","给班级聚会写一张英文请柬：时间、地点、穿什么、带什么，四句话写清楚。":"assets/english-3a/voice/3a3996176d790d9d.mp3","给自己排一张暑假周计划表，每周写一件事，用 I am going to … 开头。":"assets/english-3a/voice/c3386cceedd80420.mp3","记三天的一日三餐，数一数吃了几种蔬菜和水果，再用英文写一条改进的建议。":"assets/english-3a/voice/e6216368c22b3480.mp3","说吃什么用 have，几样东西用 and 连起来。":"assets/english-3a/voice/b7d237984010396d.mp3","读 come 和 cool，舌根顶住上面再放开，只送出一股气。读 go 和 good，动作一样，但喉咙要振动。":"assets/english-3a/voice/b5ee0e764090adf6.mp3","读 football 和 fly，上牙轻碰下唇，只送气不出声。读 visit 和 village，口型一样，喉咙会振动。":"assets/english-3a/voice/ef6bb95144e7f016.mp3","读 late 和 take，嘴巴张开再收住，像在念字母 A。读 bad 和 habit，嘴巴张开就停住，声音短。":"assets/english-3a/voice/2896641cf76e0c5d.mp3","读 lion 和 nine，声音从大滑到小，拉得很长。读 big 和 little，嘴巴只张开一点，声音又短又轻。":"assets/english-3a/voice/6316170ba0ca426c.mp3","读 meal 和 meat，嘴角往两边拉开，声音长。读 egg 和 bread，嘴巴微微张开，声音短。":"assets/english-3a/voice/5bd9dec0901cd4cc.mp3","读 music 和 use，声音拉长，像在说“优”。读 fun 和 but，嘴巴放松，声音又短又闷。":"assets/english-3a/voice/244b8591c1b5c7c6.mp3","读 road 和 slow，嘴巴圆起来往外滑，声音拉长。读 stop 和 cross，嘴巴张开就收住，声音短。":"assets/english-3a/voice/b758628ead970ec4.mp3","读 spring 和 snow，舌尖靠近牙齿只送气，像小蛇吐信。读 zoo 和 zero，口型一样，但喉咙会振动，像小蜜蜂。":"assets/english-3a/voice/1e95954abd93584a.mp3","过去的事用过去式 finished，on time 是准时。":"assets/english-3a/voice/672fc21adf040986.mp3","过去的事用过去式，catch 变成 caught。":"assets/english-3a/voice/6d4504bcee8728a7.mp3","过去的事用过去式，drink 变成 drank。":"assets/english-3a/voice/069154760e546b6c.mp3","过去的事用过去式，fly 变成 flew。":"assets/english-3a/voice/65589a5a98434f41.mp3","过去的事用过去式，go 变 went，stay 变 stayed。":"assets/english-3a/voice/35ba6f8726fd5ec9.mp3","过去的事用过去式，run 变 ran，fall 变 fell。":"assets/english-3a/voice/6d03584c47cc2d15.mp3","过去的事用过去式，send 变 sent，give 变 gave。":"assets/english-3a/voice/4dc0e0c22c42250f.mp3","过去的事用过去式，stay 变成 stayed。":"assets/english-3a/voice/e7328accb0bc6362.mp3","问时间用 What time，回答具体时刻前面用 at。":"assets/english-3a/voice/a2d66cd7194a5e50.mp3"};
const packs=["assets/english-3a/listen-e37867451f09ef00.json","assets/english-3a/listen-85a19c17e3d8f8db.json","assets/english-3a/listen-ab96fbe0b4ff5d3a.json","assets/english-3a/listen-c4c3b33211bf318f.json","assets/english-3a/listen-d45d22468d5063de.json","assets/english-3a/listen-d48589ea2a47cacf.json","assets/english-3a/listen-69b8fbef34ad254e.json","assets/english-3a/listen-92884a2b2e113013.json"];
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
const journeyModes=[flight,memory,memory,floaters,post,pictures,floaters,memory,storm]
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
})({"map":"assets/english-3a/map-92bc03e12d58ccc1-night.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})