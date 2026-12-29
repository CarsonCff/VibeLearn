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
const voices={"@Christmas":"assets/english-3a/voice/b797c65af14172af.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@Mid-Autumn":"assets/english-3a/voice/0e66e9eeddd674f3.mp3","@Saturday":"assets/english-3a/voice/9f5fa49cbb7f763e.mp3","@Spring Festival":"assets/english-3a/voice/a7a9369f373fc486.mp3","@Sunday":"assets/english-3a/voice/5169c952286e9a18.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@afraid":"assets/english-3a/voice/49d5ca14453d54c1.mp3","@agree":"assets/english-3a/voice/e605aec50b47ef51.mp3","@alone":"assets/english-3a/voice/9474ed21d8418b61.mp3","@always":"assets/english-3a/voice/2e7dee6cc292457e.mp3","@angry":"assets/english-3a/voice/440046264a55ba83.mp3","@apologise":"assets/english-3a/voice/bbb53539221dbe36.mp3","@argue":"assets/english-3a/voice/786ba4aab191ce6a.mp3","@art":"assets/english-3a/voice/132189767e3ddb57.mp3","@bad":"assets/english-3a/voice/80a62bbdee0d93dc.mp3","@because":"assets/english-3a/voice/2be089628d1601a1.mp3","@before":"assets/english-3a/voice/b247b45319e94e06.mp3","@better":"assets/english-3a/voice/f898e0e91279968f.mp3","@brush":"assets/english-3a/voice/f7fa1716402959ac.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@buy":"assets/english-3a/voice/1243277d6338b4f5.mp3","@calm":"assets/english-3a/voice/9fe69c4a831fccde.mp3","@card":"assets/english-3a/voice/fdb9c716b4ad7547.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@celebrate":"assets/english-3a/voice/47cf2444710f8cef.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@cheap":"assets/english-3a/voice/2350eab17eb322d7.mp3","@cheer up":"assets/english-3a/voice/90f7eb46457a289b.mp3","@chess":"assets/english-3a/voice/440a19f788af6429.mp3","@choose":"assets/english-3a/voice/7595c1098370e8ea.mp3","@cinema":"assets/english-3a/voice/1845c58847234bf9.mp3","@club":"assets/english-3a/voice/1dbfa0f096a4b355.mp3","@collect":"assets/english-3a/voice/bc79d60b05645dc5.mp3","@compare":"assets/english-3a/voice/63ff93face6279e0.mp3","@dance":"assets/english-3a/voice/7e9cbbb3163ba6b1.mp3","@danger":"assets/english-3a/voice/9c119a4b807c0c5a.mp3","@deep":"assets/english-3a/voice/3da72911c018bdfb.mp3","@deep breath":"assets/english-3a/voice/51196d1aef71aff9.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@draw":"assets/english-3a/voice/28f6c62b31e12380.mp3","@dumpling":"assets/english-3a/voice/d218a147bb2bec50.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@enough":"assets/english-3a/voice/43a17da67a60049a.mp3","@excited":"assets/english-3a/voice/a88849e168048344.mp3","@expensive":"assets/english-3a/voice/ce06a9685aa38578.mp3","@fair":"assets/english-3a/voice/1a01ad3558a56c0f.mp3","@fall":"assets/english-3a/voice/9ec4c977466348f2.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","@feel":"assets/english-3a/voice/4fe8be9e0b7e522e.mp3","@festival":"assets/english-3a/voice/17d12d4b251a2b94.mp3","@forgive":"assets/english-3a/voice/381e843a942ef5f4.mp3","@free":"assets/english-3a/voice/d9b291f11dc2b0f6.mp3","@gift":"assets/english-3a/voice/31ac5f9d71f0f92b.mp3","@good":"assets/english-3a/voice/08a451d850208c72.mp3","@grow":"assets/english-3a/voice/56c760f93b223ebf.mp3","@habit":"assets/english-3a/voice/cabd1513065f5c32.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","@helmet":"assets/english-3a/voice/0ebb95d4914c9be7.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@hobby":"assets/english-3a/voice/f8e5e4528ee072f9.mp3","@homework":"assets/english-3a/voice/98620afd65fe5d8a.mp3","@hurt":"assets/english-3a/voice/a75093c9dd080796.mp3","@ice":"assets/english-3a/voice/4d43d975e5e07f7e.mp3","@idea":"assets/english-3a/voice/2cc651e7bc930fde.mp3","@interesting":"assets/english-3a/voice/c2fede5699b0fddc.mp3","@join":"assets/english-3a/voice/b19b435e7b744e3f.mp3","@keep":"assets/english-3a/voice/a771637cf95cffa9.mp3","@kite":"assets/english-3a/voice/2290ccfd92abff68.mp3","@knee":"assets/english-3a/voice/fc274c91ed6e4484.mp3","@lantern":"assets/english-3a/voice/656c6c79d858a9d0.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@library":"assets/english-3a/voice/f9bbfd523408fae3.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@list":"assets/english-3a/voice/b1da876552da0cef.mp3","@listen":"assets/english-3a/voice/aac6c3eab9d7a818.mp3","@lucky":"assets/english-3a/voice/8af79114b231af15.mp3","@model":"assets/english-3a/voice/e24606c2b4104378.mp3","@money":"assets/english-3a/voice/3758041bcfe442e3.mp3","@moon":"assets/english-3a/voice/9bd0e1ad161600d7.mp3","@mooncake":"assets/english-3a/voice/a242034f0ec03cea.mp3","@music":"assets/english-3a/voice/523ec266675ef55e.mp3","@must":"assets/english-3a/voice/cd6241a6d6669c8a.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","@nervous":"assets/english-3a/voice/902867a504ec0110.mp3","@never":"assets/english-3a/voice/7bb511c8a1e4e080.mp3","@often":"assets/english-3a/voice/d650a6019f6d2204.mp3","@others":"assets/english-3a/voice/7bc5c75d5a302907.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@park":"assets/english-3a/voice/db767aaac835e757.mp3","@patient":"assets/english-3a/voice/42f323c31ea53c65.mp3","@piano":"assets/english-3a/voice/b364e41aee3fc370.mp3","@picnic":"assets/english-3a/voice/2b25c5449dc1a86a.mp3","@plan":"assets/english-3a/voice/b241fc9c0c0dc85c.mp3","@play":"assets/english-3a/voice/07164017364f6119.mp3","@polite":"assets/english-3a/voice/9c1e7e323ba3a9a9.mp3","@price":"assets/english-3a/voice/07f5255626068b85.mp3","@problem":"assets/english-3a/voice/4a4fa7992d0fb504.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@push":"assets/english-3a/voice/549bbae5d507cb1f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@read":"assets/english-3a/voice/9d27b9711bb660b2.mp3","@red":"assets/english-3a/voice/9b9931fb6eeb18df.mp3","@relax":"assets/english-3a/voice/6b61514116b79672.mp3","@ride":"assets/english-3a/voice/80e48cd5d71ad21e.mp3","@round":"assets/english-3a/voice/d7b680f4c2eb9fa6.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","@run":"assets/english-3a/voice/bfda9217d008d898.mp3","@sad":"assets/english-3a/voice/ec4ca990b55e6d87.mp3","@safe":"assets/english-3a/voice/26e1920b7cc02903.mp3","@sell":"assets/english-3a/voice/0135e4c8fa53b08a.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@shop":"assets/english-3a/voice/e81ad3db150a034d.mp3","@shopping":"assets/english-3a/voice/622e622b7e8a853e.mp3","@should":"assets/english-3a/voice/7db353c8a0fcc9be.mp3","@sing":"assets/english-3a/voice/1bb2879e6e1f756d.mp3","@size":"assets/english-3a/voice/2fea701e2e25f150.mp3","@sleep":"assets/english-3a/voice/1de73b40a143785b.mp3","@smile":"assets/english-3a/voice/0236c06256c26fe9.mp3","@solve":"assets/english-3a/voice/4332112de347b88c.mp3","@sometimes":"assets/english-3a/voice/f7e3bf4fb7b31f6b.mp3","@stamp":"assets/english-3a/voice/9eea8a4012b102b8.mp3","@stay":"assets/english-3a/voice/4ed2985292ea587b.mp3","@talk":"assets/english-3a/voice/cf7ed5328d67749b.mp3","@team":"assets/english-3a/voice/9fbccd58c312d121.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@tired":"assets/english-3a/voice/7b686ec48bdf965f.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@tooth":"assets/english-3a/voice/bdcddd2af2eaefef.mp3","@trust":"assets/english-3a/voice/7a05aad1c252f3f4.mp3","@try on":"assets/english-3a/voice/23db9b20438865a2.mp3","@turn":"assets/english-3a/voice/e819b50c95cb5e41.mp3","@usually":"assets/english-3a/voice/bd24583d3c75be91.mp3","@visit":"assets/english-3a/voice/9aa0efa44a3daed6.mp3","@wake up":"assets/english-3a/voice/c04c355c7f5c6138.mp3","@want":"assets/english-3a/voice/96713ee29f26a0a5.mp3","@warm up":"assets/english-3a/voice/6c454dc0cbda3a0e.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@wear":"assets/english-3a/voice/8b862b0c8f9a1884.mp3","@weekend":"assets/english-3a/voice/1ee7e86afd7c9bba.mp3","@wish":"assets/english-3a/voice/45bd8977df482413.mp3","@worry":"assets/english-3a/voice/91bf9d1b5c935435.mp3","@write":"assets/english-3a/voice/0638aedd5614fc2d.mp3","@yuan":"assets/english-3a/voice/234e42fb16a260de.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A week has two weekend days.":"assets/english-3a/voice/ea1e3575eeda6c22.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you free on Saturday?":"assets/english-3a/voice/ad4fc27ec3a8d8ee.mp3","Art club meets on Friday.":"assets/english-3a/voice/ca4d1086f5ea01ae.mp3","At weekends":"assets/english-3a/voice/148d8486cb25ffd5.mp3","Because I lost my pen.":"assets/english-3a/voice/16c3479396cfaf4c.mp3","Because it’s Mid-Autumn Festival.":"assets/english-3a/voice/6047753314606b1e.mp3","Can I try on the boots?":"assets/english-3a/voice/3ccd5b7b255e46d7.mp3","Catch the basketball carefully.":"assets/english-3a/voice/9a40a3ad5ded611d.mp3","Christmas":"assets/english-3a/voice/e30d68334a4e4d06.mp3","Collecting maps is my hobby.":"assets/english-3a/voice/c650da3c78dce514.mp3","Did you fly a kite yesterday?":"assets/english-3a/voice/2c5bc2c5825cca47.mp3","Did you get any gifts?":"assets/english-3a/voice/bda09ceff0ac8ccc.mp3","Do you brush your teeth twice a day?":"assets/english-3a/voice/a95349ba428fb44b.mp3","Do you need a new hat?":"assets/english-3a/voice/83dbe31e08895aa9.mp3","Does your sister play the piano?":"assets/english-3a/voice/f531fed7ce0cf3ea.mp3","Don’t be nervous.":"assets/english-3a/voice/897227cd8f411cc0.mp3","Don’t be 后面接表示状态的词。":"assets/english-3a/voice/34d98cc676bd4ae6.mp3","Don’t climb the goal.":"assets/english-3a/voice/fd7e440a04304dd5.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Getting along with others":"assets/english-3a/voice/b43a60d2f5c103fd.mp3","Good habits":"assets/english-3a/voice/c299d8fcee6dc655.mp3","Good idea. You start.":"assets/english-3a/voice/101f909f43f93e10.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Happy New Year!":"assets/english-3a/voice/067df50569e3ab63.mp3","He is never late for school.":"assets/english-3a/voice/fb5777c72c3d76f3.mp3","He is running by the pool.":"assets/english-3a/voice/ddd00b9dabca42f1.mp3","Hobbies":"assets/english-3a/voice/b7adfa8be0161ab4.mp3","How about the library?":"assets/english-3a/voice/20a2e3e056df6dd0.mp3","How about 后面接名词或动词 ing。":"assets/english-3a/voice/b36108b047ea83e5.mp3","How can we solve this?":"assets/english-3a/voice/b9e8a409a8020a71.mp3","How do you feel today?":"assets/english-3a/voice/c8eb2df0b82a6e3f.mp3","How much is the hat?":"assets/english-3a/voice/cb0e43c78c19c97d.mp3","How much is this scarf?":"assets/english-3a/voice/ff05f128902cc087.mp3","How much 问价钱。":"assets/english-3a/voice/6f31076bfe520f1e.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I always go to bed at nine.":"assets/english-3a/voice/a7a5fdfd0a67b8dd.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I collect stamps from many countries.":"assets/english-3a/voice/e462f97eef5d72e7.mp3","I collect stamps.":"assets/english-3a/voice/7cc8fb3fbd150992.mp3","I don’t agree with you.":"assets/english-3a/voice/50e53ccbf88308c9.mp3","I feel excited!":"assets/english-3a/voice/1b5d0815639e8ef1.mp3","I feel good":"assets/english-3a/voice/22aa25878ffe917f.mp3","I helped my mum cook.":"assets/english-3a/voice/94fac5c8e30d5a54.mp3","I hurt my knee.":"assets/english-3a/voice/610f2717cdc0757f.mp3","I like playing chess.":"assets/english-3a/voice/cc76f0371e22e6bf.mp3","I like reading and drawing.":"assets/english-3a/voice/5bb8ac2806556e3d.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I often visit my grandparents.":"assets/english-3a/voice/8835b14ff1538c2f.mp3","I read in the park on Sundays.":"assets/english-3a/voice/ac07fbea738b6a49.mp3","I went to bed too late.":"assets/english-3a/voice/460d6feba87ddff5.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","It’s OK. Let’s try again.":"assets/english-3a/voice/e44334c0f59b58de.mp3","It’s forty yuan.":"assets/english-3a/voice/dd482c7e9022b1d2.mp3","I’m sorry I shouted.":"assets/english-3a/voice/f893dc0cd3e443d3.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Let’s build it together.":"assets/english-3a/voice/353144554ea815ca.mp3","Let’s build the train together.":"assets/english-3a/voice/4cd4deaf9f3d9624.mp3","Let’s go to the school nurse.":"assets/english-3a/voice/7767e6386bc1c8c1.mp3","Let’s have a picnic.":"assets/english-3a/voice/f09f1802e6910c47.mp3","Let’s listen to everyone first.":"assets/english-3a/voice/b403c0651e559df2.mp3","Let’s 后面接动词原形。":"assets/english-3a/voice/c606365a788e6541.mp3","Make your bed every morning.":"assets/english-3a/voice/b163167062fded0e.mp3","Mark Saturday on the calendar.":"assets/english-3a/voice/103ca063ea2e4b00.mp3","Mid-Autumn":"assets/english-3a/voice/eae8fd805748809e.mp3","Mid-Autumn Festival is in autumn.":"assets/english-3a/voice/24bdbdde7558b8fb.mp3","Must we wear a helmet?":"assets/english-3a/voice/3a6bc21a465d8e59.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No. I just want one.":"assets/english-3a/voice/9ffe94e95c1f68ea.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Play football on the grass.":"assets/english-3a/voice/25b4dc846c0ef1e3.mp3","Rain days can feel sad.":"assets/english-3a/voice/050cb18bdd62f465.mp3","Reading is a quiet hobby.":"assets/english-3a/voice/1576aae7d72cf76d.mp3","Safety first":"assets/english-3a/voice/417f60b453907092.mp3","Saturday":"assets/english-3a/voice/4b13703a9a263abb.mp3","Share the teddy bear with him.":"assets/english-3a/voice/76bbb0993e07fa5a.mp3","She enjoys music every day.":"assets/english-3a/voice/89bc3fc30d31017d.mp3","Shopping smart":"assets/english-3a/voice/5a72b406c19c1aa9.mp3","Should we warm up first?":"assets/english-3a/voice/f41bcdbfb62d97a6.mp3","Snow comes before Spring Festival.":"assets/english-3a/voice/29ca7cfa81523ab6.mp3","Spring Festival":"assets/english-3a/voice/bffa650af051adb1.mp3","Spring Festival welcomes spring.":"assets/english-3a/voice/031d443701f883b6.mp3","Sunday":"assets/english-3a/voice/46adda83c840af65.mp3","Sure. What size do you take?":"assets/english-3a/voice/4ec68c80254cf612.mp3","Take an umbrella and smile.":"assets/english-3a/voice/d525e11dee1fc3df.mp3","Thanks. I’ll take a deep breath.":"assets/english-3a/voice/e26f18f62106dc99.mp3","That’s a good habit.":"assets/english-3a/voice/915f87debbb6eb49.mp3","That’s dangerous. Tell him to walk.":"assets/english-3a/voice/746876d3f5797e7c.mp3","That’s fine. Tell me why.":"assets/english-3a/voice/51d52451d483d2f9.mp3","The bear sleeps early.":"assets/english-3a/voice/d46a65fad608f089.mp3","The clock says nine.":"assets/english-3a/voice/a4ef361464850fe4.mp3","The duck looks calm.":"assets/english-3a/voice/961903243e3a5113.mp3","The panda warms up first.":"assets/english-3a/voice/bb7f8669bb756e3e.mp3","The rabbit rests at weekends.":"assets/english-3a/voice/ac8ed4ff1385d930.mp3","The red one is cheaper.":"assets/english-3a/voice/0958b8e5c5a7ba8c.mp3","The same to you!":"assets/english-3a/voice/378175cc6d04ec2c.mp3","The scarf is cheaper today.":"assets/english-3a/voice/79c6c5af803be3a6.mp3","The sun makes me happy.":"assets/english-3a/voice/a6e10ccf37f995c3.mp3","This dress is too expensive.":"assets/english-3a/voice/2319bc782eb0b49a.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Turn off the lamp before bed.":"assets/english-3a/voice/da3466a38fd0cc19.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We love festivals":"assets/english-3a/voice/85f250c55dcc0d53.mp3","We made a snowman last year.":"assets/english-3a/voice/7280677ea4b10b74.mp3","We need more blocks.":"assets/english-3a/voice/6d7863c0f1339344.mp3","We visit our family and eat dumplings.":"assets/english-3a/voice/4e125ad7d9addcce.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are your hobbies?":"assets/english-3a/voice/6b723ff6a6e02213.mp3","What do you collect?":"assets/english-3a/voice/5bc22d10c301cbb1.mp3","What do you do at Spring Festival?":"assets/english-3a/voice/791836d88bf12695.mp3","What do you do at weekends?":"assets/english-3a/voice/4c6d6165c94e1e5f.mp3","What time do you go to bed?":"assets/english-3a/voice/47ec761d0991a27e.mp3","Where shall we go?":"assets/english-3a/voice/497195394caaa65a.mp3","Whose turn is it to move the robot?":"assets/english-3a/voice/67ccc98ea80ebf48.mp3","Why are you sad?":"assets/english-3a/voice/97f3cfdb7189bbe7.mp3","Why are you tired today?":"assets/english-3a/voice/ef9d9d107b63f24f.mp3","Why is the moon so round tonight?":"assets/english-3a/voice/653b32772379ed75.mp3","Would you like to join the art club?":"assets/english-3a/voice/72a4c4a1c4543117.mp3","Would you like to 后面接动词原形。":"assets/english-3a/voice/0603c1bb00e085a3.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I did. It was windy.":"assets/english-3a/voice/22f182b3987c7bc8.mp3","Yes, I got a new book.":"assets/english-3a/voice/9f7b82531e8583db.mp3","Yes, I’d love to.":"assets/english-3a/voice/4178e422932f567f.mp3","Yes, she plays every evening.":"assets/english-3a/voice/c767bee77865953d.mp3","Yes, we should. It takes five minutes.":"assets/english-3a/voice/4c120d31bab2f45d.mp3","Yes, you must. It keeps you safe.":"assets/english-3a/voice/e22a729fd29c0397.mp3","Yes. Before breakfast and before bed.":"assets/english-3a/voice/660fbbbe0dfd67d4.mp3","Yes. Let’s have a picnic.":"assets/english-3a/voice/d41f11ac764fa982.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You look proud today.":"assets/english-3a/voice/5adce0ce2f6a2000.mp3","You should warm up first.":"assets/english-3a/voice/910e0d6c5b9a2591.mp3","afraid":"assets/english-3a/voice/2d42ac6dc1cb4bf2.mp3","agree":"assets/english-3a/voice/dadf61fade50587e.mp3","agree with 后面接人。":"assets/english-3a/voice/32a28dee529e4644.mp3","alone":"assets/english-3a/voice/825a9a23dd76c1d7.mp3","always":"assets/english-3a/voice/d4f85dfd7e23b765.mp3","always 放在实义动词前面。":"assets/english-3a/voice/07e5ff9db35ca835.mp3","angry":"assets/english-3a/voice/b36fbd033b5cd00c.mp3","apologise":"assets/english-3a/voice/b0a74dccc96059f6.mp3","argue":"assets/english-3a/voice/358d201cf5f7bcec.mp3","art":"assets/english-3a/voice/739b22a7d88cb54d.mp3","at weekends 表示每个周末。":"assets/english-3a/voice/a61b8a280d69b03b.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","bad":"assets/english-3a/voice/578acea8dac7091e.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","basketball":"assets/english-3a/voice/0414b3a7d7f28242.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","because":"assets/english-3a/voice/e6753380e80eefd7.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","before":"assets/english-3a/voice/5b5eab2103a34921.mp3","best":"assets/english-3a/voice/0bca0d6566cad38b.mp3","better":"assets/english-3a/voice/a06a1713c8c8a121.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","bike":"assets/english-3a/voice/11a8930dfc2601c5.mp3","blocks":"assets/english-3a/voice/9a3942a0eb550f7e.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","boots":"assets/english-3a/voice/9b0d2e6ed6ed8360.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","buy":"assets/english-3a/voice/df12f3d4ccc3c72d.mp3","calendar":"assets/english-3a/voice/a13dbe0223639c9b.mp3","calm":"assets/english-3a/voice/416a148b5f9de11d.mp3","car":"assets/english-3a/voice/559912dc5278ebd1.mp3","card":"assets/english-3a/voice/5296c1b9e9e7b4aa.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","celebrate":"assets/english-3a/voice/2046261369494199.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","cheap":"assets/english-3a/voice/2a5ca1f1094392d2.mp3","cheaper 是 cheap 的比较级。":"assets/english-3a/voice/b3a1625e0ad9e667.mp3","cheer up":"assets/english-3a/voice/eb98cbe695783067.mp3","chess":"assets/english-3a/voice/ed50934b4630943e.mp3","choose":"assets/english-3a/voice/0bea22f0ea555089.mp3","cinema":"assets/english-3a/voice/0af72e46562f5b80.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","club":"assets/english-3a/voice/10850dab30b89e17.mp3","collect":"assets/english-3a/voice/0a18dc8c2954aa73.mp3","collect 后面接复数，表示收集一类东西。":"assets/english-3a/voice/d6ab2974ed6264aa.mp3","compare":"assets/english-3a/voice/0c80d40d8c5afab6.mp3","dance":"assets/english-3a/voice/fe515c33e5dc8129.mp3","danger":"assets/english-3a/voice/e92869a7449e5cc1.mp3","dangerous 是危险的，是 danger 的形容词。":"assets/english-3a/voice/86532cf9331dcd81.mp3","deep":"assets/english-3a/voice/92134313eb086c67.mp3","deep breath":"assets/english-3a/voice/a2688b1c7229f941.mp3","draw":"assets/english-3a/voice/a56b93de2d1ef9b7.mp3","dress":"assets/english-3a/voice/1f7931910a79682a.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","dumpling":"assets/english-3a/voice/aa35982289f0dcf7.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","enough":"assets/english-3a/voice/a47e697fef7c233c.mp3","excited":"assets/english-3a/voice/07cdf698856123c9.mp3","expensive":"assets/english-3a/voice/2568e885b06ae5c8.mp3","fair":"assets/english-3a/voice/81d8856ec6cfdd74.mp3","fall":"assets/english-3a/voice/9618b13260dd57be.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","feel":"assets/english-3a/voice/1df506e0d9bb7a03.mp3","feel 后面直接加描述心情的词。":"assets/english-3a/voice/272cae09446d97ab.mp3","festival":"assets/english-3a/voice/d72c936a722b9b08.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","football":"assets/english-3a/voice/c9af8301a2c5a127.mp3","forgive":"assets/english-3a/voice/eedf33fc5c05d263.mp3","free":"assets/english-3a/voice/8dc6987ec96dc4b6.mp3","gift":"assets/english-3a/voice/bce4be9437abcdc6.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","goal":"assets/english-3a/voice/f2e7dbd4781278c9.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","got 是 get 的过去式。":"assets/english-3a/voice/4c3d81a75b1dc956.mp3","grow":"assets/english-3a/voice/369757475e29e32e.mp3","habit":"assets/english-3a/voice/6095a915504b2e78.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","helmet":"assets/english-3a/voice/68c9b746e45768ed.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","hill":"assets/english-3a/voice/0fdc737b7b992e14.mp3","hobbies 用复数。like 后面的动词加 ing。":"assets/english-3a/voice/6cd9a9d0735ee5de.mp3","hobby":"assets/english-3a/voice/52ce14758b37adb1.mp3","home":"assets/english-3a/voice/72ac74c45824e55d.mp3","homework":"assets/english-3a/voice/314be9c077421050.mp3","hurt":"assets/english-3a/voice/01f5bf77b5394b29.mp3","hurt 的过去式和原形一样。":"assets/english-3a/voice/8e965384eb032fc7.mp3","ice":"assets/english-3a/voice/6c22d77344426369.mp3","idea":"assets/english-3a/voice/2c9f4367b2b28235.mp3","interesting":"assets/english-3a/voice/5c803504d8167f4f.mp3","join":"assets/english-3a/voice/5ebca46044424c57.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","kite":"assets/english-3a/voice/5dc6c0e69d70b7b8.mp3","knee":"assets/english-3a/voice/a2d2e5bce776595c.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","lantern":"assets/english-3a/voice/b4c2448606c41605.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","library":"assets/english-3a/voice/a72d3dc0c9ee25c5.mp3","light":"assets/english-3a/voice/671474052b515b0b.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","list":"assets/english-3a/voice/49f92d9ed21c59c6.mp3","listen":"assets/english-3a/voice/16cb2db1f2d98e1c.mp3","look 后面加形容词，表示看起来怎么样。":"assets/english-3a/voice/e27b6df2aa33e14a.mp3","lucky":"assets/english-3a/voice/5dc81d12ab23b87e.mp3","model":"assets/english-3a/voice/df2bf19422f749ac.mp3","money":"assets/english-3a/voice/c8284910f9a4678c.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","moon":"assets/english-3a/voice/c8aad6eed075fac9.mp3","mooncake":"assets/english-3a/voice/0967ef37afe2e0ae.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","must":"assets/english-3a/voice/283cf007eee23776.mp3","must 表示必须，回答用 Yes, you must.":"assets/english-3a/voice/599933f950eebe26.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","need 是需要，want 是想要，别混。":"assets/english-3a/voice/7c8c86bce701db5d.mp3","nervous":"assets/english-3a/voice/497a91b4819c31b9.mp3","never":"assets/english-3a/voice/6a91d3d01aab58a9.mp3","never 表示从不，本身已有否定的意思。":"assets/english-3a/voice/b6c4a45c4e829201.mp3","night":"assets/english-3a/voice/eabe92c700a131e4.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","often":"assets/english-3a/voice/b474d7ab0badd25e.mp3","others":"assets/english-3a/voice/efa9c1672da22827.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","park":"assets/english-3a/voice/bedce5e338a76a3b.mp3","patient":"assets/english-3a/voice/7e2fe3c954a1a691.mp3","piano":"assets/english-3a/voice/c0e6a456a8e3f75f.mp3","picnic":"assets/english-3a/voice/5d7b4b99e4b907de.mp3","plan":"assets/english-3a/voice/d2fe9b6fa15a9527.mp3","play":"assets/english-3a/voice/ac6d2bef1d64a81d.mp3","polite":"assets/english-3a/voice/029f7831efdc07e6.mp3","price":"assets/english-3a/voice/bd2dda1d11a7a4f1.mp3","problem":"assets/english-3a/voice/22c8ead024450e43.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","push":"assets/english-3a/voice/f24ea718a81d2576.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rain":"assets/english-3a/voice/e3f9d674612e5017.mp3","read":"assets/english-3a/voice/49683512b0a5fe38.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","relax":"assets/english-3a/voice/295e365046d87f66.mp3","ride":"assets/english-3a/voice/3e500837f9fe6505.mp3","robot":"assets/english-3a/voice/9a7ca0ee9b5dd036.mp3","round":"assets/english-3a/voice/8fb1dd597660da55.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","run":"assets/english-3a/voice/cdb5077b07b76afa.mp3","sad":"assets/english-3a/voice/28a154e80f116a96.mp3","safe":"assets/english-3a/voice/f0e558c9b8b3a857.mp3","scarf":"assets/english-3a/voice/b48bb64089773b40.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","sell":"assets/english-3a/voice/6a9a368603887435.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","shopping":"assets/english-3a/voice/b665dc8e7b0d7d69.mp3","should":"assets/english-3a/voice/e9e5f3afbc660b84.mp3","should 表示应该，语气比 must 轻。":"assets/english-3a/voice/235db096dd569c42.mp3","sing":"assets/english-3a/voice/c6158362540b608e.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","size":"assets/english-3a/voice/021e6d981cf0098a.mp3","sleep":"assets/english-3a/voice/1c72c549d0a02aeb.mp3","smile":"assets/english-3a/voice/d66e7b1e0aa0ae78.mp3","snow":"assets/english-3a/voice/44381099dd7f3a93.mp3","snowman":"assets/english-3a/voice/bc3b709138c1718d.mp3","sock":"assets/english-3a/voice/954168ccb1d16494.mp3","solve":"assets/english-3a/voice/c89a389e5f01a2e4.mp3","solve a problem 是解决问题。":"assets/english-3a/voice/f31390136416a3d2.mp3","sometimes":"assets/english-3a/voice/dbba6a36188aefcf.mp3","spend":"assets/english-3a/voice/892cd8de8dfb9713.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","stamp":"assets/english-3a/voice/4dd2efecda1c8868.mp3","stay":"assets/english-3a/voice/3073e7cfeae82e09.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","talk":"assets/english-3a/voice/78b06708a127567f.mp3","team":"assets/english-3a/voice/016b27bbb3fbf54a.mp3","teddy bear":"assets/english-3a/voice/0e0c2112ed1f6154.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tired":"assets/english-3a/voice/a0f4eeca28c69158.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","tooth":"assets/english-3a/voice/600bd67f081dddc9.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","trust":"assets/english-3a/voice/dedb6ccf8c9c4965.mp3","try on":"assets/english-3a/voice/5ed0bdd5cbd2bf0c.mp3","try on 中间可以插入 them：try them on。":"assets/english-3a/voice/d7e42d0d49f1b324.mp3","turn":"assets/english-3a/voice/239426abaa1e0fa2.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","twice a day 是一天两次。":"assets/english-3a/voice/d05f4209cb43d513.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","usually":"assets/english-3a/voice/ee376c5d94ef3dc0.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","wake":"assets/english-3a/voice/87e9570443a3cc0b.mp3","wake up":"assets/english-3a/voice/1232b296c8c974f9.mp3","want":"assets/english-3a/voice/4ae0d7bf3f4a9de0.mp3","warm up":"assets/english-3a/voice/2a24fecd2515e93e.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","wear":"assets/english-3a/voice/aba86daf74beb171.mp3","week":"assets/english-3a/voice/fc52dc4d0b8003a5.mp3","weekend":"assets/english-3a/voice/865ead3e97cf6de1.mp3","went 是 go 的过去式，说昨天的事要用它。":"assets/english-3a/voice/70a6aca5f7829992.mp3","wish":"assets/english-3a/voice/b2f9b6b52019cc20.mp3","worry":"assets/english-3a/voice/59a8b297a19960de.mp3","write":"assets/english-3a/voice/8cb94a8f1a3f3c93.mp3","yuan":"assets/english-3a/voice/92bf9b2e0f804e16.mp3","乐器前面要加 the。回答时动词加 s。":"assets/english-3a/voice/e09e2a910a14c8af.mp3","具体某一天前面用 on。":"assets/english-3a/voice/69e4f2f64546a46f.mp3","出门前写一张购物清单，只买清单上的东西。比一比价钱，再决定买哪一个。":"assets/english-3a/voice/74c541317328d903.mp3","回祝别人可以说 The same to you!":"assets/english-3a/voice/8dd70369798d9a1f.mp3","小组里意见不同很正常。先听完对方说，再讲自己的想法，最后一起选一个办法。":"assets/english-3a/voice/8b0ad7308a22429f.mp3","心情像天气，会变。难过的时候深呼吸三次，再找人说一说，很快就会好一点。":"assets/english-3a/voice/0e1780e885c6e9eb.mp3","用 because 回答 why。":"assets/english-3a/voice/62e53b4a947e1ac3.mp3","用 because 引出原因。lost 是 lose 的过去式。":"assets/english-3a/voice/cd38a8658b4cf15c.mp3","睡前把书包收好，早上就不会手忙脚乱。说习惯常用 always、usually、often，放在动词前面。":"assets/english-3a/voice/5cded4382a7e5ec1.mp3","约朋友出门，先问 Are you free…? 再说 Let’s…。把时间和地点都说清楚。":"assets/english-3a/voice/8258da1e9f3c9a7c.mp3","节日活动用一般现在时来说。":"assets/english-3a/voice/020c2af235d6f54c.mp3","说别人的爱好时，动词要加 s：He likes drawing. 说自己则不用：I like drawing.":"assets/english-3a/voice/fbbde4457847205f.mp3","读 boots 和 school，嘴巴收圆，声音拉长。读 shop 和 sock，声音短。":"assets/english-3a/voice/f2743044fcfd06a8.mp3","读 feel 和 tree，两个 e 连着，声音拉长。读 red 和 best，声音短。":"assets/english-3a/voice/0f59d54c0299f5e1.mp3","读 ice 和 bike，嘴巴从大滑到小。读 big 和 hill，声音又短又紧。":"assets/english-3a/voice/54f1ea865b79ec24.mp3","读 late 和 wake，嘴巴先开后收，像在说字母 A。读 bad 和 habit，嘴巴张开就停，声音短。":"assets/english-3a/voice/d258c6126cabbdb7.mp3","读 light 和 night，嘴巴滑一下，像在说字母 I。读 gift 和 wish，声音又短又轻。":"assets/english-3a/voice/332c722226f7bee2.mp3","读 nose 和 home，嘴巴圆圆地滑出去。读 model 和 hobby，嘴巴张开，声音短。":"assets/english-3a/voice/2a563b616131bf8f.mp3","读 park 和 car，嘴巴张大，声音往后拖。读 cat 和 bag，声音短，马上收住。":"assets/english-3a/voice/490c88aa6ee359d0.mp3","读 team 和 need，声音拉长。读 help 和 spend，声音短促。":"assets/english-3a/voice/4ef79561c2a34ce4.mp3","过节时说祝福：Happy New Year! 收到礼物要说 Thank you. 节日的英文名前面常加 the。":"assets/english-3a/voice/95e8d67b81296e4d.mp3","运动前先热身，骑车一定戴头盔。提醒别人用 You should…，强调规定用 You must…。":"assets/english-3a/voice/49c9f7916437cd17.mp3","道歉后给出下一步，问题才算真的解决。":"assets/english-3a/voice/1bf84e3512b51a45.mp3","问过去的事用 Did，回答用 did。":"assets/english-3a/voice/fdf4a0c96e0fe055.mp3"};
const packs=["assets/english-3a/listen-f635e5338a045640.json","assets/english-3a/listen-3c3c42496d26e6ea.json","assets/english-3a/listen-bc0c5ae786e96808.json","assets/english-3a/listen-0b78e26ed3ac2c35.json","assets/english-3a/listen-d7fe96908fb383b4.json","assets/english-3a/listen-94e6b7c186885960.json","assets/english-3a/listen-8a3d3231d54f01ef.json","assets/english-3a/listen-abdf894a7623253b.json"];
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
const journeyModes=[flight,floaters,memory,pictures,post,post,pictures,flight,storm]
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
const fox='<img src="assets/english-3a/fox-2de009c3dfaefdcd.webp" onerror="this.onerror=null;this.src=&quot;data:image/webp;base64,UklGRigQAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSMAHAAAB8HbbtmnbtrWvKLflOZfNbdu2bdu2bc8+xty2bdu2bXt6Lg+knD+0Wmurvc8ZERMw7HUlnXLv1z1rgzRMVXGvIB1xj49vTfLiadrwvDfe94KStKdJ53jOH5OYbDlxivTUJLs/d+9jJO1J0uFP35K4mNtOOs+W4CT/3HQ+Sf1U7ifd4feJx+C8QGqSnhwXkx3vuorUSTrkSnd/8F0ue4DURzr6zYnr5G2TvhAwBpKVN19Q6iCd+0V/dJL1nz14UA/pRn9I3PTlKSf9LzQm2x57oDRFeuL2JLaTvEqapn2etRawqTi/2dAk3SQGbMDYyQ+uJrVpw4cSV7P7Yhq3SCd/JrFtWv597ITHBGxK46zO9leL9IbErTt+8voHXWZfqSJd7c+JixWcneee8MYw1cnXLiU1HPivuDlJ1n74uOOlkXT7XbFtjBtz2vknfLbN5ex6iFSQdP0tE8ZJ/v3kQ6RBut9aXMC0nH6hCd8euQGwnbxlo4ZhkK71KcI028kvry/pAWvxdMjqZdo2/rZQpGhjJ985QdK53uHEvbP2NN19Ne5JuHLb4X+Jay7hcX59Id35f4mbaXPy+dPivlm/Ytux/2qyjcdg56evTDwR2pzEvdYmnLw1dlMrSbzAYFpWL9uhSgVG06EDFCjbMIKcceG2c2xrotS9R2/Iv46RWo77T0zFIyr0YA5M+u7QdtTf44lQmifzoPIetW341aQyc2lMBxsb5znS0KKvBShAAcAAtplTR3Axd9XQ9paAW7FtXF24alYvO+VZcSOVPT5/OnTKXZIG7x0g71DboMustOG9IbnnpEP/VAIwDcyHci+y+zwaJuj9JRuPKc0dzzOf17QH1cxeIrlzhwudFkrFRZlrfn/IpEH6dGybirEzBUwLtpnPj/bRMO3esXF3sG1q4DoUmObcU5p23L/jOkwBaLOpTablG9MG6blNnj800G37idMGnWNrFoNCMzbUWrN68R560YhRESbBqCf0wFm5WIdBR/8+NtRcoAHABkMJam6Fgp3tJ/YYdAviZoz71jrj2rfUR69KagDes/OkXvu930UoYEMTHeiFnd3n0tBVOte2jAwu4yqeMx2W1Gv/z8QGU8MTmYaBAm0mfzhCQ1fpHXEZz5+Kcdes3VBDV+kZ8RhPpYEGXOubPFG9bk5pTAUbKOExNNkGGybN1Ekn/CNuBUY24CIVl2lhUr5+jnNu7CK9PbYNBcBTMMZjwLYpGcBVbANn7vz2CeeVOlyPgmFkoGRcB7DtUiueivOuj7+4g/TF2MZl7ArUABtsG9M2HdbX87Ael12NTQXb7uE6eM6Qsy89TXpm3L0FU1pA8g1JmvShUIECtSpFY4NtmI9zZ+noA6QJX4rrpT2bfELX/cJ/f/FIqe0DLd2hATBzyQ8PufN6kjxakhoelRSgCWijNlcKH7rc7tjOL2/y+HscqtqJW8LIQAGMJwKLUMyz3hMXk/zk3CoM0kNjSraNgR7Yph+mlLedb3fNzgelwiC9NLHBYzA2THJfKmCwnbxOd4sb88/DK4P08F0Jts3YZpqnUmrEtsmWpz74Fb9t+/1+tUG64Bt2JsniTMTVPP8zSdz084tKlWGQzvPoz/5rhcpi42q++NK4jI1t56xHtAySdNSXMgkoYUMHRmaE88tzfLXmCtl1ihoGaf9XrscTKY48YpptXE5+dk59s8kGO7leizbe9ttxEfrgEdOqyVeOk54/xXa4bNNR30ywjd1gG9zeLevPO0CDLnJWmsb57j5NOvxtSWxw+yTTJfndTaVBevD6pJx1bbUMg3TbnyQx2IxHACUY0SPZMTtSGqRbnhWbpvzvltLQLm240Zt+v248HVfBtmlJsmXz+aRhkG59epiQ759bGiZLuvx6ktjQVAVcpGH1F487SRok6f5nxhPzsxM19JSOfsI7vvDpj6/EdhJjw4iR65SS1+yj4hWu+HTi9uRTJ2hQj2HQ+AJnx+urp239/1m28Txz6s0kbbj550jiMZVsfag09Jd0yANesukZL3nmPV+02zCiArYpANj50f5HXOnbSWIKxtjO2deRhv7SiY/96h+37Nx5xsoKAbdjG5c8ztrP/uXEzRReLg29JV34/dtS9tzxOImnAvnTURo6Syfe+U3/T2zj3jAJdwTnwRo665hXbE3iVjq4qT/Ot/btpYv8LnGZFrBNDcM8AI+5njrpnH+Jq5hCX0yJTtjO26Shq/SpuAqMaMHUFjF/O05Dp3vGrYWFZVLOvKE66eA/tO3RySOloav0qNjU6EADBSpAA9hOXqRuG/8Qt/aYXnPTOHm+NHTWLdO2iCNGhhZy5kOlobP0/Ng2i0SDW/ObG0tDvzslXnyMTVPWr6hhjtIDfrE41AxuBud6cxmkGyaLMs/k6vN6UbzHJ98+aF7fa4BJsBDJ2luP1TCfk3c0jKFpIZO/vv4q0jCnq2ca1MAGG7rhfOYkScO8rtMALuJ2bLtfzn64NMxfh/+m5krXOaxeXMMi6lxfT6VInznmyYsx6ElTaII+0PI5aTEeUIIRLfQzYCj879h5qPV8p2WPvp4W9MazF7/4JZuWl166/JJNS5uXl2az2fJsaWlp9pLZ0kuXljfPZktLm1+6tLz5pcublmazFy/NNi8tbZptni0tb16+wjwAVlA4IEIIAADwJwCdASpkAGQAPvVipk6qpSMiM5iNCVAeiWwAxb/RBhScri2vBAkNbcJTURP0+j8TarigXeQ8ONMe0wXPGH0ehwdK4IfsujRyhfY/8Hnotn/TJCul6QXiGPuC1ga3chr0PeXWDNMTrl/bdgM1hY/av/+jA8hNKXHqwxTYy0ORETq/n9Ds9mNbhUsCzNnsba7+/s0vCXqCMfzx1eholcsh72ur4MSoBQ6caApLv0YnYu01MQingwbp4J/5XfV9IG/xJ4EmPkwJRqGMctjrCeFcoAxPOu9OwjB8v7BwHAs8ip4xNmP/9KHtIESwOZP99w3ClpPCY9W/K0EFvk/6+P0hiDMeRxVbH+X0z4ssTK8rjqAoHt7rHh70wgkXF/qik0MBPK6lAW55bULWNhjyNfPgtE12iU6+PYt/mDjRe4mulCwGKUmlDPXAAP73gNG8lnB0FNvxU5WxRALANydM4zepZ9/fvZU2zLpGtFTTdqltGsPIUmSKLieVzYZ/UBQUG9gm7TU7M2AG+zGSy22JEzIlRLIQFnFWuAj+9YAA2OstH9yirzkOtOM8Dx2WvRovDDr06e1FQW6Vby/b9jVQJeBvDmRT/XTgl8Ku/w1xPPkSquDV4PC1puWBI999zkyw9WUyW3qrh+C4fp5Jlhk7AqnKLcQHFHTb8SCtgPkcnriAE8Zq/b0bV67tsRLiGOevpbx3BVO7UtgcAt5CIgihAQrlqf5Kb0ENyOMung42z5AxBYJJYsuWOHh7uEkQH2+VTimlxUD2QFlMWCy8d9lndbt7DHdV2Lt6nJ21KrUeGYZBoVA4CEpjY/htDyoxq5QNpznI1nblQNv91uELbeYtQrVTeLa9MuQnwcXdltILHky/94erQcm2GLAmLn4YCChmxVGpR1gF0pF0Z7G7GWfSh+Ux1d8G3vW/lcYqj87MAUApzaosPsSC0sjykZXSIiHNyz40mqOT7KTazu/dSpeVze08jeI9K/Ah6jZg01n1gqdAoPTtbiLdhbIOqQFBg8jkqxJ5bU98mNdDiU7Qt4EYCyJKeoBNH0Mh2sPU6b5qNwvGeP/XT0gDCqxjP4aq7MGNSujsdJBcUtgRCSA4xlDC/FG6n/r8Jd6RyyfWWm2gBdG2yWmx8nQswlmdaYENBx7c43NrE4h48eboQj9+Sqrb/3gj4lat5CFt6iPdKK6vH2wdbUVD/g64WtUUiZJVIsfpqRNRRysDlDZDEm0G93cDqN9AMUOvRNZQHr1NpgM7BpfhiFGZhXr/KoL6hLHiV83WNwOFLtsvQwau7H+eYgkvuY6V94XC1SxmSkeodKslIy8nJdyGJjX73RGjK1++wc+ul/rTa1JsIyYMo7Uh4V+t+Ag0DteHdWlyzM04mGPuQzmwp3StcxhvbASPl0dPTICg4Eaf4clbRhnhAKsUw+BEjCUk/in5LL5/9cMzq8lQHlFMpvjPn0wzxAOTeoDM5Bl46yIn6l+7Si6v3lQqTglN6YKqCvXx4FdWR9Fzlv+XtCDLdQMJb6/gz6AOY1j/ewawC3AI7mLwUhawZMKx4IlrUvIBFz7Nc5o2VDzg9qLmCxsn0XfNjKFBE5Ebi1wnLupJgMSMu/Ua3Cei9sSdAzBzeO25COxqoavvJDhGaQWEuYk2xnbAfY9kb0ldvGbcpK3P8dBbuQ5uXCDT0EScTYrzIuv3XnoRTnmlJRnvgqI4jTNgXSSaE3ADCUv3+8bbZLSPSis1LRALYFWwFmO70xzRDDoZI+TANyQMYcgt6Re3JDvBIAPOAZw4vE8evESnGLxduplsdELvvT2ETWlcb3Nc9jLep36TKCYV3KczAdVoIPnrg7k49C2VOg0J6J/TPxvEdfTzeNxFX5I5hS129d4yhKOOukTJfWzEPn0KZCilPD5tHAkyaYy9hzhTEQgX8yppxjD2/KEct1+fkioU/eEDvY+9F6j2TEpRErnj4IvvID1Y3Fk9aoXLaxpJiYd3XDvG1DhZnu+tcZ5FSPFjmhnevIJgp1y0/sfA9LXO+9wQ1GcenoepiqtTXtNYRB/1QbSra0+gPdXRMdj9/Ti9wxzTE3HClUYw2umlk+Gd0Grmj9W3HKufcNUgqDY4GHnuHyCkH7EUyraTVcI82qViV7QYv8DTRS4ob5UgX70PwZH99RLplk5OP3TZk/l4ZRyStfPhFc+G8iy/GFMwTcjeTknrPyIGJ168CkTHjD63Tso7BRF8qVVNuAYVNMhKmKcKmTNj4mHfu+01D50oA+LJ4UBSfkcBv9AjS1kbbXFrNCfZgoJb1zAVXmQuYqShLZmgfDfOMGNVxN8JCre2Hbwd5P5cS6B35iydSvkej5raktPBcDz9wKfu0H+vrUiAyqHNjFsAf5IGhHRpJVq4yhan1DqbL1qt/wvFv7Mvre6MscHyGjegpvvuAEXHydpKNnW6NQaGEOmhJVXmsukn9omBNeykqoaiEo4niK95kKr+XaFQi6zqrWH4BXo2/i4Fd8JV8Wd9afXzTCPp/ZE/kgjyqqkN1M9KmeLnh+1IiWmwkid4MNIZj1X5Z72Gcl2iWRIB6Nd1S923N1g7jLS37fKnV4hX7lRvE/17a7a+fvji5G3bUKkyKb5c7Yamd1f/jAaU1GDx1j7wmqBLQhhQEClIHpGW0y9jD2BQWgBjElIJyWUzLuWa1+EtL5K3YDPgpf+jbPx/zkl0iCk06wF6bN+HrrZKaaNNJ10kq1UsdpWYtI7BtdgIvWCe7WyYaBU7wW/1B2AGioPiWD8jLJA6XQm49rqtk+GW3zxea642JZ3MZQCWK9hkuG3Oi3u8LHxszvIhG24AAAAAAA==&quot;" class="fox" alt="小狐狸可可">'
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
})({"map":"assets/english-3a/map-92bc03e12d58ccc1-dawn.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})