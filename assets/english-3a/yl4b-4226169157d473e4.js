// 译林版（2022 年版课标修订）四年级下册 · 英语春日校园
// 单元名依据 2026 新修订版目录：We're friends / Helping others at school / Road safety /
// Caring about others / Eating out / Jobs / Doing chores at home / In the kitchen
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['友谊操场','We\u2019re friends','和同伴好好相处',
 'friend朋友 together一起 kind友善的 share分享 play玩 wait等待 turn轮到某人 fair公平的 sorry对不起 smile微笑 join加入 team小队 welcome欢迎 again再一次 never从不 always总是 never_mind没关系 of_course当然',
 'a:cake蛋糕 a:name名字 a:cat猫 a:hat帽子','先读 cake 和 name，嘴巴张开再收，像在说字母 A。再读 cat 和 hat，嘴巴张开就停住，声音短而干脆。',
 '轮流玩滑梯时，排在后面的人可以说 It\u2019s your turn. 让一让，再一起说 Let\u2019s play together!',
 ['Can I play with you?','我能和你们一起玩吗？','Of course! Join us.','当然可以！加入我们吧。','想加入游戏，用 Can I 开头问得更礼貌。回答时用 Of course 显得热情。'],
 ['Whose turn is it?','轮到谁了？','It\u2019s your turn.','轮到你了。','turn 在这里是“轮到的机会”。轮到我说 It\u2019s my turn.'],
 ['I\u2019m sorry. I broke your ruler.','对不起，我弄坏了你的尺子。','Never mind. We can share mine.','没关系，我们可以合用我的。','道歉说 I\u2019m sorry，原谅对方说 Never mind. 两句都很短，要说清楚。'],
 ['Are we a good team?','我们是个好小队吗？','Yes! We always help each other.','是的！我们总是互相帮助。','always 表示总是，放在动词前面。each other 是“互相”。'],
 'I like Art and Maths.'],

 ['清洁小队','Helping others at school','在学校里互相帮忙',
 'help帮助 clean打扫 tidy整理 carry搬 open打开 close关上 blackboard黑板 bucket水桶 floor地面 desk课桌 chair椅子 heavy重的 together一起 need需要 thank_you谢谢 all_right好的 of_course当然 job任务',
 'e:desk课桌 e:pen钢笔 e:tree树 e:green绿色的','读 desk 和 pen，声音短；读 tree 和 green，两个 e 连在一起，声音拉长。听一听哪一组更长。',
 '值日的时候，先问 What can I do? 再按照分工去做。帮完忙记得说一句 Thank you.',
 ['What can I do?','我能做些什么？','Please clean the blackboard.','请擦一擦黑板。','问自己能帮什么用 What can I do? 回答时用 Please 加动作，听起来更客气。'],
 ['This box is heavy.','这个箱子很重。','Let me help you carry it.','我来帮你搬吧。','Let me 后面直接加动作。carry 是搬、提。'],
 ['Can you open the window?','你能打开窗户吗？','All right. It\u2019s hot today.','好的，今天很热。','答应别人的请求可以说 All right. 也可以说 Sure.'],
 ['Who can tidy the desks?','谁能整理课桌？','We can do it together.','我们可以一起做。','who 问“谁”。回答时用 We can 表示大家一起来。'],
 'It\u2019s your turn.'],

 ['安全哨站','Road safety','认识交通规则',
 'road马路 safe安全的 cross穿过 wait等待 stop停下 look看 light灯 red红色的 green绿色的 bike自行车 car小汽车 bus公交车 slow_down慢下来 careful小心的 hold牵着 hand手 run跑 corner拐角',
 'i:bike自行车 i:nine九 i:big大的 i:six六','读 bike 和 nine，嘴巴从大到小滑一下。读 big 和 six，声音短，一下就收住。',
 '过马路前先停下，看左看右。红灯说 Stop! 绿灯说 Let\u2019s go! 牵着大人的手一起走。',
 ['The light is red.','红灯亮了。','Stop and wait here.','停下，在这里等。','red light 是红灯。看到红灯要 stop。'],
 ['Can I cross now?','我现在可以过马路吗？','Yes, the light is green.','可以，现在是绿灯。','cross 是穿过。回答时说明理由，对方更明白。'],
 ['How do we go to school?','我们怎么去学校？','We go by bus.','我们坐公交车去。','by 后面接交通工具，by bus、by bike、by car。'],
 ['Is it safe to run here?','在这里跑安全吗？','No. Please walk slowly.','不安全，请慢慢走。','safe 是安全的。提醒别人慢一点可以说 slowly。'],
 'Please clean the blackboard.'],

 ['关爱花园','Caring about others','关心身边的人',
 'care关心 kind善良的 old年长的 young年幼的 sick生病的 tired累的 happy开心的 sad难过的 worry担心 hug拥抱 warm温暖的 water浇水 feed喂 look_after照顾 cheer_up振作起来 better好一些 matter事情 take_care保重',
 'o:nose鼻子 o:home家 o:dog狗 o:box盒子','读 nose 和 home，嘴巴圆圆地滑出去。读 dog 和 box，嘴巴张开，声音短。',
 '看到同伴不开心，先问一句 What\u2019s the matter? 再说 Don\u2019t worry. 关心的话不用很长。',
 ['What\u2019s the matter?','怎么了？','I\u2019m tired today.','我今天很累。','关心别人时常用 What\u2019s the matter? 回答时说说自己的感受。'],
 ['My grandma is sick.','我奶奶生病了。','I\u2019m sorry. Take care of her.','真遗憾，好好照顾她。','听到坏消息说 I\u2019m sorry. 这里是“真遗憾”，不是道歉。'],
 ['Can I help you, Grandpa?','爷爷，我能帮您吗？','Thank you. You\u2019re so kind.','谢谢你，你真好。','对长辈说话加上称呼更亲切。kind 是善良的。'],
 ['How can we care for the cat?','我们可以怎样照顾这只猫？','We can feed it every day.','我们可以每天喂它。','feed 是喂。care for 和 look after 都表示照顾。'],
 'We go by bus.'],

 ['水果餐车','Eating out','在外面点餐',
 'eat吃 drink喝 menu菜单 order点菜 noodles面条 rice米饭 soup汤 juice果汁 water水 apple苹果 banana香蕉 orange橙子 watermelon西瓜 hungry饿的 thirsty渴的 delicious美味的 bill账单 would_like想要',
 'u:cute可爱的 u:juice果汁 u:cup杯子 u:bus公交车','读 cute 和 juice，声音长，像在喊“优”。读 cup 和 bus，声音短，嘴巴放松。',
 '点餐时用 I\u2019d like … 比 I want 更有礼貌。说完菜名，记得加一句 please。',
 ['What would you like?','您想要点什么？','I\u2019d like some noodles, please.','我想要一些面条，谢谢。','I\u2019d like 是 I would like 的缩写，用来礼貌地提出要求。'],
 ['Are you thirsty?','你渴吗？','Yes. Some orange juice, please.','渴，请来点橙汁。','thirsty 是渴，hungry 是饿。两个词别混。'],
 ['How much is the watermelon?','这个西瓜多少钱？','It\u2019s ten yuan.','十元。','How much 问价钱。回答时用 It\u2019s 加上数字和单位。'],
 ['How is the soup?','这个汤怎么样？','It\u2019s delicious!','太好喝了！','How is …? 问感受。回答用 It\u2019s 加上一个形容词。'],
 'Take care of her.'],

 ['农场集市','Jobs','说说不同的职业',
 'job工作 farmer农民 doctor医生 nurse护士 driver司机 cook厨师 teacher老师 worker工人 police_officer警察 postman邮递员 barn谷仓 cow奶牛 pig猪 duck鸭子 work工作 busy忙的 proud自豪的 want_to_be想成为',
 'a:farm农场 a:car小汽车 o:fork叉子 o:short短的','读 farm 和 car，嘴巴张大，声音往后拖。读 fork 和 short，嘴巴收圆，声音也拖长。',
 '问别人家人的工作用 What does your … do? 回答时在职业名前加 a 或 an。',
 ['What does your mother do?','你妈妈是做什么的？','She\u2019s a doctor.','她是医生。','问职业用 What does … do? 回答用 She\u2019s 或 He\u2019s 加职业。'],
 ['Who works on the farm?','谁在农场工作？','The farmer does.','农民在农场工作。','works 后面加 on the farm，表示工作地点。'],
 ['Is your father a cook?','你爸爸是厨师吗？','No, he\u2019s a bus driver.','不是，他是公交车司机。','先否定，再说出正确的职业。'],
 ['What do you want to be?','你长大想做什么？','I want to be a nurse.','我想当护士。','want to be 后面接职业，表示长大以后的愿望。'],
 'I\u2019d like some noodles.'],

 ['整理小屋','Doing chores at home','在家做家务',
 'home家 chore家务 wash洗 sweep扫 make做 bed床 room房间 toy玩具 clothes衣服 put_away收好 every_day每天 after_school放学后 clean干净的 dirty脏的 lazy懒的 busy忙的 Mum妈妈 Dad爸爸',
 's:fish鱼 s:shop商店 c:chair椅子 c:lunch午饭','读 fish 和 shop，像让人安静的“嘘”。读 chair 和 lunch，舌头先顶一下再放开。',
 '每天挑一件家务来做。说出做的事情，用动作词开头，比如 wash the bowls。',
 ['Do you help at home?','你在家帮忙吗？','Yes. I make my bed every day.','帮的，我每天整理床铺。','make the bed 是整理床铺，不是“做一张床”。'],
 ['What are you doing?','你在做什么？','I\u2019m washing the clothes.','我在洗衣服。','问正在做的事用 What are you doing? 回答用 I\u2019m 加动作的 ing 形式。'],
 ['Can you sweep the floor?','你能扫地吗？','Sure. Where is the broom?','当然，扫帚在哪里？','答应以后可以再问一个问题，对话就接下去了。'],
 ['Your room is tidy!','你的房间真整洁！','Thanks. I put away my toys.','谢谢，我把玩具都收好了。','put away 是把东西收起来放好。'],
 'She\u2019s a doctor.'],

 ['彩虹厨房','In the kitchen','认识厨房和食物',
 'kitchen厨房 cook做饭 bowl碗 plate盘子 spoon勺子 chopsticks筷子 knife刀 cup杯子 egg鸡蛋 bread面包 milk牛奶 hot热的 cold冷的 sweet甜的 taste尝 wash洗 careful小心的 help_out帮把手',
 't:this这个 t:that那个 t:three三 t:thank谢谢','读 this 和 that，舌尖轻轻碰牙齿，喉咙会振动。读 three 和 thank，舌尖同样伸出，但只送气。',
 '帮忙摆碗筷时，数一数要几个。拿刀的时候要小心，先说一句 Be careful!',
 ['Can I help you in the kitchen?','我能在厨房帮忙吗？','Yes. Please wash the bowls.','可以，请洗一洗碗。','kitchen 是厨房。请求和回应都用简单的短句。'],
 ['How many plates do we need?','我们需要几个盘子？','We need four.','我们需要四个。','How many 后面接可数名词的复数形式。'],
 ['Is the milk hot?','牛奶烫吗？','No, it\u2019s cold.','不烫，是凉的。','hot 和 cold 是一对反义词。'],
 ['The bread is sweet.','这面包很甜。','Yes. Try some with milk.','是啊，配牛奶尝一尝。','taste 和 try 都能表示尝一尝。some 表示一些。'],
 'I\u2019m washing the clothes.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['做个好同伴','想加入游戏说 Can I play with you? 答应别人说 Of course.','轮流的时候用 turn：It\u2019s my turn. / It\u2019s your turn.','和同桌约定三条玩耍规则，用英语各说一遍。'],
 ['值日生手册','问自己能做什么用 What can I do? 主动帮忙用 Let me help you.','请求别人帮忙用 Can you …? 答应用 All right. 或 Sure.','画一张值日表，给每个人分一项任务，用英语写上动作。'],
 ['过马路三步','先 Stop，再 Look，最后 Go。红灯 stop，绿灯 go。','说交通工具用 by：by bus、by bike、by car。走路是 on foot。','在纸上画一个路口，摆上红绿灯，演一遍怎么安全通过。'],
 ['关心一个人','问候用 What\u2019s the matter? 安慰用 Don\u2019t worry.','照顾某人用 look after 或 take care of，后面接人或动物。','给家里的长辈做一件小事，再用英语说说你做了什么。'],
 ['点餐小词典','礼貌地要东西用 I\u2019d like …, please. 问价钱用 How much …?','饿了说 I\u2019m hungry，渴了说 I\u2019m thirsty，别说反了。','设计一张三样食物的菜单，和同伴演一次点餐。'],
 ['职业猜猜猜','问职业用 What does he do? 回答 He\u2019s a …。','说愿望用 I want to be a …，后面接职业名。','说出家里三个人的工作，再说说自己长大想做什么。'],
 ['家务清单','做家务多用动作词组：make the bed、sweep the floor、wash the clothes。','说正在做的事用 I\u2019m 加动词 ing：I\u2019m washing the bowls.','记录一周里你做过的家务，每天至少写一条英文。'],
 ['厨房安全课','碗盘杯勺都要数：one bowl、two plates、three spoons。','提醒别人小心说 Be careful! 刀和热汤都要让大人来。','摆一次餐桌，一边摆一边数出每样餐具的英文。']
]

