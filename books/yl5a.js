// 译林版（2022 年版课标修订）五年级上册 · 英语云端王国·第二季
// 单元名依据新修订版目录：Good habits / I feel good / Hobbies / Safety first /
// At weekends / Getting along with others / Shopping smart / We love festivals
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['作息小镇','Good habits','养成好习惯',
 'habit习惯 good好的 bad坏的 early早的 late晚的 sleep睡觉 wake_up醒来 brush刷 tooth牙齿 wash洗 tidy整理 keep保持 always总是 usually通常 often经常 sometimes有时 never从不 before在…之前',
 'a:late晚的 a:wake醒来 a:bad坏的 a:habit习惯','读 late 和 wake，嘴巴先开后收，像在说字母 A。读 bad 和 habit，嘴巴张开就停，声音短。',
 '睡前把书包收好，早上就不会手忙脚乱。说习惯常用 always、usually、often，放在动词前面。',
 ['What time do you go to bed?','你几点睡觉？','I always go to bed at nine.','我总是九点睡。','always 放在实义动词前面。'],
 ['Do you brush your teeth twice a day?','你一天刷两次牙吗？','Yes. Before breakfast and before bed.','是的，早饭前和睡觉前。','twice a day 是一天两次。'],
 ['He is never late for school.','他上学从不迟到。','That\u2019s a good habit.','那是个好习惯。','never 表示从不，本身已有否定的意思。'],
 ['Why are you tired today?','你今天怎么这么累？','I went to bed too late.','我昨晚睡得太晚了。','went 是 go 的过去式，说昨天的事要用它。'],
 'I like playing chess.'],

 ['心情灯塔','I feel good','说说自己的感受',
 'feel感觉 happy开心的 sad难过的 angry生气的 afraid害怕的 excited兴奋的 tired累的 nervous紧张的 calm平静的 proud自豪的 better好一些 because因为 smile微笑 deep_breath深呼吸 talk谈 listen倾听 worry担心 cheer_up振作起来',
 'e:feel感觉 e:tree树 e:red红色的 e:best最好的','读 feel 和 tree，两个 e 连着，声音拉长。读 red 和 best，声音短。',
 '心情像天气，会变。难过的时候深呼吸三次，再找人说一说，很快就会好一点。',
 ['How do you feel today?','你今天感觉怎么样？','I feel excited!','我很兴奋！','feel 后面直接加描述心情的词。'],
 ['Why are you sad?','你为什么难过？','Because I lost my pen.','因为我把钢笔弄丢了。','用 because 引出原因。lost 是 lose 的过去式。'],
 ['Don\u2019t be nervous.','别紧张。','Thanks. I\u2019ll take a deep breath.','谢谢，我深呼吸一下。','Don\u2019t be 后面接表示状态的词。'],
 ['You look proud today.','你今天看起来很自豪。','I helped my mum cook.','我帮妈妈做饭了。','look 后面加形容词，表示看起来怎么样。'],
 'I always go to bed at nine.'],

 ['爱好城堡','Hobbies','聊聊兴趣爱好',
 'hobby爱好 read阅读 draw画画 sing唱歌 dance跳舞 play弹奏或玩 music音乐 piano钢琴 art美术 collect收集 stamp邮票 model模型 grow种植 chess国际象棋 write写 club社团 join加入 interesting有趣的',
 'o:nose鼻子 o:home家 o:model模型 o:hobby爱好','读 nose 和 home，嘴巴圆圆地滑出去。读 model 和 hobby，嘴巴张开，声音短。',
 '说别人的爱好时，动词要加 s：He likes drawing. 说自己则不用：I like drawing.',
 ['What are your hobbies?','你有哪些爱好？','I like reading and drawing.','我喜欢阅读和画画。','hobbies 用复数。like 后面的动词加 ing。'],
 ['Does your sister play the piano?','你姐姐弹钢琴吗？','Yes, she plays every evening.','弹的，她每天晚上都弹。','乐器前面要加 the。回答时动词加 s。'],
 ['What do you collect?','你收集什么？','I collect stamps from many countries.','我收集很多国家的邮票。','collect 后面接复数，表示收集一类东西。'],
 ['Would you like to join the art club?','你想加入美术社团吗？','Yes, I\u2019d love to.','想，我很乐意。','Would you like to 后面接动词原形。'],
 'I feel excited!'],

 ['安全球场','Safety first','安全第一',
 'safe安全的 danger危险 rule规则 careful小心的 helmet头盔 wear戴 warm_up热身 water水 push推 run跑 fall摔倒 hurt受伤 knee膝盖 ice冰 deep深的 alone独自 must必须 should应该',
 'i:ice冰 i:bike自行车 i:big大的 i:hill小山','读 ice 和 bike，嘴巴从大滑到小。读 big 和 hill，声音又短又紧。',
 '运动前先热身，骑车一定戴头盔。提醒别人用 You should…，强调规定用 You must…。',
 ['Must we wear a helmet?','我们必须戴头盔吗？','Yes, you must. It keeps you safe.','必须戴，它能保护你。','must 表示必须，回答用 Yes, you must.'],
 ['He is running by the pool.','他在泳池边跑。','That\u2019s dangerous. Tell him to walk.','那很危险，叫他走路。','dangerous 是危险的，是 danger 的形容词。'],
 ['I hurt my knee.','我膝盖受伤了。','Let\u2019s go to the school nurse.','我们去找校医吧。','hurt 的过去式和原形一样。'],
 ['Should we warm up first?','我们应该先热身吗？','Yes, we should. It takes five minutes.','应该的，只要五分钟。','should 表示应该，语气比 must 轻。'],
 'I collect stamps.'],

 ['周末日历','At weekends','周末怎么过',
 'weekend周末 Saturday星期六 Sunday星期天 cinema电影院 park公园 library图书馆 visit拜访 stay待着 picnic野餐 ride骑 kite风筝 homework作业 sometimes有时 together一起 plan计划 busy忙的 free空闲的 relax放松',
 'a:park公园 a:car小汽车 a:cat猫 a:bag书包','读 park 和 car，嘴巴张大，声音往后拖。读 cat 和 bag，声音短，马上收住。',
 '约朋友出门，先问 Are you free…? 再说 Let\u2019s…。把时间和地点都说清楚。',
 ['What do you do at weekends?','你周末做什么？','I often visit my grandparents.','我常去看望爷爷奶奶。','at weekends 表示每个周末。'],
 ['Are you free on Saturday?','你星期六有空吗？','Yes. Let\u2019s have a picnic.','有空，我们去野餐吧。','具体某一天前面用 on。'],
 ['Where shall we go?','我们去哪儿？','How about the library?','去图书馆怎么样？','How about 后面接名词或动词 ing。'],
 ['Did you fly a kite yesterday?','你昨天放风筝了吗？','Yes, I did. It was windy.','放了，昨天风很大。','问过去的事用 Did，回答用 did。'],
 'You should warm up first.'],

 ['合作工坊','Getting along with others','学会与人相处',
 'others别人 share分享 listen倾听 agree同意 argue争吵 apologise道歉 forgive原谅 polite有礼貌的 patient有耐心的 team小组 idea主意 turn轮到 help帮助 together一起 problem问题 solve解决 fair公平的 trust信任',
 'e:team小组 e:need需要 e:help帮助 e:spend花费','读 team 和 need，声音拉长。读 help 和 spend，声音短促。',
 '小组里意见不同很正常。先听完对方说，再讲自己的想法，最后一起选一个办法。',
 ['Let\u2019s build it together.','我们一起搭吧。','Good idea. You start.','好主意，你先来。','Let\u2019s 后面接动词原形。'],
 ['I don\u2019t agree with you.','我不同意你的看法。','That\u2019s fine. Tell me why.','没关系，说说你的理由。','agree with 后面接人。'],
 ['I\u2019m sorry I shouted.','对不起，我大声嚷了。','It\u2019s OK. Let\u2019s try again.','没关系，我们再试一次。','道歉后给出下一步，问题才算真的解决。'],
 ['How can we solve this?','我们怎么解决这个问题？','Let\u2019s listen to everyone first.','我们先听听每个人的意见。','solve a problem 是解决问题。'],
 'Let\u2019s have a picnic.'],

 ['购物舞台','Shopping smart','聪明地买东西',
 'shop商店 shopping购物 buy买 sell卖 price价格 cheap便宜的 expensive贵的 money钱 yuan元 size尺码 try_on试穿 need需要 want想要 list清单 choose选择 compare比较 enough足够的 change零钱',
 'o:boots靴子 o:school学校 o:shop商店 o:sock袜子','读 boots 和 school，嘴巴收圆，声音拉长。读 shop 和 sock，声音短。',
 '出门前写一张购物清单，只买清单上的东西。比一比价钱，再决定买哪一个。',
 ['How much is this scarf?','这条围巾多少钱？','It\u2019s forty yuan.','四十元。','How much 问价钱。'],
 ['Can I try on the boots?','我能试穿这双靴子吗？','Sure. What size do you take?','当然，你穿多大码？','try on 中间可以插入 them：try them on。'],
 ['This dress is too expensive.','这条裙子太贵了。','The red one is cheaper.','那条红色的便宜一些。','cheaper 是 cheap 的比较级。'],
 ['Do you need a new hat?','你需要新帽子吗？','No. I just want one.','不需要，我只是想要一顶。','need 是需要，want 是想要，别混。'],
 'I don\u2019t agree with you.'],

 ['节日花园','We love festivals','过节的那些事',
 'festival节日 Spring_Festival春节 Mid-Autumn中秋 Christmas圣诞节 lantern灯笼 mooncake月饼 dumpling饺子 gift礼物 card贺卡 family家人 visit拜访 celebrate庆祝 together一起 lucky幸运的 red红色的 moon月亮 round圆的 wish祝愿',
 'i:light灯光 i:night夜晚 i:gift礼物 i:wish祝愿','读 light 和 night，嘴巴滑一下，像在说字母 I。读 gift 和 wish，声音又短又轻。',
 '过节时说祝福：Happy New Year! 收到礼物要说 Thank you. 节日的英文名前面常加 the。',
 ['What do you do at Spring Festival?','春节你们做什么？','We visit our family and eat dumplings.','我们走亲戚，吃饺子。','节日活动用一般现在时来说。'],
 ['Why is the moon so round tonight?','今晚月亮怎么这么圆？','Because it\u2019s Mid-Autumn Festival.','因为今天是中秋节。','用 because 回答 why。'],
 ['Did you get any gifts?','你收到礼物了吗？','Yes, I got a new book.','收到了，一本新书。','got 是 get 的过去式。'],
 ['Happy New Year!','新年快乐！','The same to you!','你也一样！','回祝别人可以说 The same to you!'],
 'The red one is cheaper.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['频率词的位置','always、usually、often、sometimes、never 都放在实义动词前面，放在 be 动词后面。','说次数用 once / twice / three times a day。','记一周的作息，数数自己有几个好习惯。'],
 ['心情词卡','说感受用 I feel 加形容词，看起来怎么样用 You look 加形容词。','问原因用 Why，回答用 Because。','做六张心情卡，每天抽一张，用英语说说为什么。'],
 ['爱好怎么说','like / enjoy 后面的动词要加 ing：like reading。','说别人的爱好，动词要加 s：He plays the piano.','采访三位同学的爱好，做成一张小统计表。'],
 ['安全提示牌','must 是必须，should 是应该，后面都接动词原形。','危险是 danger，危险的是 dangerous，别写混。','给校园里三个地方各写一条英文安全提示。'],
 ['周末计划表','at weekends 指每个周末，on Saturday 指具体那天。','提议用 Let\u2019s … 或 How about …?','和同伴订一个周末计划，写清时间、地点和活动。'],
 ['合作四步','先听完，再说自己的想法；不同意说 I don\u2019t agree，但要给理由。','道歉用 I\u2019m sorry，原谅用 It\u2019s OK。','四人一组搭一个作品，全程只用英语商量。'],
 ['购物小账本','问价钱用 How much，试穿用 try on，尺码用 size。','比较两样东西用 cheaper、bigger 这样的比较级。','列一张三样东西的购物清单，写上价钱，算算一共多少。'],
 ['节日祝福语','春节说 Happy New Year，圣诞说 Merry Christmas。','说过去发生的事，动词要变过去式：got、ate、visited。','挑一个节日，用五句英文介绍人们在那天做什么。']
]

