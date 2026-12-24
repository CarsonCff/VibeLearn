// 人教版 PEP（三年级起点，2024 新版）五年级上册 · 英语星河高塔
// 单元名依据新版目录：Different friends / My feelings / Work and play /
// Healthy habits / Food we eat / Nature and us
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['玩具工坊','Different friends','各不相同的朋友',
 'friend朋友 different不同的 same相同的 taller更高的 shorter更矮的 stronger更强壮的 older年长些的 younger年幼些的 quiet安静的 outgoing外向的 patient有耐心的 hobby爱好 robot机器人 train火车 blocks积木 both两者都 than比 together一起',
 'u:cute可爱的 u:music音乐 u:cup杯子 u:fun有趣的','读 cute 和 music，声音拉得长，像在喊“优”。读 cup 和 fun，嘴巴放松，声音又短又闷。',
 '找两位朋友比一比，用 A is taller than B. 和 They are both … 各说一句。',
 ['Is Tom taller than you?','汤姆比你高吗？','Yes. He is taller than me.','是的，他比我高。','比较两个人用形容词加 er，后面跟 than。'],
 ['How are your friends different?','你的朋友有什么不一样？','Ann is quiet, but Ben is outgoing.','安很安静，本却很外向。','but 把两种相反的性格连起来。'],
 ['What do they both like?','他们俩都喜欢什么？','They both like building blocks.','他们都喜欢搭积木。','both 放在动词前面，表示“两个人都”。'],
 ['Is this robot older than the train?','这个机器人比火车旧吗？','No. The train is older.','不，火车更旧。','比较东西也用形容词加 er。'],
 'My robot can run very fast.'],

 ['气象灯塔','My feelings','说说我的心情',
 'feeling感受 feel感觉 happy开心的 sad难过的 angry生气的 afraid害怕的 excited兴奋的 bored无聊的 tired累的 worried担心的 calm平静的 proud自豪的 look看起来 sun太阳 rain雨 umbrella雨伞 because因为 better好一些',
 'o:bored无聊的 o:more更多 o:hot热的 o:sock袜子','读 bored 和 more，嘴巴收圆，声音往后拖得很长。读 hot 和 sock，嘴巴张开，声音短促。',
 '画三张表情卡，用 I feel … because … 各说一句，再问同桌一句 How do you feel?',
 ['How do you feel today?','你今天感觉怎么样？','I feel calm. The rain is soft.','很平静，雨很轻柔。','feel 后面直接接形容词，不用再加 be。'],
 ['You look tired.','你看起来很累。','Yes. I went to bed late.','是的，我昨晚睡得晚。','look 后面接形容词，表示“看起来”。'],
 ['Why is she worried?','她为什么担心？','Because she lost her umbrella.','因为她丢了伞。','Because 后面说原因，这里的事已经发生，动词用过去式。'],
 ['Are you still angry?','你还在生气吗？','No. I feel better now.','不了，我现在好多了。','better 是 good 的比较级，表示“好一些”。'],
 'The sun comes out again.'],

 ['活力球场','Work and play','学习也要会玩',
 'work学习 play玩 study功课 practise练习 football足球 basketball篮球 goal球门 team队 match比赛 win赢 lose输 score得分 busy忙的 free空闲的 weekend周末 often经常 usually通常 hard努力地',
 'g:goal球门 g:game比赛 k:kick踢 k:keep保持','读 goal 和 game，舌根抬起来，喉咙会振动。读 kick 和 keep，位置一样，只送气，喉咙不抖。',
 '记一记一周里学习和运动各花了多久，用 I usually … after school. 说一句。',
 ['What do you usually do after school?','放学后你通常做什么？','I usually practise basketball.','我通常练篮球。','usually 放在动词前面，表示“通常”。'],
 ['Do you often play football?','你经常踢足球吗？','Yes, I often play on Friday.','是的，我经常星期五踢。','often 表示“经常”，也放在动词前面。'],
 ['Did your team win the match?','你们队赢了比赛吗？','Yes. We scored three goals.','赢了，我们进了三个球。','问过去的事用 Did，回答时动词用过去式。'],
 ['Is work more important than play?','学习比玩更重要吗？','Both are important to me.','对我来说两样都重要。','长一点的形容词用 more … than 来比较。'],
 'I feel better after a walk.'],

 ['时钟小镇','Healthy habits','养成好习惯',
 'habit习惯 healthy健康的 always总是 usually通常 often经常 sometimes有时 never从不 early早地 late晚地 sleep睡觉 wake醒来 exercise锻炼 brush刷 teeth牙齿 clock钟 bed床 lamp灯 enough足够的',
 'a:late晚地 a:wake醒来 a:habit习惯 a:apple苹果','读 late 和 wake，声音滑一下，像在说字母 A。读 habit 和 apple，嘴巴张开就收住，声音很短。',
 '给自己列五个习惯，在每条前面写上 always、often 或 never，再说给同桌听。',
 ['How often do you exercise?','你多久锻炼一次？','I exercise almost every day.','我几乎每天都锻炼。','How often 问频率，回答可以说出具体次数。'],
 ['Do you always sleep early?','你总是早睡吗？','No, but I never sleep after ten.','不总是，但我从不过十点才睡。','never 表示“从不”，放在动词前面。'],
 ['Is nine hours of sleep enough?','九个小时的睡眠够吗？','Yes. Enough sleep makes us healthy.','够了，睡够觉才健康。','enough 放在名词前面，表示“足够的”。'],
 ['Did you brush your teeth?','你刷牙了吗？','Yes, I brushed them before bed.','刷了，睡觉前刷的。','问做过没有用 Did，回答时动词加 ed。'],
 'We scored three goals today.'],

 ['七彩日历','Food we eat','我们吃的食物',
 'food食物 meal一餐 breakfast早餐 lunch午餐 dinner晚餐 rice米饭 noodles面条 fish鱼 beef牛肉 soup汤 salad沙拉 vegetable蔬菜 carrot胡萝卜 calendar日历 week星期 Friday星期五 twice两次 fresh新鲜的',
 'n:noodles面条 n:nice好的 l:lunch午餐 l:lemon柠檬','读 noodles 和 nice，气从鼻子里出来，捏住鼻子就发不出声。读 lunch 和 lemon，舌尖顶住上牙床，气从舌头两边走。',
 '给一周排一张菜单，用 We have … on Monday. 说三天，再数数一周吃几次蔬菜。',
 ['What do you have for lunch?','你午饭吃什么？','I usually have rice and fish.','我通常吃米饭和鱼。','usually 表示“通常”，放在动词前面。'],
 ['How often do you eat vegetables?','你多久吃一次蔬菜？','Twice a day, at lunch and dinner.','一天两次，午饭和晚饭。','twice a day 表示“一天两次”。'],
 ['Is this soup better than that one?','这个汤比那个好喝吗？','Yes, it is fresher.','是的，这个更新鲜。','fresher 是 fresh 的比较级。'],
 ['What did you eat on Friday?','你星期五吃了什么？','I ate noodles with my grandma.','我和奶奶吃了面条。','说过去吃过什么，eat 要变成 ate。'],
 'I brushed my teeth before bed.'],

 ['四季花园','Nature and us','大自然和我们',
 'nature大自然 season季节 spring春天 autumn秋天 snow雪 snowman雪人 leaf叶子 river河 forest森林 bird鸟 plant种 seed种子 grow生长 protect保护 clean干净的 fresh新鲜的 water浇水 last上一个',
 'e:seed种子 e:tree树 e:red红色的 e:nest鸟窝','读 seed 和 tree，两个 e 连在一起，声音拉得长。读 red 和 nest，声音又短又轻，一下就收住。',
 '去楼下找三样大自然里的东西，用 Last spring I saw … 写一句过去的事。',
 ['What did you do last spring?','去年春天你做了什么？','I planted a small tree.','我种了一棵小树。','last spring 是过去的时间，动词要用过去式。'],
 ['Why do we protect the forest?','我们为什么要保护森林？','Because birds live there.','因为鸟儿住在那里。','Because 后面接原因，说事实用一般现在时。'],
 ['Is the air here fresher than in the city?','这里的空气比城里新鲜吗？','Yes, much fresher.','是的，新鲜多了。','much 放在比较级前面，表示“……得多”。'],
 ['Did you make a snowman last winter?','去年冬天你堆雪人了吗？','Yes. We made a big one.','堆了，堆了一个大的。','make 的过去式是 made。'],
 'We ate noodles on Friday.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['朋友大不同','比较两个人用形容词加 er 再加 than：He is taller than me.','both 表示“两个都”，放在动词前面。','挑两位朋友，各写三句比一比，读给他们听。'],
 ['心情晴雨表','feel 和 look 后面直接接形容词：I feel calm. You look tired.','说原因用 because，说好转用 better。','做一张心情表，每天贴一个表情，配上一句英文。'],
 ['学习和运动','频率副词 always、usually、often、sometimes、never 都放在动词前面。','问过去的事用 Did，回答时动词用过去式。','记一周的运动时间，用英文写出你最常做的那一项。'],
 ['好习惯打卡','问频率用 How often，回答可以说 twice a week。','“足够的”用 enough，放在名词前面：enough sleep。','做一张五格打卡表，每条习惯前面写一个频率副词。'],
 ['一周的餐盘','说次数用 once、twice、three times，后面加 a day 或 a week。','短形容词的比较级加 er：fresher、sweeter。','给一周排一张菜单，用英文写出每天的主菜。'],
 ['我们和大自然','说过去的事，规则动词加 ed，make 变 made，see 变 saw。','比较级前面加 much，表示“……得多”。','在小区里找三样植物，用过去式写下你看到的变化。']
]