;[
 [
 ['听线索猜场景','We take turns on the slide.',['轮流玩滑梯','一起打扫教室','在马路上奔跑'],'take turns 是轮流，slide 是滑梯。'],
 ['礼貌地请求加入','___ I play with you?','Can','Am','Do','请求许可用 Can I。'],
 ['轮到你了','It\u2019s ___ turn.','your','you','yours','turn 前面要用 your 这类表示“谁的”的词。'],
 ['原谅同伴','Never ___.','mind','mine','mind you','Never mind. 是没关系。'],
 ['找出 a 和 cat 读音相同的词','听短元音','hat','cake','name','cat 和 hat 里的 a 都读短音。']
 ],[
 ['听线索猜任务','The box is heavy. I need two hands.',['帮忙搬箱子','擦黑板','关窗户'],'heavy 是重的，要用两只手搬。'],
 ['主动提出帮忙','___ me help you.','Let','Lets','Letting','Let me 后面直接接动作原形。'],
 ['请对方打开窗','Can you ___ the window?','open','opens','opening','can 后面用动词原形。'],
 ['大家一起做','We can do it ___.','together','togethers','a together','together 是一起。'],
 ['找出 ee 发音的词','哪个声音更长？','green','desk','pen','green 里的 ee 读长音。']
 ],[
 ['听线索做判断','The light is red now.',['停下来等一等','快点跑过去','骑车穿过去'],'红灯亮着，要停下等待。'],
 ['绿灯可以走','The light is green. Let\u2019s ___.','go','stop','wait','绿灯表示可以通行。'],
 ['说明交通方式','I go to school ___ bike.','by','on','in','交通工具前用 by。'],
 ['提醒慢一点','Please walk ___.','slowly','slow down you','quick','修饰动作 walk 用 slowly。'],
 ['找出 i 读短音的词','听一听长短','big','bike','nine','big 里的 i 读短音。']
 ],[
 ['听线索选回应','My grandma is sick today.',['I\u2019m sorry. Take care of her.','Happy birthday!','It\u2019s your turn.'],'听到坏消息要表示关心。'],
 ['问对方怎么了','What\u2019s the ___?','matter','thing','happen','What\u2019s the matter? 是怎么了。'],
 ['照顾小猫','We look ___ the cat.','after','at','for','look after 是照顾。'],
 ['安慰同伴','Don\u2019t ___.','worry','worried','worrying','Don\u2019t 后面接动词原形。'],
 ['找出 o 读长音的词','嘴巴要圆起来','home','dog','box','home 里的 o 读长音。']
 ],[
 ['听线索点餐','I\u2019m thirsty. It\u2019s a hot day.',['Some orange juice, please.','Two bowls of rice, please.','I\u2019d like a bike.'],'thirsty 是渴，要点喝的。'],
 ['礼貌地点餐','___ like some rice, please.','I\u2019d','I\u2019m','I do','I\u2019d like 是 I would like 的缩写。'],
 ['询问价钱','How ___ is the watermelon?','much','many','old','问价钱用 How much。'],
 ['夸汤好喝','The soup is ___.','delicious','hungry','thirsty','形容食物好吃用 delicious。'],
 ['找出 u 读长音的词','声音拉长的是哪个？','juice','cup','bus','juice 里的 u 读长音。']
 ],[
 ['听线索猜职业','She works in a hospital and helps sick people.',['doctor','farmer','driver'],'在医院帮助病人的是医生。'],
 ['询问职业','What does your father ___?','do','does','doing','助动词 does 后面用动词原形。'],
 ['介绍妈妈的工作','She\u2019s ___ nurse.','a','an','two','nurse 以辅音音素开头，用 a。'],
 ['说长大的愿望','I want ___ a teacher.','to be','be','being','want to be 后面接职业。'],
 ['找出 ar 发音的词','嘴巴张大往后拖','farm','fork','short','farm 里是 ar 的音。']
 ],[
 ['听线索猜家务','I make it every morning before school.',['整理床铺','洗碗','扫地'],'每天早上整理的是床铺。'],
 ['说正在洗衣服','I\u2019m ___ the clothes.','washing','wash','washes','表示正在做，用 ing 形式。'],
 ['把玩具收好','I put ___ my toys.','away','off','on','put away 是收好。'],
 ['每天都做','I sweep the floor ___ day.','every','all','one','every day 是每天。'],
 ['找出 ch 开头的词','舌头先顶一下','chair','fish','shop','chair 的开头是 ch 的音。']
 ],[
 ['听线索数餐具','Four people will have dinner together.',['four plates','one plate','two bowls'],'四个人吃饭，要四个盘子。'],
 ['询问数量','How ___ spoons do we need?','many','much','old','spoons 可数，用 How many。'],
 ['牛奶是凉的','The milk isn\u2019t hot. It\u2019s ___.','cold','sweet','hot','hot 的反义词是 cold。'],
 ['提醒小心','___ careful with the knife!','Be','Is','Do','提醒别人用 Be careful!'],
 ['找出 th 送气不振动的词','摸着喉咙读一读','three','this','that','three 的 th 只送气，喉咙不振动。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'dawn',
 title:'英语春日校园', grade:'四年级下册', icon:'🌱', key:'english-yl4b-1',
 blurb:'帮同学、守交规、点餐、做家务。八个校园角落走一遍，把身边的英语说顺。',
 edition:'苏教译林版', anchor:'english-yilin',
 map:'map-3900e0248c37d353.webp',
 titles:['友谊飞行队','值日翻翻乐','红绿灯闯关','关爱小邮差','点餐大转盘','职业猜猜看','家务热气球','厨房捉迷藏'],
 modes:['flight','memory','pictures','post','weekGame','pictures','floaters','memory','storm'],
 rooms:[0,3,2,1,3,0,1,3,2]
}
// 场景沿用春日农场这张图，每格的热点都是画面里真实画着的东西。
const landmarks=[
[1212,65,[1330,238,'slide','滑梯','Let\u2019s take turns on the slide.','我们轮流玩滑梯吧。'],[1458,237,'dog','狗','The dog plays with us.','小狗和我们一起玩。'],[1558,258,'swing','秋千','Push the swing, please.','请推一下秋千。'],[1412,330,'ball','球','Pass me the ball!','把球传给我！']],
[400,65,[514,197,'globe','地球仪','Put the globe on the desk.','把地球仪放到桌上。'],[665,222,'blackboard','黑板','I can clean the blackboard.','我会擦黑板。'],[593,286,'panda','熊猫','The panda helps us tidy up.','熊猫帮我们收拾。'],[704,312,'bucket','水桶','The bucket is heavy.','这个水桶很重。']],
[817,65,[1045,120,'bell','铃铛','The bell rings. Let\u2019s go in.','铃响了，我们进去吧。'],[936,253,'window','窗户','Look out of the window first.','先往窗外看一看。'],[1055,274,'rabbit','兔子','The rabbit waits at the corner.','兔子在拐角处等着。'],[1162,300,'flower','花','Don\u2019t step on the flowers.','不要踩到花。']],
[817,440,[955,523,'giraffe','长颈鹿','The giraffe needs fresh leaves.','长颈鹿需要新鲜的叶子。'],[1138,511,'monkey','猴子','The monkey looks sad today.','猴子今天看起来很难过。'],[994,651,'elephant','大象','We can give the elephant water.','我们可以给大象喂水。'],[1176,641,'lion','狮子','The lion is tired.','狮子累了。']],
[0,440,[224,487,'apple','苹果','I\u2019d like an apple, please.','我想要一个苹果，谢谢。'],[127,630,'banana','香蕉','How much is a banana?','一根香蕉多少钱？'],[214,660,'orange','橙子','Orange juice is sweet.','橙汁很甜。'],[321,619,'watermelon','西瓜','This watermelon is delicious.','这个西瓜很好吃。']],
[400,440,[590,514,'barn','谷仓','The farmer works in the barn.','农民在谷仓里干活。'],[543,660,'cow','奶牛','He feeds the cow every day.','他每天喂奶牛。'],[659,688,'pig','猪','The pig is hungry.','猪饿了。'],[746,695,'duck','鸭子','Who looks after the ducks?','谁照顾这些鸭子？']],
[0,65,[175,168,'pencil','铅笔','Put away your pencils.','把铅笔收好。'],[265,160,'book','书','I tidy my books after school.','放学后我整理书本。'],[345,188,'ruler','尺子','My ruler is back in the box.','我的尺子放回盒子里了。'],[235,285,'schoolbag','书包','Is your schoolbag tidy?','你的书包整齐吗？']],
[1212,440,[1442,508,'rainbow','彩虹','A rainbow is over the kitchen.','厨房上面有一道彩虹。'],[1344,578,'cloud','云','The soup is hot like a cloud.','汤热得冒气，像一朵云。'],[1396,610,'red','红色的','The red bowl is mine.','那个红碗是我的。'],[1550,610,'brush','画笔','Wash the brush in the cup.','在杯子里洗画笔。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"@Dad":"assets/english-3a/voice/4a5570709d770884.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@Mum":"assets/english-3a/voice/27fd4d1f35624f4c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@after school":"assets/english-3a/voice/7637c2decce7e754.mp3","@again":"assets/english-3a/voice/2a9606567ba5742b.mp3","@all right":"assets/english-3a/voice/4f12ebe18fa9a380.mp3","@always":"assets/english-3a/voice/2e7dee6cc292457e.mp3","@apple":"assets/english-3a/voice/7f65d1ad73ca03ed.mp3","@banana":"assets/english-3a/voice/eb4cd608245352f2.mp3","@barn":"assets/english-3a/voice/cdda517b23493269.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","@better":"assets/english-3a/voice/f898e0e91279968f.mp3","@bike":"assets/english-3a/voice/c88a6d55e316dfac.mp3","@bill":"assets/english-3a/voice/189d9c3b46c90a41.mp3","@blackboard":"assets/english-3a/voice/391348436cd22faf.mp3","@bowl":"assets/english-3a/voice/cbea7edf9af6dc09.mp3","@bread":"assets/english-3a/voice/f5b615eb038c2bb0.mp3","@bucket":"assets/english-3a/voice/1edd6fa432770708.mp3","@bus":"assets/english-3a/voice/4e10841e11fa0f1f.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@car":"assets/english-3a/voice/e71683f051cc92aa.mp3","@care":"assets/english-3a/voice/67c031defbd4b146.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@carry":"assets/english-3a/voice/489f65a77d71e5d3.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@chair":"assets/english-3a/voice/629afeda92e335cf.mp3","@cheer up":"assets/english-3a/voice/90f7eb46457a289b.mp3","@chopsticks":"assets/english-3a/voice/646fe59cca4690be.mp3","@chore":"assets/english-3a/voice/5a61e03eda4b9ecc.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@close":"assets/english-3a/voice/e8a1d6fe365fc1c3.mp3","@clothes":"assets/english-3a/voice/7c2232eaf9608d00.mp3","@cold":"assets/english-3a/voice/0f2637704ba2e58a.mp3","@cook":"assets/english-3a/voice/7e211ec60c7957ee.mp3","@corner":"assets/english-3a/voice/ba761f119a570d33.mp3","@cow":"assets/english-3a/voice/2e24c24639702dce.mp3","@cross":"assets/english-3a/voice/b1c6c36099be4e49.mp3","@cup":"assets/english-3a/voice/7936df97da29cb6c.mp3","@delicious":"assets/english-3a/voice/f9b710a4ea9fc009.mp3","@desk":"assets/english-3a/voice/edcb25272d68b3bd.mp3","@dirty":"assets/english-3a/voice/f9cf1495f53794bd.mp3","@doctor":"assets/english-3a/voice/9b8deee3d10d974c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@drink":"assets/english-3a/voice/cc7251d9fb3c03e7.mp3","@driver":"assets/english-3a/voice/a9580295e1ad9146.mp3","@duck":"assets/english-3a/voice/93dbcefec956c58c.mp3","@eat":"assets/english-3a/voice/532971c808a235b3.mp3","@egg":"assets/english-3a/voice/7e1eee649bf0ccc8.mp3","@every day":"assets/english-3a/voice/fc3b448f4b7ca8c1.mp3","@fair":"assets/english-3a/voice/1a01ad3558a56c0f.mp3","@farmer":"assets/english-3a/voice/c171b2bcda53fa83.mp3","@feed":"assets/english-3a/voice/5d2021a4d24a043a.mp3","@floor":"assets/english-3a/voice/6ef10bed58ada859.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","@green":"assets/english-3a/voice/9b1e9932a6fbc9a7.mp3","@hand":"assets/english-3a/voice/f057641a7282c859.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","@heavy":"assets/english-3a/voice/0b27f878778440d0.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@help out":"assets/english-3a/voice/7a2a3e000b68f447.mp3","@hold":"assets/english-3a/voice/8df0cd89c1aa79b0.mp3","@home":"assets/english-3a/voice/fe3f02f8b052cb9a.mp3","@hot":"assets/english-3a/voice/df4f79d440ca6f97.mp3","@hug":"assets/english-3a/voice/40e627515677907d.mp3","@hungry":"assets/english-3a/voice/eca543d71c83f02a.mp3","@job":"assets/english-3a/voice/72d8392e2dadc0a1.mp3","@join":"assets/english-3a/voice/b19b435e7b744e3f.mp3","@juice":"assets/english-3a/voice/d20a67e6035e89a3.mp3","@kind":"assets/english-3a/voice/3baa884eeb4e0992.mp3","@kitchen":"assets/english-3a/voice/91a751d7e530f306.mp3","@knife":"assets/english-3a/voice/2a7d1d583725ccc1.mp3","@lazy":"assets/english-3a/voice/63a90d34758f3313.mp3","@light":"assets/english-3a/voice/ec6b6f83af70d904.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","@look after":"assets/english-3a/voice/fd4086104ad41b80.mp3","@make":"assets/english-3a/voice/a202fa3e72f8f3a7.mp3","@matter":"assets/english-3a/voice/fabc4f78b895620a.mp3","@menu":"assets/english-3a/voice/6cac4b4d4c569311.mp3","@milk":"assets/english-3a/voice/e9bfa35ffdef045b.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","@never":"assets/english-3a/voice/7bb511c8a1e4e080.mp3","@never mind":"assets/english-3a/voice/986df1f6936596e9.mp3","@noodles":"assets/english-3a/voice/1773a03c983f7297.mp3","@nurse":"assets/english-3a/voice/4309ae78d5add1e3.mp3","@of course":"assets/english-3a/voice/27a72aff6ee16989.mp3","@old":"assets/english-3a/voice/f4866b8f350869fe.mp3","@open":"assets/english-3a/voice/4dafe7b386ede88d.mp3","@orange":"assets/english-3a/voice/2cbbf6c9ac683c0b.mp3","@order":"assets/english-3a/voice/03ed8b29da142430.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@pig":"assets/english-3a/voice/4074dcc80e0a4e56.mp3","@plate":"assets/english-3a/voice/8235264d132cb686.mp3","@play":"assets/english-3a/voice/07164017364f6119.mp3","@police officer":"assets/english-3a/voice/94436c68cb9184f7.mp3","@postman":"assets/english-3a/voice/edde21751e8eae03.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@put away":"assets/english-3a/voice/47cc06c2ae0a0d51.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@red":"assets/english-3a/voice/9b9931fb6eeb18df.mp3","@rice":"assets/english-3a/voice/883210e41be271a0.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@room":"assets/english-3a/voice/6bd11c0d1b2c2809.mp3","@run":"assets/english-3a/voice/bfda9217d008d898.mp3","@sad":"assets/english-3a/voice/ec4ca990b55e6d87.mp3","@safe":"assets/english-3a/voice/26e1920b7cc02903.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@sick":"assets/english-3a/voice/d87e01cc71263f15.mp3","@slow down":"assets/english-3a/voice/5f7bccb4eb6e4b92.mp3","@smile":"assets/english-3a/voice/0236c06256c26fe9.mp3","@sorry":"assets/english-3a/voice/421679866679f28e.mp3","@soup":"assets/english-3a/voice/ec856e585f0ed86a.mp3","@spoon":"assets/english-3a/voice/517957f78d5d6510.mp3","@stop":"assets/english-3a/voice/fe5f1dad0d415616.mp3","@sweep":"assets/english-3a/voice/c85fc87bb143e1d1.mp3","@sweet":"assets/english-3a/voice/02fa8e5628a7b17c.mp3","@take care":"assets/english-3a/voice/420c1de24073bd36.mp3","@taste":"assets/english-3a/voice/4547b0aa3582c503.mp3","@teacher":"assets/english-3a/voice/6a30e200cf8eea5f.mp3","@team":"assets/english-3a/voice/9fbccd58c312d121.mp3","@thank you":"assets/english-3a/voice/5ac11426796732b0.mp3","@thirsty":"assets/english-3a/voice/97817d15d471fc8a.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@tired":"assets/english-3a/voice/7b686ec48bdf965f.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@toy":"assets/english-3a/voice/737b0835f856b864.mp3","@turn":"assets/english-3a/voice/e819b50c95cb5e41.mp3","@wait":"assets/english-3a/voice/7943fd901316b4e8.mp3","@want to be":"assets/english-3a/voice/d8f1e5d4ae197cfb.mp3","@warm":"assets/english-3a/voice/66a6e33e551242b7.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@watermelon":"assets/english-3a/voice/d9aa60c7403e8fc2.mp3","@welcome":"assets/english-3a/voice/3e64654d26e5f7a1.mp3","@work":"assets/english-3a/voice/be2e5b7f159109fd.mp3","@worker":"assets/english-3a/voice/1029c0c4654c6aa6.mp3","@worry":"assets/english-3a/voice/91bf9d1b5c935435.mp3","@would like":"assets/english-3a/voice/f95925415ece779d.mp3","@young":"assets/english-3a/voice/4c6c31b12c8f24ed.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A rainbow is over the kitchen.":"assets/english-3a/voice/aff8dc6412eb352c.mp3","All right. It’s hot today.":"assets/english-3a/voice/7ad2ebb1cff14163.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are we a good team?":"assets/english-3a/voice/e05978895ff58435.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you thirsty?":"assets/english-3a/voice/81d86515c1babd38.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","Can I cross now?":"assets/english-3a/voice/5b6feac6ee25c59e.mp3","Can I help you in the kitchen?":"assets/english-3a/voice/f6dc64d94d8a6ade.mp3","Can I help you, Grandpa?":"assets/english-3a/voice/69314f5b2fe5c595.mp3","Can I play with you?":"assets/english-3a/voice/d8b5963bdfd03323.mp3","Can you open the window?":"assets/english-3a/voice/fbc6ba3503b12564.mp3","Can you sweep the floor?":"assets/english-3a/voice/30ae14273dda9a5c.mp3","Caring about others":"assets/english-3a/voice/ab0a5c74d7b390e4.mp3","Dad":"assets/english-3a/voice/ffc2f7a625b71949.mp3","Do you help at home?":"assets/english-3a/voice/0f35db2eb175625c.mp3","Doing chores at home":"assets/english-3a/voice/f84373c2ed13888e.mp3","Don’t step on the flowers.":"assets/english-3a/voice/cc28ade66e82fc6f.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Eating out":"assets/english-3a/voice/c226c299cf94eecc.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","He feeds the cow every day.":"assets/english-3a/voice/d09a550741d2fd5c.mp3","Helping others at school":"assets/english-3a/voice/647ab47ad60829ff.mp3","How can we care for the cat?":"assets/english-3a/voice/c51763315ecd6483.mp3","How do we go to school?":"assets/english-3a/voice/c15ad78949fde8df.mp3","How is the soup?":"assets/english-3a/voice/a8d457f1f00bebab.mp3","How is …? 问感受。回答用 It’s 加上一个形容词。":"assets/english-3a/voice/3ddfe7986abc587b.mp3","How many plates do we need?":"assets/english-3a/voice/2cd733e09160aafe.mp3","How many 后面接可数名词的复数形式。":"assets/english-3a/voice/50aedd5a541de9a2.mp3","How much is a banana?":"assets/english-3a/voice/572a85b6c6e5dceb.mp3","How much is the watermelon?":"assets/english-3a/voice/b5863a1c1a0f6229.mp3","How much 问价钱。回答时用 It’s 加上数字和单位。":"assets/english-3a/voice/2a6314452dc71476.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I can clean the blackboard.":"assets/english-3a/voice/928d477fac82c17d.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I like Art and Maths.":"assets/english-3a/voice/dfb93d2c6fb83602.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I tidy my books after school.":"assets/english-3a/voice/66e5f71b8c2b3cd3.mp3","I want to be a nurse.":"assets/english-3a/voice/a73304c4a30f91f8.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","In the kitchen":"assets/english-3a/voice/5f220d3963890f63.mp3","Is it safe to run here?":"assets/english-3a/voice/eecd65b909b4b864.mp3","Is the milk hot?":"assets/english-3a/voice/8e2c484942cd9027.mp3","Is your father a cook?":"assets/english-3a/voice/f7fd4056069e0925.mp3","Is your schoolbag tidy?":"assets/english-3a/voice/7bad4fedd947c0d8.mp3","It’s delicious!":"assets/english-3a/voice/5fa9db59ac1b0e8c.mp3","It’s ten yuan.":"assets/english-3a/voice/aeae764385f12db9.mp3","It’s your turn.":"assets/english-3a/voice/ac9994f71a294aa7.mp3","I’d like an apple, please.":"assets/english-3a/voice/c67999afef2e327e.mp3","I’d like some noodles, please.":"assets/english-3a/voice/df981029c170961b.mp3","I’d like some noodles.":"assets/english-3a/voice/a6b0b87490b66ada.mp3","I’d like 是 I would like 的缩写，用来礼貌地提出要求。":"assets/english-3a/voice/e0b5b79f70733804.mp3","I’m sorry. I broke your ruler.":"assets/english-3a/voice/7c615243414300ce.mp3","I’m sorry. Take care of her.":"assets/english-3a/voice/e84a7071cc3df087.mp3","I’m tired today.":"assets/english-3a/voice/4be833c1ad603290.mp3","I’m washing the clothes.":"assets/english-3a/voice/38d5a598b8048465.mp3","Jobs":"assets/english-3a/voice/b48f1820c48a864a.mp3","Let me help you carry it.":"assets/english-3a/voice/bc6cb9a98b668bc6.mp3","Let me 后面直接加动作。carry 是搬、提。":"assets/english-3a/voice/90c98f1b82728e0a.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Let’s take turns on the slide.":"assets/english-3a/voice/6e63cec3c63781d3.mp3","Look out of the window first.":"assets/english-3a/voice/c8201d486ef72ef4.mp3","Mum":"assets/english-3a/voice/ac361f8a62834698.mp3","My grandma is sick.":"assets/english-3a/voice/f76f66b51ced629b.mp3","My ruler is back in the box.":"assets/english-3a/voice/7ad75f46be6e070b.mp3","Never mind. We can share mine.":"assets/english-3a/voice/05fa9e5b385281f1.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, he’s a bus driver.":"assets/english-3a/voice/1cc652129372a16f.mp3","No, it’s cold.":"assets/english-3a/voice/1b486078899580be.mp3","No. Please walk slowly.":"assets/english-3a/voice/a3abd13bae98b265.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Of course! Join us.":"assets/english-3a/voice/1bda5c60853af715.mp3","Orange juice is sweet.":"assets/english-3a/voice/f800a05cffce0367.mp3","Pass me the ball!":"assets/english-3a/voice/36715583e3f71ac1.mp3","Please clean the blackboard.":"assets/english-3a/voice/eac6de47d3af91f1.mp3","Push the swing, please.":"assets/english-3a/voice/938e0ecdd9d8abaa.mp3","Put away your pencils.":"assets/english-3a/voice/227218fad2ddb2dc.mp3","Put the globe on the desk.":"assets/english-3a/voice/6d554c6e35008666.mp3","Road safety":"assets/english-3a/voice/a5d50c4301f518f1.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","She’s a doctor.":"assets/english-3a/voice/2a56a25d0645aae6.mp3","Stop and wait here.":"assets/english-3a/voice/b28cab4a9cca27ff.mp3","Sure. Where is the broom?":"assets/english-3a/voice/f2b6fdfe06649070.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","Take care of her.":"assets/english-3a/voice/4967e4853558a1e2.mp3","Thank you. You’re so kind.":"assets/english-3a/voice/b4fa94dcd2d8c5e3.mp3","Thanks. I put away my toys.":"assets/english-3a/voice/710c03c4be547988.mp3","The bell rings. Let’s go in.":"assets/english-3a/voice/81104ccd57ced632.mp3","The bread is sweet.":"assets/english-3a/voice/23494b6b7d9ec228.mp3","The bucket is heavy.":"assets/english-3a/voice/df5bc3eda50dee28.mp3","The dog plays with us.":"assets/english-3a/voice/7c3116beb21426e8.mp3","The farmer does.":"assets/english-3a/voice/303f3832ef6a6058.mp3","The farmer works in the barn.":"assets/english-3a/voice/b1cb122408f8f77b.mp3","The giraffe needs fresh leaves.":"assets/english-3a/voice/db8255c3f5aa1a83.mp3","The light is red.":"assets/english-3a/voice/c8a807f66d114b73.mp3","The lion is tired.":"assets/english-3a/voice/7068a20f695dad7c.mp3","The monkey looks sad today.":"assets/english-3a/voice/db6d37b1f642bc0a.mp3","The panda helps us tidy up.":"assets/english-3a/voice/f77275229c34c99b.mp3","The pig is hungry.":"assets/english-3a/voice/fba773d5f8b279cd.mp3","The rabbit waits at the corner.":"assets/english-3a/voice/2acf42e4977afaaf.mp3","The red bowl is mine.":"assets/english-3a/voice/9fa52344261523cd.mp3","The soup is hot like a cloud.":"assets/english-3a/voice/dfb40c2549895747.mp3","This box is heavy.":"assets/english-3a/voice/023fbeae71e58245.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This watermelon is delicious.":"assets/english-3a/voice/10622dadd5957d05.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","Wash the brush in the cup.":"assets/english-3a/voice/19df4b4ae040d56b.mp3","We can do it together.":"assets/english-3a/voice/37de28e08c788e2a.mp3","We can feed it every day.":"assets/english-3a/voice/422ef06356bf74ae.mp3","We can give the elephant water.":"assets/english-3a/voice/024d3e01a5214798.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We go by bus.":"assets/english-3a/voice/2ce50530aa36e814.mp3","We need four.":"assets/english-3a/voice/191f610d7f267d30.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","We’re friends":"assets/english-3a/voice/45b7bbda73936ada.mp3","What are you doing?":"assets/english-3a/voice/3d27411bf8a699ff.mp3","What can I do?":"assets/english-3a/voice/72bf1e548337c574.mp3","What do you want to be?":"assets/english-3a/voice/d88cc837664c1a73.mp3","What does your mother do?":"assets/english-3a/voice/43f64218d195a771.mp3","What would you like?":"assets/english-3a/voice/bc176d675ab73322.mp3","What’s the matter?":"assets/english-3a/voice/227ded90cf7c13ac.mp3","Who can tidy the desks?":"assets/english-3a/voice/33952b6066b97d05.mp3","Who looks after the ducks?":"assets/english-3a/voice/08ec8972315bad93.mp3","Who works on the farm?":"assets/english-3a/voice/c9aa37d5df5718a7.mp3","Whose turn is it?":"assets/english-3a/voice/87a27544a773dd1f.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes! We always help each other.":"assets/english-3a/voice/bbe0d5f0299e3748.mp3","Yes, the light is green.":"assets/english-3a/voice/7ee8cbf7726f788a.mp3","Yes. I make my bed every day.":"assets/english-3a/voice/86d8ae30afdcc8f9.mp3","Yes. Please wash the bowls.":"assets/english-3a/voice/cfecdb0fd18b59b3.mp3","Yes. Some orange juice, please.":"assets/english-3a/voice/0aaf03f1a5b4472d.mp3","Yes. Try some with milk.":"assets/english-3a/voice/45c25c4564e66d98.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Your room is tidy!":"assets/english-3a/voice/eb96181288d7308b.mp3","after school":"assets/english-3a/voice/013469119b3972dd.mp3","again":"assets/english-3a/voice/6965f4f64806f90b.mp3","all right":"assets/english-3a/voice/d720eebc09b70c19.mp3","always":"assets/english-3a/voice/d4f85dfd7e23b765.mp3","always 表示总是，放在动词前面。each other 是“互相”。":"assets/english-3a/voice/aa7250160737b821.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","barn":"assets/english-3a/voice/bf8a3b0aa88d8916.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","better":"assets/english-3a/voice/a06a1713c8c8a121.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","bike":"assets/english-3a/voice/11a8930dfc2601c5.mp3","bill":"assets/english-3a/voice/8f8a057fd683af33.mp3","blackboard":"assets/english-3a/voice/a611e5e7a75ab086.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","bowl":"assets/english-3a/voice/57a1bfb7be11dcdf.mp3","box":"assets/english-3a/voice/9de5d80d5f9f4786.mp3","bread":"assets/english-3a/voice/a1952d98685e4dc8.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","bucket":"assets/english-3a/voice/26ac8ccc0d117efe.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","by 后面接交通工具，by bus、by bike、by car。":"assets/english-3a/voice/1310543374b180fe.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","car":"assets/english-3a/voice/559912dc5278ebd1.mp3","care":"assets/english-3a/voice/63be31c0add2bfd3.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","carry":"assets/english-3a/voice/f4ebec37d0056eae.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","chair":"assets/english-3a/voice/de2701cbd0626647.mp3","cheer up":"assets/english-3a/voice/eb98cbe695783067.mp3","chopsticks":"assets/english-3a/voice/e9071973c114a146.mp3","chore":"assets/english-3a/voice/4954dbd95bb49f57.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","close":"assets/english-3a/voice/00f32620e9118adc.mp3","clothes":"assets/english-3a/voice/6929596ee27efed5.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","cold":"assets/english-3a/voice/7ba6df3d636bf709.mp3","cook":"assets/english-3a/voice/770baf3988e79824.mp3","corner":"assets/english-3a/voice/d90a6f7b0464ba17.mp3","cow":"assets/english-3a/voice/8177749436103196.mp3","cross":"assets/english-3a/voice/2332cba6556fb203.mp3","cross 是穿过。回答时说明理由，对方更明白。":"assets/english-3a/voice/ceb38b75c0195a1d.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","cute":"assets/english-3a/voice/322c3287be5c97e9.mp3","delicious":"assets/english-3a/voice/41f4c03ab26ca0b0.mp3","desk":"assets/english-3a/voice/4ed1d5846210e094.mp3","dirty":"assets/english-3a/voice/e01ab24820a3bd47.mp3","doctor":"assets/english-3a/voice/f257984ac93969ee.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","drink":"assets/english-3a/voice/537c0bcdc92852b2.mp3","driver":"assets/english-3a/voice/12bdd0b7d0f5da20.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","eat":"assets/english-3a/voice/5c2ea463516870ca.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","every day":"assets/english-3a/voice/52affb4e64048d56.mp3","fair":"assets/english-3a/voice/81d8856ec6cfdd74.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","farmer":"assets/english-3a/voice/b24edd626c6adfac.mp3","feed":"assets/english-3a/voice/ab5348703dc4a9a0.mp3","feed 是喂。care for 和 look after 都表示照顾。":"assets/english-3a/voice/4cc6db90669d3888.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","floor":"assets/english-3a/voice/fa1f183d3ee7bca1.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","fork":"assets/english-3a/voice/5bb1e2daea53045d.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","green":"assets/english-3a/voice/a0dcfcefdca8cb60.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","heavy":"assets/english-3a/voice/9f5ee0d62f828a4a.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","help out":"assets/english-3a/voice/4b9a752a2f707a58.mp3","hold":"assets/english-3a/voice/272462dd10d10996.mp3","home":"assets/english-3a/voice/72ac74c45824e55d.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","hot 和 cold 是一对反义词。":"assets/english-3a/voice/62fb5de88c2f867d.mp3","hug":"assets/english-3a/voice/380d55aae3abef91.mp3","hungry":"assets/english-3a/voice/b990b0ef7bd56663.mp3","job":"assets/english-3a/voice/312ffbd84bc0f33c.mp3","join":"assets/english-3a/voice/5ebca46044424c57.mp3","juice":"assets/english-3a/voice/dace104941d23feb.mp3","kind":"assets/english-3a/voice/c00d35d088a1ca9c.mp3","kitchen":"assets/english-3a/voice/0008385572cc4d2b.mp3","kitchen 是厨房。请求和回应都用简单的短句。":"assets/english-3a/voice/e44cd716a81583ac.mp3","knife":"assets/english-3a/voice/2b3675121d1b31df.mp3","lazy":"assets/english-3a/voice/1b6edb5bd2d5fa48.mp3","light":"assets/english-3a/voice/671474052b515b0b.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","look after":"assets/english-3a/voice/2af0fd1410931d9a.mp3","lunch":"assets/english-3a/voice/02736a74bc12cc6b.mp3","make":"assets/english-3a/voice/12afe39047324dff.mp3","make the bed 是整理床铺，不是“做一张床”。":"assets/english-3a/voice/5385fbf955d189a8.mp3","matter":"assets/english-3a/voice/bad3eabce9552df4.mp3","menu":"assets/english-3a/voice/dff0f3635bf649b3.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","name":"assets/english-3a/voice/3d7916377ff64ba4.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","never":"assets/english-3a/voice/6a91d3d01aab58a9.mp3","never mind":"assets/english-3a/voice/bcaded3545a0e6d9.mp3","nine":"assets/english-3a/voice/b517f3f15ba2a6f2.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","noodles":"assets/english-3a/voice/c94f789ebfba2de5.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","nurse":"assets/english-3a/voice/ec96a6e820f50c46.mp3","of course":"assets/english-3a/voice/119a08fc7bd1ae53.mp3","old":"assets/english-3a/voice/f852bab81e35aba4.mp3","open":"assets/english-3a/voice/884a44d027b2b051.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","order":"assets/english-3a/voice/a9661c4a88f903ac.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","pencil":"assets/english-3a/voice/ada2a89b2b1c3cc9.mp3","pig":"assets/english-3a/voice/233809f36c369baa.mp3","plate":"assets/english-3a/voice/ede1d43c7b12dfae.mp3","play":"assets/english-3a/voice/ac6d2bef1d64a81d.mp3","police officer":"assets/english-3a/voice/d1ba2c2a04213952.mp3","postman":"assets/english-3a/voice/d0b2afeb0a75761b.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","put away":"assets/english-3a/voice/87f0ed76953c13a8.mp3","put away 是把东西收起来放好。":"assets/english-3a/voice/afdc91cf65bc0eb6.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","red light 是红灯。看到红灯要 stop。":"assets/english-3a/voice/06cc9446d32abfea.mp3","rice":"assets/english-3a/voice/92d06baee64dcf69.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","room":"assets/english-3a/voice/49b265fd6b2daede.mp3","ruler":"assets/english-3a/voice/33e02187854440db.mp3","run":"assets/english-3a/voice/cdb5077b07b76afa.mp3","sad":"assets/english-3a/voice/28a154e80f116a96.mp3","safe":"assets/english-3a/voice/f0e558c9b8b3a857.mp3","safe 是安全的。提醒别人慢一点可以说 slowly。":"assets/english-3a/voice/95f3b22679019362.mp3","schoolbag":"assets/english-3a/voice/e99bfdd0c47bdae4.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","short":"assets/english-3a/voice/aa53dc8bcf6255dc.mp3","sick":"assets/english-3a/voice/7e6ac77c71aa4a28.mp3","six":"assets/english-3a/voice/d18f1c024b73226d.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","slide":"assets/english-3a/voice/24bb780acdf32314.mp3","slow down":"assets/english-3a/voice/5afc96ddcc9b07b5.mp3","smile":"assets/english-3a/voice/d66e7b1e0aa0ae78.mp3","sorry":"assets/english-3a/voice/15301e0745ae7f7f.mp3","soup":"assets/english-3a/voice/f5ca6118c7d094c6.mp3","spoon":"assets/english-3a/voice/6d41b13366c426b1.mp3","stop":"assets/english-3a/voice/7d073e8bfaad2692.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sweep":"assets/english-3a/voice/ef8a18edd1ae9b14.mp3","sweet":"assets/english-3a/voice/53bd3a4806bfbdc0.mp3","swing":"assets/english-3a/voice/652c2fd8ec59be70.mp3","take care":"assets/english-3a/voice/e63d07bb480e427a.mp3","taste":"assets/english-3a/voice/c3f29186ec81c327.mp3","taste 和 try 都能表示尝一尝。some 表示一些。":"assets/english-3a/voice/798aaf89f3d274bc.mp3","teacher":"assets/english-3a/voice/d95826adb6dcde9d.mp3","team":"assets/english-3a/voice/016b27bbb3fbf54a.mp3","thank":"assets/english-3a/voice/b79c3ced5623e565.mp3","thank you":"assets/english-3a/voice/9e866c2788bb6ce7.mp3","that":"assets/english-3a/voice/ed6963a00cd50150.mp3","thirsty":"assets/english-3a/voice/604cfac6858809c8.mp3","thirsty 是渴，hungry 是饿。两个词别混。":"assets/english-3a/voice/721b4ab22eca924a.mp3","this":"assets/english-3a/voice/063640c93905b656.mp3","three":"assets/english-3a/voice/e4c2f78265b18f83.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tired":"assets/english-3a/voice/a0f4eeca28c69158.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","toy":"assets/english-3a/voice/06a9029d5c41a697.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","turn":"assets/english-3a/voice/239426abaa1e0fa2.mp3","turn 在这里是“轮到的机会”。轮到我说 It’s my turn.":"assets/english-3a/voice/52bc90115b480fbf.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","wait":"assets/english-3a/voice/aa262526315902c0.mp3","want to be":"assets/english-3a/voice/cbc9cfacdc2d154b.mp3","want to be 后面接职业，表示长大以后的愿望。":"assets/english-3a/voice/9ce73da8b52bb835.mp3","warm":"assets/english-3a/voice/45da9702e9bf4766.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","watermelon":"assets/english-3a/voice/11fa021977351098.mp3","welcome":"assets/english-3a/voice/0e569fe7faac3a3b.mp3","who 问“谁”。回答时用 We can 表示大家一起来。":"assets/english-3a/voice/34ec0b1ccec89a63.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","work":"assets/english-3a/voice/68209313b9d1b3fe.mp3","worker":"assets/english-3a/voice/091172e6499fa64a.mp3","works 后面加 on the farm，表示工作地点。":"assets/english-3a/voice/a498f5d5b87db3b9.mp3","worry":"assets/english-3a/voice/59a8b297a19960de.mp3","would like":"assets/english-3a/voice/e94dea580d3dfcf1.mp3","young":"assets/english-3a/voice/e6c282b761105fe4.mp3","值日的时候，先问 What can I do? 再按照分工去做。帮完忙记得说一句 Thank you.":"assets/english-3a/voice/4d92411020cb0703.mp3","先否定，再说出正确的职业。":"assets/english-3a/voice/0833af6b4c09b6d8.mp3","先读 cake 和 name，嘴巴张开再收，像在说字母 A。再读 cat 和 hat，嘴巴张开就停住，声音短而干脆。":"assets/english-3a/voice/80b665d9c0cd4bcc.mp3","关心别人时常用 What’s the matter? 回答时说说自己的感受。":"assets/english-3a/voice/d6932d644a564c5e.mp3","听到坏消息说 I’m sorry. 这里是“真遗憾”，不是道歉。":"assets/english-3a/voice/5f2068fe1737ecb7.mp3","对长辈说话加上称呼更亲切。kind 是善良的。":"assets/english-3a/voice/cb224c1a3a50ceeb.mp3","帮忙摆碗筷时，数一数要几个。拿刀的时候要小心，先说一句 Be careful!":"assets/english-3a/voice/7866baf2e9948961.mp3","想加入游戏，用 Can I 开头问得更礼貌。回答时用 Of course 显得热情。":"assets/english-3a/voice/b9b1e1f185c4eefa.mp3","每天挑一件家务来做。说出做的事情，用动作词开头，比如 wash the bowls。":"assets/english-3a/voice/110c7963a83017b6.mp3","点餐时用 I’d like … 比 I want 更有礼貌。说完菜名，记得加一句 please。":"assets/english-3a/voice/41cbdc29bccc4150.mp3","看到同伴不开心，先问一句 What’s the matter? 再说 Don’t worry. 关心的话不用很长。":"assets/english-3a/voice/d4d5c98aead003ad.mp3","答应以后可以再问一个问题，对话就接下去了。":"assets/english-3a/voice/335d5c73b98cfe75.mp3","答应别人的请求可以说 All right. 也可以说 Sure.":"assets/english-3a/voice/8791fc6c3460f80f.mp3","读 bike 和 nine，嘴巴从大到小滑一下。读 big 和 six，声音短，一下就收住。":"assets/english-3a/voice/981315dab3a80410.mp3","读 cute 和 juice，声音长，像在喊“优”。读 cup 和 bus，声音短，嘴巴放松。":"assets/english-3a/voice/822ed43ef22e69bc.mp3","读 desk 和 pen，声音短；读 tree 和 green，两个 e 连在一起，声音拉长。听一听哪一组更长。":"assets/english-3a/voice/a5d6bee9e603b1da.mp3","读 farm 和 car，嘴巴张大，声音往后拖。读 fork 和 short，嘴巴收圆，声音也拖长。":"assets/english-3a/voice/ea7c68a3a11e1b1e.mp3","读 fish 和 shop，像让人安静的“嘘”。读 chair 和 lunch，舌头先顶一下再放开。":"assets/english-3a/voice/dc203e6c345f6acf.mp3","读 nose 和 home，嘴巴圆圆地滑出去。读 dog 和 box，嘴巴张开，声音短。":"assets/english-3a/voice/b518c566f1ba3c42.mp3","读 this 和 that，舌尖轻轻碰牙齿，喉咙会振动。读 three 和 thank，舌尖同样伸出，但只送气。":"assets/english-3a/voice/00085bddfc202830.mp3","轮流玩滑梯时，排在后面的人可以说 It’s your turn. 让一让，再一起说 Let’s play together!":"assets/english-3a/voice/5415f0a3716f20c5.mp3","过马路前先停下，看左看右。红灯说 Stop! 绿灯说 Let’s go! 牵着大人的手一起走。":"assets/english-3a/voice/1993537fd30c1edf.mp3","道歉说 I’m sorry，原谅对方说 Never mind. 两句都很短，要说清楚。":"assets/english-3a/voice/63ea5f52303caab6.mp3","问别人家人的工作用 What does your … do? 回答时在职业名前加 a 或 an。":"assets/english-3a/voice/4cb95916d5f7f43e.mp3","问正在做的事用 What are you doing? 回答用 I’m 加动作的 ing 形式。":"assets/english-3a/voice/bb848e4faa225bdc.mp3","问职业用 What does … do? 回答用 She’s 或 He’s 加职业。":"assets/english-3a/voice/9c8673b94516826e.mp3","问自己能帮什么用 What can I do? 回答时用 Please 加动作，听起来更客气。":"assets/english-3a/voice/6bcd118375410948.mp3"};
const packs=["assets/english-3a/listen-c8b40c74a1298d54.json","assets/english-3a/listen-10720044fba563d6.json","assets/english-3a/listen-b51ed10ac7155f3b.json","assets/english-3a/listen-15a84956cdeb5375.json","assets/english-3a/listen-86f261aee32058c5.json","assets/english-3a/listen-d225bdce99f4f8ad.json","assets/english-3a/listen-a2c29a18d90706b0.json","assets/english-3a/listen-705806c0fab929ba.json"];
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
const journeyModes=[flight,memory,pictures,post,weekGame,pictures,floaters,memory,storm]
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
})({"map":"assets/english-3a/map-3900e0248c37d353-dawn.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})