;[
 [
 ['听线索做判断','He goes to bed at nine and gets up at six thirty.',['这是个好习惯','这是个坏习惯','他睡得太少'],'九点睡六点半起，睡眠充足。'],
 ['总是九点睡','I ___ go to bed at nine.','always','am always to','always am','频率词放在实义动词前面。'],
 ['一天两次','I brush my teeth ___ a day.','twice','two','second','两次用 twice。'],
 ['从不迟到','He is ___ late for school.','never','not never','no','never 本身就表示否定。'],
 ['找出 a 读短音的词','听一听长短','bad','late','wake','bad 里的 a 读短音。']
 ],[
 ['听线索选回应','I lost my new pen this morning.',['Don\u2019t worry. I\u2019ll help you look for it.','Happy birthday!','You must wear a helmet.'],'对方丢了东西，要安慰并帮忙。'],
 ['说自己的感受','I ___ excited today.','feel','feels','feeling','主语是 I，用动词原形。'],
 ['给出原因','I\u2019m sad ___ I lost my pen.','because','so that','why','引出原因用 because。'],
 ['叫人别紧张','___ be nervous.','Don\u2019t','Not','No','否定祈使句用 Don\u2019t。'],
 ['找出 ee 音更长的词','比一比','tree','red','best','tree 里的音更长。']
 ],[
 ['听线索猜爱好','She draws every evening and keeps a big sketchbook.',['drawing','swimming','cooking'],'每天画画，爱好就是画画。'],
 ['说爱好','I like ___ books.','reading','read','to reading','like 后面用 ing 形式。'],
 ['姐姐弹钢琴','She ___ the piano.','plays','play','playing','主语是 she，动词加 s。'],
 ['乐器前要加什么','He plays ___ piano.','the','a','an','乐器前面加 the。'],
 ['找出 o 读长音的词','嘴巴圆起来','home','model','hobby','home 里的 o 读长音。']
 ],[
 ['听线索做判断','He rides his bike with no helmet.',['不安全，应该戴头盔','很安全','骑得慢就行'],'骑车必须戴头盔。'],
 ['表示必须','You ___ wear a helmet.','must','musts','must to','must 后面接动词原形。'],
 ['表示应该','We ___ warm up first.','should','shoulds','should to','should 后面也接动词原形。'],
 ['形容很危险','Running by the pool is ___.','dangerous','danger','dangerously','作表语要用形容词。'],
 ['找出 i 读短音的词','声音又短又紧','hill','ice','bike','hill 里的 i 读短音。']
 ],[
 ['听线索定计划','It\u2019s windy and sunny on Saturday.',['Let\u2019s fly a kite.','Let\u2019s go swimming.','Let\u2019s make a snowman.'],'有风又晴，适合放风筝。'],
 ['说每个周末','I visit my grandparents ___ weekends.','at','in','of','at weekends 是每个周末。'],
 ['说具体某天','Are you free ___ Saturday?','on','at','in','具体某一天用 on。'],
 ['提出建议','___ about the library?','How','What for','Why not to','How about 后面接名词。'],
 ['找出 ar 音的词','嘴巴张大往后拖','park','cat','bag','park 里是 ar 的音。']
 ],[
 ['听线索选做法','两个同学都想先玩新积木。',['轮流玩，先说 It\u2019s your turn.','谁抢到算谁的','各玩各的不说话'],'轮流是最公平的办法。'],
 ['提出一起做','___ build it together.','Let\u2019s','Lets us','Let us to','Let\u2019s 后面接动词原形。'],
 ['表示不同意','I don\u2019t agree ___ you.','with','to','on','agree with 后面接人。'],
 ['道歉以后','I\u2019m sorry. Let\u2019s try ___.','again','agains','a gain','再一次是 again。'],
 ['找出 ee 音更长的词','听长短','need','help','spend','need 里的音更长。']
 ],[
 ['听线索做选择','红围巾四十元，蓝围巾三十五元，质地一样。',['买蓝的更划算','买红的更划算','两条都买'],'一样的东西，便宜的更划算。'],
 ['询问价钱','How ___ is this scarf?','much','many','old','问价钱用 How much。'],
 ['比较两件衣服','The red one is ___.','cheaper','more cheap','cheapest','两者比较用比较级。'],
 ['请求试穿','Can I try ___ the boots?','on','in','up','试穿是 try on。'],
 ['找出 oo 音拉长的词','嘴巴收圆','boots','shop','sock','boots 里的音更长。']
 ],[
 ['听线索猜节日','Families eat mooncakes and look at the round moon.',['Mid-Autumn Festival','Spring Festival','Christmas'],'吃月饼赏月是中秋节。'],
 ['说春节活动','We ___ dumplings at Spring Festival.','eat','eats','eating','主语是 we，用动词原形。'],
 ['回答昨天收到礼物','Did you get a gift? Yes, I ___.','did','do','got','用 Did 提问就用 did 回答。'],
 ['回祝对方','Happy New Year! — The same ___ you!','to','for','with','固定说法 The same to you.'],
 ['找出 i 读字母名的词','嘴巴滑一下','night','gift','wish','night 里的 i 读字母 I 的音。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'dawn',
 title:'英语云端王国·第二季', grade:'五年级上册', icon:'🌤️', key:'english-yl5a-1',
 blurb:'调作息、说心情、聊爱好、学砍价。飞回云端王国，用英语把日子安排明白。',
 edition:'苏教译林版', anchor:'english-yilin',
 map:'map-92bc03e12d58ccc1.webp',
 titles:['作息飞行队','心情热气球','爱好翻翻乐','安全猜猜看','周末小邮差','合作小邮差','购物挑挑看','节日捉迷藏'],
 modes:['flight','floaters','memory','pictures','post','post','pictures','flight','storm'],
 rooms:[0,3,2,1,3,0,1,3,2]
}
// 沿用云端王国那张图，每格的热点都是画面里真实画着的东西。
const landmarks=[
[393,40,[518,181,'clock','钟','The clock says nine.','钟上显示九点。'],[614,260,'lamp','灯','Turn off the lamp before bed.','睡前把灯关掉。'],[681,177,'bear','熊','The bear sleeps early.','小熊睡得早。'],[742,261,'bed','床','Make your bed every morning.','每天早上整理床铺。']],
[393,436,[525,533,'sun','太阳','The sun makes me happy.','太阳让我开心。'],[544,666,'rain','雨','Rain days can feel sad.','下雨天会让人有点难过。'],[695,606,'umbrella','雨伞','Take an umbrella and smile.','带把伞，笑一笑。'],[652,724,'duck','鸭子','The duck looks calm.','鸭子看起来很平静。']],
[0,40,[142,184,'globe','地球仪','Collecting maps is my hobby.','收集地图是我的爱好。'],[251,143,'music','音乐','She enjoys music every day.','她每天都享受音乐。'],[301,231,'art','美术','Art club meets on Friday.','美术社团周五活动。'],[107,283,'book','书','Reading is a quiet hobby.','阅读是个安静的爱好。']],
[1212,40,[1372,184,'panda','熊猫','The panda warms up first.','熊猫先热身。'],[1506,150,'goal','球门','Don\u2019t climb the goal.','不要爬球门。'],[1419,278,'football','足球','Play football on the grass.','在草地上踢足球。'],[1555,282,'basketball','篮球','Catch the basketball carefully.','小心地接住篮球。']],
[824,40,[930,231,'rabbit','兔子','The rabbit rests at weekends.','兔子周末休息。'],[1035,152,'calendar','日历','Mark Saturday on the calendar.','在日历上标出星期六。'],[1125,236,'week','星期','A week has two weekend days.','一周有两天周末。'],[978,298,'read','阅读','I read in the park on Sundays.','周日我在公园看书。']],
[0,436,[108,658,'train','火车','Let\u2019s build the train together.','我们一起搭这列火车。'],[181,580,'teddy bear','玩具熊','Share the teddy bear with him.','把玩具熊和他分享。'],[294,573,'robot','机器人','Whose turn is it to move the robot?','轮到谁动机器人了？'],[329,696,'blocks','积木','We need more blocks.','我们还需要一些积木。']],
[1212,436,[1455,500,'hat','帽子','How much is the hat?','这顶帽子多少钱？'],[1403,680,'dress','连衣裙','This dress is too expensive.','这条裙子太贵了。'],[1523,708,'boots','靴子','Can I try on the boots?','我能试穿这双靴子吗？'],[1584,651,'scarf','围巾','The scarf is cheaper today.','围巾今天便宜一些。']],
[824,436,[901,569,'autumn','秋天','Mid-Autumn Festival is in autumn.','中秋节在秋天。'],[1033,573,'snow','雪','Snow comes before Spring Festival.','春节前会下雪。'],[1092,667,'snowman','雪人','We made a snowman last year.','去年我们堆了个雪人。'],[1168,571,'spring','春天','Spring Festival welcomes spring.','春节迎接春天。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