;[
 [
 ['听线索比一比','Ann is 140 cm and Ben is 150 cm.',['Ben is taller than Ann.','Ann is taller than Ben.','They are the same.'],'150 比 140 大，本更高。'],
 ['比较两个人的身高','He is ___ than me.','taller','tall','more tall','短形容词的比较级加 er。'],
 ['连接相反的性格','Ann is quiet, ___ Ben is outgoing.','but','so','because','前后意思相反用 but。'],
 ['说两个人都喜欢','They ___ like building blocks.','both','all of','each','两个人都喜欢用 both。'],
 ['找出 u 读长音的词','声音拉得长','music','cup','fun','music 里的 u 读长音。']
 ],[
 ['听线索猜心情','She is smiling and jumping after the good news.',['excited','bored','afraid'],'又笑又跳，是兴奋。'],
 ['说出自己的感受','I ___ calm today.','feel','feels','am feel','feel 后面直接接形容词。'],
 ['说别人看起来怎样','You ___ tired.','look','looks','looking','主语是 You，动词用原形 look。'],
 ['说明担心的原因','She is worried ___ she lost her umbrella.','because','so that','why','说原因用 because。'],
 ['找出声音拖得长的词','嘴巴要收圆','more','hot','sock','more 里的 o 要拖长。']
 ],[
 ['听线索看频率','He plays basketball on Monday, Wednesday and Friday.',['often','never','sometimes'],'一周三次，算是经常。'],
 ['说通常做的事','I ___ practise basketball after school.','usually','usual','am usually','频率副词放在动词前面。'],
 ['问过去发生的事','___ your team win the match?','Did','Does','Do','问过去的事用 Did。'],
 ['说进了三个球','We ___ three goals.','scored','score','scores','说过去的事，动词用过去式。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','goal','kick','keep','goal 开头的 g 喉咙会振动。']
 ],[
 ['听线索选习惯','She turns off the lamp at nine and wakes up at six.',['早睡早起','熬夜看书','中午才起床'],'九点关灯、六点起床，就是早睡早起。'],
 ['表示从不','I ___ sleep after ten.','never','not never','no','“从不”用 never。'],
 ['询问频率','How ___ do you exercise?','often','many','long','问多久一次用 How often。'],
 ['说睡前刷过牙','I ___ my teeth before bed.','brushed','brush','brushing','说过去做的事，动词加 ed。'],
 ['找出 a 读字母名的词','声音要滑一下','wake','habit','apple','wake 里的 a 读字母 A 的音。']
 ],[
 ['听线索排菜单','She eats fish on Monday and on Thursday.',['一周吃两次鱼','一周吃一次鱼','从来不吃鱼'],'周一和周四，一共两次。'],
 ['说一天两次','I eat vegetables ___ a day.','twice','two time','second','“两次”用 twice。'],
 ['比较哪个更新鲜','This soup is ___ than that one.','fresher','fresh','more fresher','短形容词的比较级加 er。'],
 ['说星期五吃过面条','I ___ noodles on Friday.','ate','eat','eated','eat 的过去式是 ate。'],
 ['找出气从鼻子出来的词','捏住鼻子试一试','noodles','lunch','lemon','noodles 开头的 n 气从鼻子出来。']
 ],[
 ['听线索猜季节','The leaves turn yellow and the air gets cool.',['autumn','spring','summer'],'叶子变黄、天气转凉，是秋天。'],
 ['说去年春天种了树','I ___ a small tree last spring.','planted','plant','plants','说过去的事，规则动词加 ed。'],
 ['说新鲜得多','The air is ___ fresher here.','much','very','more','比较级前面用 much 表示“……得多”。'],
 ['说堆过一个雪人','We ___ a big snowman.','made','make','maked','make 的过去式是 made。'],
 ['找出两个 e 连在一起的词','声音拉得长','seed','red','nest','seed 里的 ee 读长音。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'nebula',
 title:'英语星河高塔', grade:'五年级上册', icon:'🌠', key:'english-pep5a-1',
 blurb:'不一样的朋友、说得出的心情、好习惯和好食物。登上星河高塔，比一比、说一说。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-92bc03e12d58ccc1.webp',
 titles:['朋友翻翻乐','心情热气球','运动飞行队','作息小邮差','饮食猜猜看','自然看图猜'],
 rooms:[1,0,3,2,0,3,1],
 modes:['memory','floaters','flight','post','pictures','pictures','storm']
}
// 用云端王国那张图的六格，热点都是画面里真实画着的东西。
const landmarks=[
[0,436,[108,658,'train','火车','This train is older than my robot.','这列火车比我的机器人旧。'],[181,580,'teddy bear','玩具熊','The teddy bear is softer than the blocks.','玩具熊比积木软。'],[294,573,'robot','机器人','My quiet friend likes this robot.','我那位安静的朋友喜欢这个机器人。'],[329,696,'blocks','积木','They both like building blocks.','他们俩都喜欢搭积木。']],
[393,436,[525,533,'sun','太阳','I feel happy when the sun comes out.','太阳出来我就开心。'],[544,666,'rain','雨','The soft rain makes me calm.','细雨让我很平静。'],[695,606,'umbrella','雨伞','She looks worried about her umbrella.','她看起来在为伞担心。'],[652,724,'duck','鸭子','The little duck looks excited today.','小鸭子今天看起来很兴奋。']],
[1212,40,[1372,184,'panda','熊猫','The panda often plays with our team.','熊猫经常和我们队一起玩。'],[1506,150,'goal','球门','We scored three goals last Friday.','上周五我们进了三个球。'],[1419,278,'football','足球','I usually play football at the weekend.','我通常周末踢足球。'],[1555,282,'basketball','篮球','She practises basketball after school.','她放学后练篮球。']],
[393,40,[518,181,'clock','钟','The clock says it is time for bed.','钟表示该睡觉了。'],[614,260,'lamp','灯','I always turn off the lamp at nine.','我总是九点关灯。'],[681,177,'bear','熊','The bear never sleeps late in spring.','这只熊春天从不睡懒觉。'],[742,261,'bed','床','Enough sleep in this bed keeps me healthy.','在这张床上睡够觉让我很健康。']],
[824,40,[930,231,'rabbit','兔子','The rabbit eats fresh carrots every day.','兔子每天吃新鲜胡萝卜。'],[1035,152,'calendar','日历','Our meal plan is on the calendar.','我们的菜单贴在日历上。'],[1125,236,'week','星期','We eat fish twice a week.','我们一周吃两次鱼。'],[978,298,'read','阅读','I read the menu before lunch.','午饭前我读了一遍菜单。']],
[824,436,[901,569,'autumn','秋天','Last autumn the leaves turned yellow.','去年秋天叶子变黄了。'],[1033,573,'snow','雪','The snow is cleaner than in the city.','这里的雪比城里干净。'],[1092,667,'snowman','雪人','We made a big snowman last winter.','去年冬天我们堆了个大雪人。'],[1168,571,'spring','春天','I planted a seed last spring.','去年春天我种下一颗种子。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
