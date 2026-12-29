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
const voices={"@Friday":"assets/english-3a/voice/1f4c5cfe29f227bc.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@afraid":"assets/english-3a/voice/49d5ca14453d54c1.mp3","@always":"assets/english-3a/voice/2e7dee6cc292457e.mp3","@angry":"assets/english-3a/voice/440046264a55ba83.mp3","@autumn":"assets/english-3a/voice/ef250eef021638be.mp3","@basketball":"assets/english-3a/voice/15c776565381ab35.mp3","@because":"assets/english-3a/voice/2be089628d1601a1.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","@beef":"assets/english-3a/voice/b365057b2ee83d8b.mp3","@better":"assets/english-3a/voice/f898e0e91279968f.mp3","@bird":"assets/english-3a/voice/f8382ea0d99ffa43.mp3","@blocks":"assets/english-3a/voice/5da4fc946f47032a.mp3","@bored":"assets/english-3a/voice/9e7918d01f183ff4.mp3","@both":"assets/english-3a/voice/45a0afdfd6f103fd.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","@brush":"assets/english-3a/voice/f7fa1716402959ac.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@calendar":"assets/english-3a/voice/87b550d950793ec3.mp3","@calm":"assets/english-3a/voice/9fe69c4a831fccde.mp3","@carrot":"assets/english-3a/voice/16babd20185fa131.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@clock":"assets/english-3a/voice/6aec7c333a9d5e74.mp3","@different":"assets/english-3a/voice/b12177abc7405d79.mp3","@dinner":"assets/english-3a/voice/104c5877a085cd7c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@enough":"assets/english-3a/voice/43a17da67a60049a.mp3","@excited":"assets/english-3a/voice/a88849e168048344.mp3","@exercise":"assets/english-3a/voice/2ffeb243e46c49f2.mp3","@feel":"assets/english-3a/voice/4fe8be9e0b7e522e.mp3","@feeling":"assets/english-3a/voice/275f79ea25b586c8.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","@food":"assets/english-3a/voice/d9b33fe31539000f.mp3","@football":"assets/english-3a/voice/3bb9f88201158ef3.mp3","@forest":"assets/english-3a/voice/0d42b38812184586.mp3","@free":"assets/english-3a/voice/d9b291f11dc2b0f6.mp3","@fresh":"assets/english-3a/voice/e1244f7fb06d6f3c.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","@goal":"assets/english-3a/voice/599d3b0540209843.mp3","@grow":"assets/english-3a/voice/56c760f93b223ebf.mp3","@habit":"assets/english-3a/voice/cabd1513065f5c32.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","@hard":"assets/english-3a/voice/8088799b253a4007.mp3","@healthy":"assets/english-3a/voice/2e14f4c35e66f780.mp3","@hobby":"assets/english-3a/voice/f8e5e4528ee072f9.mp3","@lamp":"assets/english-3a/voice/4e67a786c06cbe2f.mp3","@last":"assets/english-3a/voice/281e7d0bcce38afe.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@leaf":"assets/english-3a/voice/033986b213d7f0e9.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","@lose":"assets/english-3a/voice/413cf7907a0c7ca2.mp3","@lunch":"assets/english-3a/voice/e172cb55a76e7975.mp3","@match":"assets/english-3a/voice/9b3448c07153e52a.mp3","@meal":"assets/english-3a/voice/10a298fe2c37a777.mp3","@nature":"assets/english-3a/voice/9dfaa61c11233815.mp3","@never":"assets/english-3a/voice/7bb511c8a1e4e080.mp3","@noodles":"assets/english-3a/voice/1773a03c983f7297.mp3","@often":"assets/english-3a/voice/d650a6019f6d2204.mp3","@older":"assets/english-3a/voice/e4bcf374d2130ab2.mp3","@outgoing":"assets/english-3a/voice/1559f1fa9172610a.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@patient":"assets/english-3a/voice/42f323c31ea53c65.mp3","@plant":"assets/english-3a/voice/1d6669ffa81df5f8.mp3","@play":"assets/english-3a/voice/07164017364f6119.mp3","@practise":"assets/english-3a/voice/a7a8e6ab03858c6c.mp3","@protect":"assets/english-3a/voice/e8f25bf79d4f7107.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@rain":"assets/english-3a/voice/27d5d6fd64fc3cf3.mp3","@rice":"assets/english-3a/voice/883210e41be271a0.mp3","@river":"assets/english-3a/voice/e71f97194334bdb7.mp3","@robot":"assets/english-3a/voice/7ed04f4254700be6.mp3","@sad":"assets/english-3a/voice/ec4ca990b55e6d87.mp3","@salad":"assets/english-3a/voice/d436aba16b38f88f.mp3","@same":"assets/english-3a/voice/a9d0bbe0a7e2e1fa.mp3","@score":"assets/english-3a/voice/d0fd83d84849461b.mp3","@season":"assets/english-3a/voice/e567bd07cb3a1654.mp3","@seed":"assets/english-3a/voice/8a9daacf95b7abea.mp3","@shorter":"assets/english-3a/voice/14d9b8d4bdd64523.mp3","@sleep":"assets/english-3a/voice/1de73b40a143785b.mp3","@snow":"assets/english-3a/voice/57df46a08231adb3.mp3","@snowman":"assets/english-3a/voice/8d4f2fc28912e7fd.mp3","@sometimes":"assets/english-3a/voice/f7e3bf4fb7b31f6b.mp3","@soup":"assets/english-3a/voice/ec856e585f0ed86a.mp3","@spring":"assets/english-3a/voice/f37db3e903dbe7df.mp3","@stronger":"assets/english-3a/voice/744b8ccb6364c0cc.mp3","@study":"assets/english-3a/voice/956f19792df0c4e4.mp3","@sun":"assets/english-3a/voice/c78d29e6c6a1bec4.mp3","@taller":"assets/english-3a/voice/a023e43608cd10b5.mp3","@team":"assets/english-3a/voice/9fbccd58c312d121.mp3","@teeth":"assets/english-3a/voice/82c1eae665d2e285.mp3","@than":"assets/english-3a/voice/3620707df8ee643c.mp3","@tired":"assets/english-3a/voice/7b686ec48bdf965f.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@train":"assets/english-3a/voice/f21b135dc5ab96b7.mp3","@twice":"assets/english-3a/voice/3aefe4dfa94f6c47.mp3","@umbrella":"assets/english-3a/voice/71c15a1463578ea9.mp3","@usually":"assets/english-3a/voice/bd24583d3c75be91.mp3","@vegetable":"assets/english-3a/voice/bb65cc5bd1682168.mp3","@wake":"assets/english-3a/voice/57633c09dabe0df6.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@week":"assets/english-3a/voice/4905d3f0b621c274.mp3","@weekend":"assets/english-3a/voice/1ee7e86afd7c9bba.mp3","@win":"assets/english-3a/voice/0ed1f633efa09a4a.mp3","@work":"assets/english-3a/voice/be2e5b7f159109fd.mp3","@worried":"assets/english-3a/voice/7b3ccee19f82dd59.mp3","@younger":"assets/english-3a/voice/03eff5764013f4c9.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Ann is quiet, but Ben is outgoing.":"assets/english-3a/voice/c48195c6d2b93b7c.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you still angry?":"assets/english-3a/voice/8723a33fa38cc471.mp3","Because birds live there.":"assets/english-3a/voice/ff1bce786c46e90f.mp3","Because she lost her umbrella.":"assets/english-3a/voice/ab463d729118b49c.mp3","Because 后面接原因，说事实用一般现在时。":"assets/english-3a/voice/beacd4eb11125e48.mp3","Because 后面说原因，这里的事已经发生，动词用过去式。":"assets/english-3a/voice/5eb56f6007e054ce.mp3","Both are important to me.":"assets/english-3a/voice/6ba85f05e3ade378.mp3","Did you brush your teeth?":"assets/english-3a/voice/42e29fba6e04e738.mp3","Did you make a snowman last winter?":"assets/english-3a/voice/e7b80502d2a460fe.mp3","Did your team win the match?":"assets/english-3a/voice/a9352424777184eb.mp3","Different friends":"assets/english-3a/voice/400e57cb6923d261.mp3","Do you always sleep early?":"assets/english-3a/voice/8487ed81abdf3d02.mp3","Do you often play football?":"assets/english-3a/voice/1e34a99cd93ec000.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Enough sleep in this bed keeps me healthy.":"assets/english-3a/voice/4e350d25235721a1.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Food we eat":"assets/english-3a/voice/599b43944d060d28.mp3","Friday":"assets/english-3a/voice/24991803fe49ea49.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Healthy habits":"assets/english-3a/voice/4866c248e9d8c0ba.mp3","How are your friends different?":"assets/english-3a/voice/9aa7c31602a7e176.mp3","How do you feel today?":"assets/english-3a/voice/c8eb2df0b82a6e3f.mp3","How often do you eat vegetables?":"assets/english-3a/voice/2ad11b5854d1057e.mp3","How often do you exercise?":"assets/english-3a/voice/b2809e69b2ad2854.mp3","How often 问频率，回答可以说出具体次数。":"assets/english-3a/voice/2cb369638ada0bf9.mp3","I always turn off the lamp at nine.":"assets/english-3a/voice/0a8675f381d5f640.mp3","I ate noodles with my grandma.":"assets/english-3a/voice/13f070bb8fd137f7.mp3","I brushed my teeth before bed.":"assets/english-3a/voice/c20d1840bc78d25f.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I exercise almost every day.":"assets/english-3a/voice/123ec804a6beb9c2.mp3","I feel better after a walk.":"assets/english-3a/voice/1eabbc7a2653c3c0.mp3","I feel calm. The rain is soft.":"assets/english-3a/voice/ce00a0f3251e391c.mp3","I feel happy when the sun comes out.":"assets/english-3a/voice/3118b7d759473636.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I planted a seed last spring.":"assets/english-3a/voice/5273524f6166971d.mp3","I planted a small tree.":"assets/english-3a/voice/7134096ed8c66356.mp3","I read the menu before lunch.":"assets/english-3a/voice/01ad4bd0a422c4cb.mp3","I usually have rice and fish.":"assets/english-3a/voice/2e931341d7d230f0.mp3","I usually play football at the weekend.":"assets/english-3a/voice/450054389aef5dd3.mp3","I usually practise basketball.":"assets/english-3a/voice/950abb68c0d2b85c.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is Tom taller than you?":"assets/english-3a/voice/90045de86455224b.mp3","Is nine hours of sleep enough?":"assets/english-3a/voice/1ea32aec5b2f1d88.mp3","Is the air here fresher than in the city?":"assets/english-3a/voice/ddc51bf7594d8d2e.mp3","Is this robot older than the train?":"assets/english-3a/voice/f82955f4ddf77a6c.mp3","Is this soup better than that one?":"assets/english-3a/voice/d38dfaaa3d2752f6.mp3","Is work more important than play?":"assets/english-3a/voice/8bf3de480f30da7f.mp3","K":"assets/english-3a/voice/8afb01bffb2c0080.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","Last autumn the leaves turned yellow.":"assets/english-3a/voice/e54e6bde516ad2ba.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","My feelings":"assets/english-3a/voice/28967c3f44504444.mp3","My quiet friend likes this robot.":"assets/english-3a/voice/b5f7b70c78c9b4d6.mp3","My robot can run very fast.":"assets/english-3a/voice/30bc0dc825fc2611.mp3","N":"assets/english-3a/voice/5e0bdcbd4af1836d.mp3","Nature and us":"assets/english-3a/voice/c88b43e82bc570bd.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, but I never sleep after ten.":"assets/english-3a/voice/6c60d897a00185ff.mp3","No. I feel better now.":"assets/english-3a/voice/45c954a246a3ea9a.mp3","No. The train is older.":"assets/english-3a/voice/292b5e0d39dac1ba.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Our meal plan is on the calendar.":"assets/english-3a/voice/8e350f2c68513e23.mp3","She looks worried about her umbrella.":"assets/english-3a/voice/c2078c9138a5f6d5.mp3","She practises basketball after school.":"assets/english-3a/voice/5662501c12711dd7.mp3","The bear never sleeps late in spring.":"assets/english-3a/voice/0ff425f8c95d95c5.mp3","The clock says it is time for bed.":"assets/english-3a/voice/3548fe3ed16a75d9.mp3","The little duck looks excited today.":"assets/english-3a/voice/19a29250a31fe60a.mp3","The panda often plays with our team.":"assets/english-3a/voice/80ec2c61075dfeff.mp3","The rabbit eats fresh carrots every day.":"assets/english-3a/voice/2771d0fb4c5e8fcc.mp3","The snow is cleaner than in the city.":"assets/english-3a/voice/30243f417af04c66.mp3","The soft rain makes me calm.":"assets/english-3a/voice/b6bcd2161e3c68f5.mp3","The sun comes out again.":"assets/english-3a/voice/a80855bca54fbf00.mp3","The teddy bear is softer than the blocks.":"assets/english-3a/voice/6c5fffbc240f6878.mp3","They both like building blocks.":"assets/english-3a/voice/da527150e849a1cb.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This train is older than my robot.":"assets/english-3a/voice/267e2099384c0f10.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Twice a day, at lunch and dinner.":"assets/english-3a/voice/bdcf5648b5a897cf.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","We ate noodles on Friday.":"assets/english-3a/voice/acfa248f71f96588.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We eat fish twice a week.":"assets/english-3a/voice/2821cc2b3d47b6e6.mp3","We made a big snowman last winter.":"assets/english-3a/voice/948a19a47322f68d.mp3","We scored three goals last Friday.":"assets/english-3a/voice/e073d817dbe883cc.mp3","We scored three goals today.":"assets/english-3a/voice/7afe645477b001c4.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What did you do last spring?":"assets/english-3a/voice/49b18015f81ccfc6.mp3","What did you eat on Friday?":"assets/english-3a/voice/effbf7c94f800af7.mp3","What do they both like?":"assets/english-3a/voice/453b1cdd690aa713.mp3","What do you have for lunch?":"assets/english-3a/voice/48226f7c412b9123.mp3","What do you usually do after school?":"assets/english-3a/voice/73951f3ed5ebd1a8.mp3","Why do we protect the forest?":"assets/english-3a/voice/1d0c05c3f35513b1.mp3","Why is she worried?":"assets/english-3a/voice/e655e0cfdd323c9f.mp3","Work and play":"assets/english-3a/voice/8c0b67a7e9953a5a.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I brushed them before bed.":"assets/english-3a/voice/d281f332b51f39e3.mp3","Yes, I often play on Friday.":"assets/english-3a/voice/96bf2249783cba4a.mp3","Yes, it is fresher.":"assets/english-3a/voice/cde385e936b4fba0.mp3","Yes, much fresher.":"assets/english-3a/voice/dd2a5e33ee0cf8a9.mp3","Yes. Enough sleep makes us healthy.":"assets/english-3a/voice/c171b9aeb838d234.mp3","Yes. He is taller than me.":"assets/english-3a/voice/8e314f1dfb470fb7.mp3","Yes. I went to bed late.":"assets/english-3a/voice/433b22c2dced9ac7.mp3","Yes. We made a big one.":"assets/english-3a/voice/1943a0599bad295e.mp3","Yes. We scored three goals.":"assets/english-3a/voice/c6346dcecdceb517.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You look tired.":"assets/english-3a/voice/4d388ab2c3f02c4a.mp3","afraid":"assets/english-3a/voice/2d42ac6dc1cb4bf2.mp3","always":"assets/english-3a/voice/d4f85dfd7e23b765.mp3","angry":"assets/english-3a/voice/b36fbd033b5cd00c.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","basketball":"assets/english-3a/voice/0414b3a7d7f28242.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","because":"assets/english-3a/voice/e6753380e80eefd7.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","beef":"assets/english-3a/voice/77ae1e11001c0bf3.mp3","better":"assets/english-3a/voice/a06a1713c8c8a121.mp3","better 是 good 的比较级，表示“好一些”。":"assets/english-3a/voice/259cd1c6a0946d0a.mp3","bird":"assets/english-3a/voice/c2abf8fc836fb4ec.mp3","blocks":"assets/english-3a/voice/9a3942a0eb550f7e.mp3","bored":"assets/english-3a/voice/4e78e87eb9db1fc8.mp3","both":"assets/english-3a/voice/ba82dfd2877040c2.mp3","both 放在动词前面，表示“两个人都”。":"assets/english-3a/voice/f004dc00aed2386e.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","but 把两种相反的性格连起来。":"assets/english-3a/voice/c40f661f58235740.mp3","calendar":"assets/english-3a/voice/a13dbe0223639c9b.mp3","calm":"assets/english-3a/voice/416a148b5f9de11d.mp3","carrot":"assets/english-3a/voice/a3f28f3788dbc689.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","cute":"assets/english-3a/voice/322c3287be5c97e9.mp3","different":"assets/english-3a/voice/c834379e255795b9.mp3","dinner":"assets/english-3a/voice/006552b6821206a7.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","enough":"assets/english-3a/voice/a47e697fef7c233c.mp3","enough 放在名词前面，表示“足够的”。":"assets/english-3a/voice/0192407051a16e2e.mp3","excited":"assets/english-3a/voice/07cdf698856123c9.mp3","exercise":"assets/english-3a/voice/8303ca3fbffc4fe3.mp3","feel":"assets/english-3a/voice/1df506e0d9bb7a03.mp3","feel 后面直接接形容词，不用再加 be。":"assets/english-3a/voice/107a51f60c3213c1.mp3","feeling":"assets/english-3a/voice/125282c87f7b7a3d.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","food":"assets/english-3a/voice/e37e89bf6b2b1505.mp3","football":"assets/english-3a/voice/c9af8301a2c5a127.mp3","forest":"assets/english-3a/voice/9a913b8ab84c35f4.mp3","free":"assets/english-3a/voice/8dc6987ec96dc4b6.mp3","fresh":"assets/english-3a/voice/50f5241bb3403bc8.mp3","fresher 是 fresh 的比较级。":"assets/english-3a/voice/51e193fae7bd6223.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","fun":"assets/english-3a/voice/0a60b57c08fe2cca.mp3","game":"assets/english-3a/voice/f12239bd24616a06.mp3","goal":"assets/english-3a/voice/f2e7dbd4781278c9.mp3","grow":"assets/english-3a/voice/369757475e29e32e.mp3","habit":"assets/english-3a/voice/6095a915504b2e78.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","hard":"assets/english-3a/voice/631c5e1ee2aecdd7.mp3","healthy":"assets/english-3a/voice/ebfc59326d5586a3.mp3","hobby":"assets/english-3a/voice/52ce14758b37adb1.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","kick":"assets/english-3a/voice/55cc63a2824fa624.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","last":"assets/english-3a/voice/45ff7f84a3a84b98.mp3","last spring 是过去的时间，动词要用过去式。":"assets/english-3a/voice/8816f1282b96222c.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","leaf":"assets/english-3a/voice/74aae224e9f77377.mp3","lemon":"assets/english-3a/voice/33f6ac2ad64dd90e.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","look 后面接形容词，表示“看起来”。":"assets/english-3a/voice/12e85113d6613838.mp3","lose":"assets/english-3a/voice/fb87177618fcf6bd.mp3","lunch":"assets/english-3a/voice/02736a74bc12cc6b.mp3","make 的过去式是 made。":"assets/english-3a/voice/7f89dfb4f5c72598.mp3","match":"assets/english-3a/voice/8cec59f77517e7c1.mp3","meal":"assets/english-3a/voice/e95a0c7ff3723623.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","more":"assets/english-3a/voice/2e56e1ed25206128.mp3","much 放在比较级前面，表示“……得多”。":"assets/english-3a/voice/0807af5ac064e916.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","nature":"assets/english-3a/voice/2f84e4ea5b5f74e1.mp3","nest":"assets/english-3a/voice/f5e40e71cc350076.mp3","never":"assets/english-3a/voice/6a91d3d01aab58a9.mp3","never 表示“从不”，放在动词前面。":"assets/english-3a/voice/6814586d07c1b91a.mp3","nice":"assets/english-3a/voice/3f7eaa17aee4ac10.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","noodles":"assets/english-3a/voice/c94f789ebfba2de5.mp3","often":"assets/english-3a/voice/b474d7ab0badd25e.mp3","often 表示“经常”，也放在动词前面。":"assets/english-3a/voice/0c8efc3575ea5eac.mp3","older":"assets/english-3a/voice/d1101c5e55647058.mp3","outgoing":"assets/english-3a/voice/5070fae0bc9d0a9a.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","patient":"assets/english-3a/voice/7e2fe3c954a1a691.mp3","plant":"assets/english-3a/voice/b67d0da7d38a52e7.mp3","play":"assets/english-3a/voice/ac6d2bef1d64a81d.mp3","practise":"assets/english-3a/voice/d7ab1bc31cfe4038.mp3","protect":"assets/english-3a/voice/3e54a445d9369bae.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rain":"assets/english-3a/voice/e3f9d674612e5017.mp3","read":"assets/english-3a/voice/49683512b0a5fe38.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","rice":"assets/english-3a/voice/92d06baee64dcf69.mp3","river":"assets/english-3a/voice/9c144067a1b6f996.mp3","robot":"assets/english-3a/voice/9a7ca0ee9b5dd036.mp3","sad":"assets/english-3a/voice/28a154e80f116a96.mp3","salad":"assets/english-3a/voice/fcc0568cf726fd0e.mp3","same":"assets/english-3a/voice/8bd28786fcfcc6d3.mp3","score":"assets/english-3a/voice/5f72794cc63435e3.mp3","season":"assets/english-3a/voice/899c6b9ee70c6fbc.mp3","seed":"assets/english-3a/voice/8846c246db1ca617.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","shorter":"assets/english-3a/voice/365e91f589cc8b55.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","sleep":"assets/english-3a/voice/1c72c549d0a02aeb.mp3","snow":"assets/english-3a/voice/44381099dd7f3a93.mp3","snowman":"assets/english-3a/voice/bc3b709138c1718d.mp3","sock":"assets/english-3a/voice/954168ccb1d16494.mp3","sometimes":"assets/english-3a/voice/dbba6a36188aefcf.mp3","soup":"assets/english-3a/voice/f5ca6118c7d094c6.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","stronger":"assets/english-3a/voice/d55717df9e891055.mp3","study":"assets/english-3a/voice/14a504105164eed5.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","taller":"assets/english-3a/voice/417cd96a9dc2074e.mp3","team":"assets/english-3a/voice/016b27bbb3fbf54a.mp3","teddy bear":"assets/english-3a/voice/0e0c2112ed1f6154.mp3","teeth":"assets/english-3a/voice/4025da1315752d3b.mp3","than":"assets/english-3a/voice/5769bf9481597be8.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tired":"assets/english-3a/voice/a0f4eeca28c69158.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","twice":"assets/english-3a/voice/2ac4877f83c81345.mp3","twice a day 表示“一天两次”。":"assets/english-3a/voice/035941dfa8a2c580.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","usually":"assets/english-3a/voice/ee376c5d94ef3dc0.mp3","usually 放在动词前面，表示“通常”。":"assets/english-3a/voice/4104143a97ed1b1b.mp3","usually 表示“通常”，放在动词前面。":"assets/english-3a/voice/8166cb6780be4b27.mp3","vegetable":"assets/english-3a/voice/04f4feabb59540c2.mp3","wake":"assets/english-3a/voice/87e9570443a3cc0b.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","week":"assets/english-3a/voice/fc52dc4d0b8003a5.mp3","weekend":"assets/english-3a/voice/865ead3e97cf6de1.mp3","win":"assets/english-3a/voice/277e28fc734ff0c0.mp3","work":"assets/english-3a/voice/68209313b9d1b3fe.mp3","worried":"assets/english-3a/voice/301ce848f7aa6d40.mp3","younger":"assets/english-3a/voice/b2fa2a7dbb415194.mp3","去楼下找三样大自然里的东西，用 Last spring I saw … 写一句过去的事。":"assets/english-3a/voice/62a83a059e066ac9.mp3","找两位朋友比一比，用 A is taller than B. 和 They are both … 各说一句。":"assets/english-3a/voice/31d3321641aa2a67.mp3","比较东西也用形容词加 er。":"assets/english-3a/voice/bdfa67506da12c7b.mp3","比较两个人用形容词加 er，后面跟 than。":"assets/english-3a/voice/a36ea992b5f12e93.mp3","画三张表情卡，用 I feel … because … 各说一句，再问同桌一句 How do you feel?":"assets/english-3a/voice/c3541e5a9aa8b191.mp3","给一周排一张菜单，用 We have … on Monday. 说三天，再数数一周吃几次蔬菜。":"assets/english-3a/voice/8c5937e265dd250e.mp3","给自己列五个习惯，在每条前面写上 always、often 或 never，再说给同桌听。":"assets/english-3a/voice/e1a1b4b2c278d352.mp3","记一记一周里学习和运动各花了多久，用 I usually … after school. 说一句。":"assets/english-3a/voice/ac7022e8efb2241f.mp3","说过去吃过什么，eat 要变成 ate。":"assets/english-3a/voice/e8b19768d428a518.mp3","读 bored 和 more，嘴巴收圆，声音往后拖得很长。读 hot 和 sock，嘴巴张开，声音短促。":"assets/english-3a/voice/09be6203615f7787.mp3","读 cute 和 music，声音拉得长，像在喊“优”。读 cup 和 fun，嘴巴放松，声音又短又闷。":"assets/english-3a/voice/a351eb37e3128d4b.mp3","读 goal 和 game，舌根抬起来，喉咙会振动。读 kick 和 keep，位置一样，只送气，喉咙不抖。":"assets/english-3a/voice/a7d495b335f8c15e.mp3","读 late 和 wake，声音滑一下，像在说字母 A。读 habit 和 apple，嘴巴张开就收住，声音很短。":"assets/english-3a/voice/8f4ca1f7bd0be4c3.mp3","读 noodles 和 nice，气从鼻子里出来，捏住鼻子就发不出声。读 lunch 和 lemon，舌尖顶住上牙床，气从舌头两边走。":"assets/english-3a/voice/141ab87c2b11da6a.mp3","读 seed 和 tree，两个 e 连在一起，声音拉得长。读 red 和 nest，声音又短又轻，一下就收住。":"assets/english-3a/voice/a298517e87d5e4aa.mp3","长一点的形容词用 more … than 来比较。":"assets/english-3a/voice/4cdf683752d837b7.mp3","问做过没有用 Did，回答时动词加 ed。":"assets/english-3a/voice/fa0f20b69498c7c9.mp3","问过去的事用 Did，回答时动词用过去式。":"assets/english-3a/voice/b773370c7f91f425.mp3"};
const packs=["assets/english-3a/listen-d7caf1f0718a3518.json","assets/english-3a/listen-0ffb3c97e06fd267.json","assets/english-3a/listen-b7b69a3ededfd8b9.json","assets/english-3a/listen-4d8932bd0e461965.json","assets/english-3a/listen-754decac44243478.json","assets/english-3a/listen-c4c72c33e38e384b.json"];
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
const journeyModes=[memory,floaters,flight,post,pictures,pictures,storm]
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
})({"map":"assets/english-3a/map-92bc03e12d58ccc1-nebula.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})