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
