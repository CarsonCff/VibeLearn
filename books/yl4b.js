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
