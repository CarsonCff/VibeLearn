// 译林版五年级下册 · 英语童话小镇
// 单元名依据教材目录：Cinderella / How do you come to school? / Asking the way /
// Seeing the doctor / Helping our parents / In the kitchen / Chinese festivals / Birthdays
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['星光剧场','Cinderella','读童话说过去的事',
 'Cinderella灰姑娘 prince王子 fairy仙女 ball舞会 dress连衣裙 shoe鞋子 fit合适 try试 midnight午夜 clock钟 carriage马车 beautiful美丽的 lost丢失 found找到 must必须 before在…之前 leave离开 story故事',
 'i:nice美好的 i:time时间 i:fit合适 i:six六','读 nice 和 time，嘴巴从大滑到小，声音拉得长。读 fit 和 six，嘴巴只张开一点，声音又短又快。',
 '挑故事里的三件事，用过去式各说一句，比如 She lost her shoe. 再按先后顺序排好。',
 ['What happened to Cinderella?','灰姑娘怎么了？','She lost one of her shoes.','她丢了一只鞋。','讲过去发生的事，动词要用过去式，lose 变成 lost。'],
 ['Why did she run away?','她为什么跑走了？','Because she had to go before midnight.','因为她必须在午夜前离开。','Did 提问时后面的动词用原形，回答原因用 Because 开头。'],
 ['Do the shoes fit you?','这双鞋你穿着合适吗？','No, they are too small for me.','不合适，对我来说太小了。','fit 是尺寸合适。too 加形容词表示“太……了”。'],
 ['Can the fairy help her?','仙女能帮她吗？','Yes, she can make a new dress.','能，她会变出一条新裙子。','can 后面接动词原形，表示“能够”。'],
 'The clock is on the wall.'],

 ['晨光学校','How do you come to school?','说说上学的方式',
 'come来 school学校 by乘坐 bus公交车 bike自行车 car小汽车 metro地铁 train火车 taxi出租车 plane飞机 ship轮船 walk走路 on_foot步行 far远的 near近的 early早的 late迟到的 minute分钟',
 'u:bus公交车 u:much许多 u:use使用 u:music音乐','读 bus 和 much，嘴巴放松，声音短短的。读 use 和 music，声音拉长，像在说“优”。',
 '问三个同学怎么来上学，把答案写成 He comes by bike. 这样的句子，注意动词加 s。',
 ['How do you come to school?','你怎么来上学？','I come by metro every day.','我每天坐地铁来。','by 后面直接接交通工具，中间不加 the。'],
 ['How does your brother go to school?','你哥哥怎么去上学？','He walks there with his friend.','他和朋友走路去。','主语是 he，动词要加 s：walk 变成 walks。'],
 ['Do you live far from school?','你住得离学校远吗？','No, my home is near the park.','不远，我家在公园旁边。','far from 是离……远，near 是离……近。'],
 ['When do you leave home?','你几点离开家？','I leave at seven in the morning.','我早上七点出门。','问时间用 When，回答具体时刻前面用 at。'],
 'My father drives a blue car.'],

 ['彩虹邮局','Asking the way','学会问路和指路',
 'way路 street街道 road马路 turn转弯 left左边 right右边 straight直走 corner拐角 crossing路口 bookshop书店 post_office邮局 station车站 get_to到达 excuse_me打扰一下 along沿着 past经过 next_to在…旁边 between在…之间',
 'o:post邮寄 o:road马路 o:stop停下 o:shop商店','读 post 和 road，嘴巴圆圆地滑出去，声音长。读 stop 和 shop，嘴巴张开就收住，声音短。',
 '画一张从家到学校的小地图，用 Go straight、Turn left 这样的句子把路线说一遍。',
 ['Excuse me, how can I get to the post office?','打扰一下，请问邮局怎么走？','Go straight and turn left at the corner.','一直走，在拐角处左转。','问路先说 Excuse me。指路用动词开头的祈使句，又短又清楚。'],
 ['Is the bookshop far from here?','书店离这儿远吗？','No, it is next to the station.','不远，就在车站旁边。','next to 是“在……旁边”，说位置很好用。'],
 ['Which bus can I take?','我可以坐哪路车？','You can take the number five bus.','你可以坐五路车。','which 问“哪一个”，take a bus 表示乘公交车。'],
 ['Should I turn right here?','我要在这里右转吗？','No, walk along this street first.','不用，先沿着这条街走。','should 用来问“要不要”，along 是沿着。'],
 'The shop closes at nine.'],

 ['双兔树洞','Seeing the doctor','生病了去看医生',
 'doctor医生 nurse护士 ill生病的 hurt疼 headache头痛 toothache牙痛 fever发烧 cough咳嗽 cold感冒 medicine药 rest休息 bed床 drink喝 water水 should应该 feel感觉 hospital医院 better好些的',
 'e:fever发烧 e:she她 e:bed床 e:rest休息','读 fever 和 she，嘴角往两边拉，声音长。读 bed 和 rest，嘴巴微微张开，声音短。',
 '两人一组演一次看病：一个说哪里不舒服，另一个用 You should … 给两条建议。',
 ['What\u2019s the matter with you?','你哪里不舒服？','I have a bad headache.','我头疼得厉害。','问病情用 What\u2019s the matter with you? 说症状用 have 加名词。'],
 ['Did you sleep well last night?','你昨晚睡得好吗？','No, I coughed all night.','不好，我咳了一整夜。','问过去的事用 Did，回答时动词用过去式 coughed。'],
 ['Should I take the medicine now?','我现在要吃药吗？','Yes, and you should drink more water.','要，而且你应该多喝水。','should 表示“应该”，后面接动词原形。'],
 ['Can I go to school tomorrow?','我明天能上学吗？','You must stay in bed and rest.','你必须卧床休息。','must 的语气比 should 更强，表示非做不可。'],
 'The nurse is very kind.'],

 ['小鸭之家','Helping our parents','在家帮爸爸妈妈',
 'parent父母 help帮助 sweep扫 floor地板 wash洗 dish碗碟 clean打扫 cook做饭 water浇水 flower花 feed喂 fish鱼 fold叠 clothes衣服 tidy整理 room房间 busy忙的 proud自豪的',
 'f:fish鱼 f:floor地板 v:very非常 v:visit拜访','读 fish 和 floor，上牙轻碰下唇，只送气不出声。读 very 和 visit，口型一样，但喉咙会振动，摸一摸就知道。',
 '今天挑两件家务来做。做的时候用 I am … ing 说出来，做完再用过去式写一句。',
 ['What are you doing now?','你现在在做什么？','I am folding the clothes.','我在叠衣服。','正在做的事用 am/is/are 加动词的 ing 形式。'],
 ['Did you help your mother yesterday?','你昨天帮妈妈了吗？','Yes, I washed all the dishes.','帮了，我把碗都洗了。','yesterday 是过去时间，wash 要变成 washed。'],
 ['Can you water the flowers for me?','你能帮我浇花吗？','Sure. I will do it after lunch.','好的，我午饭后就去。','will 表示马上要去做的事，后面接动词原形。'],
 ['Who feeds the fish at home?','家里谁喂鱼？','My father does it every evening.','我爸爸每天晚上喂。','who 问“谁”，回答时用 does 代替前面提过的动作。'],
 'I am cleaning my bedroom.'],

 ['亲亲树屋','In the kitchen','在厨房里帮忙做饭',
 'kitchen厨房 fridge冰箱 bowl碗 plate盘子 knife刀 pot锅 cut切 pour倒 mix拌 boil煮 egg鸡蛋 bread面包 salt盐 sugar糖 soup汤 taste尝 careful小心的 ready准备好的',
 'c:cut切 c:cook做饭 g:good好的 g:get拿','读 cut 和 cook，舌根顶住上面再放开，只送气。读 good 和 get，动作一样，但喉咙要振动。',
 '和家人做一道简单的菜，边做边用 First… Then… 说出两三个步骤。',
 ['What are you cooking, Mum?','妈妈，您在做什么菜？','I am making a tomato soup.','我在做番茄汤。','正在做的事用现在进行时，be 动词加动词 ing。'],
 ['Shall I cut the bread?','要我切面包吗？','Yes, but be careful with the knife.','好，不过用刀要小心。','Shall I …? 用来主动提出帮忙，很自然。'],
 ['Is there any milk in the fridge?','冰箱里有牛奶吗？','There is some milk on the top shelf.','上层架子上有一些。','疑问句里常用 any，肯定句里用 some。'],
 ['How does the soup taste?','这汤尝起来怎么样？','It tastes a little salty.','有点儿咸。','taste 后面接形容词，表示尝起来如何。'],
 'Put the plates on the table.'],

 ['气球乐园','Chinese festivals','说说中国的节日',
 'festival节日 Spring_Festival春节 Mid-Autumn中秋 Dragon_Boat端午 lantern灯笼 mooncake月饼 dumpling饺子 rice_dumpling粽子 firework烟花 lion_dance舞狮 moon月亮 family家人 visit拜访 celebrate庆祝 lucky幸运的 red_packet红包 together一起 happen发生',
 'a:cake蛋糕 a:celebrate庆祝 a:family家人 a:lantern灯笼','读 cake 和 celebrate，嘴巴张开再收住，像在念字母 A。读 family 和 lantern，嘴巴张开就停，声音又短又平。',
 '选一个你最喜欢的节日，用三句过去式说说去年你们一家做了什么。',
 ['Which festival do you like best?','你最喜欢哪个节日？','I like the Spring Festival best.','我最喜欢春节。','like … best 表示最喜欢，best 放在句子最后。'],
 ['What did you do last Mid-Autumn Festival?','去年中秋你们做了什么？','We ate mooncakes and watched the moon.','我们吃月饼、赏月。','过去的事用过去式：eat 变 ate，watch 变 watched。'],
 ['Why do people race boats in June?','人们为什么在六月赛龙舟？','Because it is the Dragon Boat Festival.','因为那是端午节。','Why 问原因，回答用 Because 开头。'],
 ['Is the lion dance more exciting than the fireworks?','舞狮比烟花更精彩吗？','Yes, it is the most exciting part.','是的，那是最精彩的部分。','比较两样用 more … than，说“最……”用 the most。'],
 'My grandma makes sweet dumplings.'],

 ['生日派对','Birthdays','生日和日期的说法',
 'birthday生日 party聚会 cake蛋糕 candle蜡烛 gift礼物 card贺卡 balloon气球 strawberry草莓 invite邀请 blow吹 wish愿望 sing唱 song歌曲 date日期 May五月 twelfth第十二 present礼物 surprise惊喜',
 's:sing唱 s:song歌曲 z:zero零 z:zoo动物园','读 sing 和 song，舌尖靠近牙齿只送气，像小蛇的声音。读 zero 和 zoo，口型一样，喉咙要振动，像小蜜蜂。',
 '做一张英文生日卡：写上日期，再写一句 I am going to … 说你打算怎么过。',
 ['When is your birthday?','你的生日是什么时候？','It is on the twelfth of May.','五月十二号。','说具体某一天用 on，日期要用序数词 twelfth。'],
 ['What did you get last year?','去年你收到了什么？','My uncle gave me a toy bear.','我叔叔送了我一只玩具熊。','过去的事用过去式，give 变成 gave。'],
 ['What are you going to do this Sunday?','这个星期天你打算做什么？','I am going to have a party at home.','我打算在家开个派对。','be going to 表示打算做的事，后面接动词原形。'],
 ['Whose birthday card is this?','这是谁的生日贺卡？','It is mine. Mike made it for me.','是我的，迈克做给我的。','whose 问“谁的”，回答用 mine、yours 这类词。'],
 'We will blow out the candles.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['故事时间线','讲过去发生的事，动词要变过去式：lose→lost，run→ran，have→had。','must 和 have to 都表示“必须”，后面接动词原形。','用五句英文把灰姑娘的故事排个顺序，讲给家里人听。'],
 ['上学路线图','交通工具前面用 by：by bus、by bike、by metro。走路是 on foot。','主语是 he、she 时，动词要加 s：come→comes，walk→walks。','统计全班同学的上学方式，用英语报出人数最多的那一种。'],
 ['指路小卡片','指路常用祈使句：Go straight. Turn left. Take the number five bus.','说位置用 next to、near、between… and…，后面接地点。','在纸上画一个十字路口，让同伴闭着眼睛按你的英文指令走。'],
 ['看病对话本','说症状用 have：have a fever、have a cough、have a toothache。','给建议用 should，提要求用 must，语气一轻一重。','给班里做一张“生病怎么说”卡片，写上三句最常用的英文。'],
 ['家务记录表','正在做的事：I am sweeping the floor. 做过的事：I swept it.','help 后面接人，再接动词原形：help my mother cook。','记录一周的家务，每天写一句英文，周末数一数做了几件。'],
 ['厨房小助手','主动帮忙说 Shall I …? 提醒小心说 Be careful with …。','问有没有用 any，说有一些用 some：Is there any salt? There is some.','和家人做一道菜，把三个步骤用英文写在便签上贴到厨房。'],
 ['节日日历','说过去的节日用过去式：ate、watched、made、visited。','比较用 more … than，最高用 the most：the most exciting part。','给三个中国节日各画一张小图，背面写两句英文介绍。'],
 ['生日邀请卡','日期前面用 on，日子要用序数词：on the first of June。','说打算用 be going to，说一定会用 will，后面都接动词原形。','写一张英文生日邀请卡，写清时间、地点和一句祝福。']
]

;[
 [
 ['听线索猜人物','She left a shoe at the party last night.',['Cinderella','the fairy','the prince'],'晚会上掉了鞋子的是灰姑娘。'],
 ['说过去发生的事','Cinderella ___ her shoe last night.','lost','loses','lose','last night 是过去时间，动词要用过去式。'],
 ['用 did 提问','___ she go to the ball?','Did','Does','Is','问过去的事用 Did 开头，后面的动词用原形。'],
 ['表示必须','She ___ leave before midnight.','must','musts','must to','must 后面直接接动词原形。'],
 ['找出 i 读短音的词','听一听长短','fit','nice','time','fit 里的 i 读短音。']
 ],[
 ['听线索猜方式','I sit on it and push with my feet. It has two wheels.',['by bike','by bus','on foot'],'有两个轮子、要用脚蹬的是自行车。'],
 ['说交通方式','I go to school ___ bus.','by','on','in','交通工具前面用 by。'],
 ['步行怎么说','My sister goes to school on ___.','foot','feet','foots','on foot 是固定说法，用单数 foot。'],
 ['第三人称加 s','He ___ to school every day.','walks','walk','walking','主语是 he，动词要加 s。'],
 ['找出 u 读长音的词','哪个声音更长？','music','bus','much','music 里的 u 读长音。']
 ],[
 ['听线索找路','Go straight and turn right at the second crossing.',['在第二个路口右转','在第一个路口左转','一直走不用转弯'],'second crossing 是第二个路口，turn right 是右转。'],
 ['礼貌地问路','___ me, where is the station?','Excuse','Sorry','Please','问路前先说 Excuse me。'],
 ['一直往前走','Go ___ and you will see it.','straight','straightly','straights','go straight 是一直往前走。'],
 ['说清位置','The bookshop is ___ to the post office.','next','near','beside','next to 是固定搭配，表示紧挨着。'],
 ['找出 o 读短音的词','哪个声音短？','shop','post','road','shop 里的 o 读短音。']
 ],[
 ['听线索猜毛病','My head hurts and I feel very hot.',['发烧头痛','牙齿痛','脚受伤了'],'head hurts 是头痛，feel hot 说明在发烧。'],
 ['问哪里不舒服','What\u2019s the ___ with you?','matter','thing','happen','What\u2019s the matter 是“怎么了”。'],
 ['说自己的症状','I ___ a fever.','have','am','has','说身体不舒服用 have 加症状。'],
 ['给出建议','You ___ see a doctor.','should','should to','shoulds','should 后面接动词原形。'],
 ['找出 e 读短音的词','哪个声音短？','bed','she','fever','bed 里的 e 读短音。']
 ],[
 ['听线索猜家务','I take the dirty bowls and put them into the water.',['洗碗','扫地','叠衣服'],'把脏碗放进水里，是在洗碗。'],
 ['说正在做的事','She ___ sweeping the floor.','is','are','be','主语是 she，用 is 加动词 ing。'],
 ['说昨天做过的事','I ___ the flowers yesterday.','watered','water','waters','yesterday 是过去时间，动词用过去式。'],
 ['帮家人做事','I help my parents ___ the room.','clean','cleans','cleaned','help 某人后面接动词原形。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','very','fish','floor','very 开头的 v 要振动喉咙。']
 ],[
 ['听线索猜工具','I use it to cut the bread. It is very sharp.',['knife','bowl','spoon'],'用来切东西又很锋利的是刀。'],
 ['问有没有','Is there ___ sugar in the pot?','any','some','a','疑问句里一般用 any。'],
 ['提醒小心','___ careful with the hot soup!','Be','Is','Do','提醒别人小心用 Be careful。'],
 ['说尝起来怎样','The soup ___ sweet.','tastes','taste','tasting','主语是 the soup，动词要加 s。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','good','cut','cook','good 开头的 g 要振动喉咙。']
 ],[
 ['听线索猜节日','We eat mooncakes and look at the round moon at night.',['Mid-Autumn Festival','Spring Festival','Dragon Boat Festival'],'吃月饼、赏圆月的是中秋节。'],
 ['说过去做过的事','We ___ dumplings last winter.','made','make','makes','last winter 是过去时间，动词用过去式。'],
 ['说明原因','___ it is a festival, we stay at home.','Because','So','But','说原因用 Because 开头。'],
 ['说最喜欢的节日','I like the Spring Festival ___.','best','better','good','like … best 表示最喜欢。'],
 ['找出 a 读短音的词','哪个声音短？','lantern','cake','celebrate','lantern 里的 a 读短音。']
 ],[
 ['听线索猜物品','We put twelve of them on the cake and blow them out.',['candles','gifts','balloons'],'插在蛋糕上再吹灭的是蜡烛。'],
 ['说生日日期','My birthday is ___ the first of June.','on','in','at','具体某一天前面用 on。'],
 ['说去年收到的礼物','She ___ me a card last year.','gave','give','gives','last year 是过去时间，give 用过去式 gave。'],
 ['说打算做的事','I am going ___ have a party.','to','for','do','be going to 后面接动词原形。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','zoo','sing','song','zoo 开头的 z 要振动喉咙。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'candy',
 title:'英语童话小镇', grade:'五年级下册', icon:'🏘️', key:'english-yl5b-1',
 blurb:'灰姑娘、问路、看医生、过春节。八个小镇角落走下来，把生活里的英语讲明白。',
 edition:'苏教译林版', anchor:'english-yilin',
 map:'map-e47b586914399b6d.webp',
 titles:['童话飞行队','上学翻翻乐','问路小邮差','看病猜猜看','家务热气球','厨房翻翻乐','节日猜猜看','生日捉迷藏'],
 modes:['flight','memory','post','pictures','floaters','memory','pictures','flight','storm'],
 rooms:[0,2,3,1,2,0,3,1,2]
}
// 场景取自乡村小镇这张图，每格的热点都是画面里真实画着的东西。
const landmarks=[
[1204,403,[1440,437,'star','星星','A star shines over the ball.','一颗星星照着舞会。'],[1451,538,'music','音乐','The music stopped at midnight.','音乐在午夜停了。'],[1388,637,'piano','钢琴','Someone played the piano for her.','有人为她弹钢琴。'],[1511,604,'deer','鹿','A deer pulled the carriage.','一只鹿拉着马车。']],
[0,97,[230,148,'bell','铃铛','The bell rings before class.','上课前铃铛会响。'],[104,307,'dog','狗','The dog walks to school with me.','小狗和我一起走路上学。'],[198,327,'cat','猫','The cat comes early every day.','小猫每天都来得很早。'],[346,313,'squirrel','松鼠','The squirrel goes by train.','松鼠坐火车去。']],
[414,96,[616,154,'postcard','明信片','Send this postcard to the station.','把这张明信片寄到车站。'],[748,301,'postbox','邮筒','The postbox is next to the corner.','邮筒就在拐角旁边。'],[624,310,'penguin','企鹅','The penguin asks the way here.','企鹅在这里问路。'],[490,226,'lamp','灯','Turn left at the tall lamp.','在那盏高灯处左转。']],
[828,90,[936,273,'rabbit','兔子','The rabbit has a bad cough.','兔子咳得厉害。'],[1048,285,'door','门','The doctor opens the door.','医生打开了门。'],[1153,130,'flower','花','These flowers are for the nurse.','这些花是送给护士的。'],[1204,263,'butterfly','蝴蝶','A butterfly rests on the bed.','一只蝴蝶停在床上。']],
[0,455,[176,684,'duck','鸭子','The duck helps her mother.','小鸭在帮妈妈干活。'],[302,700,'baby','宝宝','Who looks after the baby?','谁照顾小宝宝？'],[239,544,'house','房子','We clean the house together.','我们一起打扫房子。'],[80,577,'window','窗户','I washed the window yesterday.','我昨天擦了窗户。']],
[405,420,[646,460,'apple','苹果','Cut the apple into four pieces.','把苹果切成四块。'],[655,642,'ladder','梯子','The ladder is behind the kitchen.','梯子在厨房后面。'],[486,657,'mushroom','蘑菇','Wash the mushrooms before you cook.','做饭前先洗蘑菇。'],[760,668,'hedgehog','刺猬','The hedgehog tastes the soup.','刺猬尝了尝汤。']],
[1216,57,[1448,100,'balloon','气球','We blow up balloons for the festival.','我们为节日吹气球。'],[1388,233,'fox','狐狸','The fox watched the lion dance.','狐狸看了舞狮。'],[1498,237,'bear','熊','The bear ate two mooncakes.','熊吃了两个月饼。'],[1440,316,'basket','篮子','There are rice dumplings in the basket.','篮子里装着粽子。']],
[790,422,[1014,584,'cake','蛋糕','The cake is for my birthday.','这个蛋糕是我生日用的。'],[1006,461,'candle','蜡烛','Blow out the candles and make a wish.','吹灭蜡烛，许个愿。'],[908,686,'gift','礼物','My uncle gave me this gift.','这份礼物是叔叔送的。'],[1099,541,'strawberry','草莓','I am going to put strawberries on it.','我打算在上面放草莓。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"@Cinderella":"assets/english-3a/voice/c9539cbc5a65de6e.mp3","@Dragon Boat":"assets/english-3a/voice/bd0d8ac4c8481047.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@May":"assets/english-3a/voice/fdb5e97ddabc22e8.mp3","@Mid-Autumn":"assets/english-3a/voice/0e66e9eeddd674f3.mp3","@Spring Festival":"assets/english-3a/voice/a7a9369f373fc486.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@along":"assets/english-3a/voice/611c86458afa82e4.mp3","@ball":"assets/english-3a/voice/ceaf105d220af8ca.mp3","@balloon":"assets/english-3a/voice/432a4b8c3d101aef.mp3","@beautiful":"assets/english-3a/voice/ad095c9d81aacdc0.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","@before":"assets/english-3a/voice/b247b45319e94e06.mp3","@better":"assets/english-3a/voice/f898e0e91279968f.mp3","@between":"assets/english-3a/voice/61bacfb5b244ba86.mp3","@bike":"assets/english-3a/voice/c88a6d55e316dfac.mp3","@birthday":"assets/english-3a/voice/5d0327844379f374.mp3","@blow":"assets/english-3a/voice/ab919fd5e843ce9b.mp3","@boil":"assets/english-3a/voice/19a4e5dea6c71014.mp3","@bookshop":"assets/english-3a/voice/b7a8f25cf6d6231f.mp3","@bowl":"assets/english-3a/voice/cbea7edf9af6dc09.mp3","@bread":"assets/english-3a/voice/f5b615eb038c2bb0.mp3","@bus":"assets/english-3a/voice/4e10841e11fa0f1f.mp3","@busy":"assets/english-3a/voice/bf969136e6df6a54.mp3","@by":"assets/english-3a/voice/99ecf0130ccf1214.mp3","@cake":"assets/english-3a/voice/d8090117a236e1d6.mp3","@candle":"assets/english-3a/voice/c381f59a7b75cae0.mp3","@car":"assets/english-3a/voice/e71683f051cc92aa.mp3","@card":"assets/english-3a/voice/fdb9c716b4ad7547.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@carriage":"assets/english-3a/voice/9ecba70722fce0fd.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@celebrate":"assets/english-3a/voice/47cf2444710f8cef.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@clock":"assets/english-3a/voice/6aec7c333a9d5e74.mp3","@clothes":"assets/english-3a/voice/7c2232eaf9608d00.mp3","@cold":"assets/english-3a/voice/0f2637704ba2e58a.mp3","@come":"assets/english-3a/voice/f4ec6ea82fca640f.mp3","@cook":"assets/english-3a/voice/7e211ec60c7957ee.mp3","@corner":"assets/english-3a/voice/ba761f119a570d33.mp3","@cough":"assets/english-3a/voice/623c2acd4332bd1b.mp3","@crossing":"assets/english-3a/voice/a1a689fc336c193e.mp3","@cut":"assets/english-3a/voice/ffc1235cc9902774.mp3","@date":"assets/english-3a/voice/0af704a3ce594deb.mp3","@dish":"assets/english-3a/voice/0cea3ca63d34ac2b.mp3","@doctor":"assets/english-3a/voice/9b8deee3d10d974c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@dress":"assets/english-3a/voice/91b4955df59c3b32.mp3","@drink":"assets/english-3a/voice/cc7251d9fb3c03e7.mp3","@dumpling":"assets/english-3a/voice/d218a147bb2bec50.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","@egg":"assets/english-3a/voice/7e1eee649bf0ccc8.mp3","@excuse me":"assets/english-3a/voice/a25ae897bec956d5.mp3","@fairy":"assets/english-3a/voice/314058b41824a959.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","@far":"assets/english-3a/voice/cf74109f7ad006b5.mp3","@feed":"assets/english-3a/voice/5d2021a4d24a043a.mp3","@feel":"assets/english-3a/voice/4fe8be9e0b7e522e.mp3","@festival":"assets/english-3a/voice/17d12d4b251a2b94.mp3","@fever":"assets/english-3a/voice/738ae35017c37cb6.mp3","@firework":"assets/english-3a/voice/b7133ce8a7463320.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","@fit":"assets/english-3a/voice/ce5fe46defd1a18b.mp3","@floor":"assets/english-3a/voice/6ef10bed58ada859.mp3","@flower":"assets/english-3a/voice/044757d9fa30e8f4.mp3","@fold":"assets/english-3a/voice/d3f37cc98557539c.mp3","@found":"assets/english-3a/voice/8a6176099a840de1.mp3","@fridge":"assets/english-3a/voice/a4f4916f62d7b906.mp3","@get to":"assets/english-3a/voice/7dd97eee7234edff.mp3","@gift":"assets/english-3a/voice/31ac5f9d71f0f92b.mp3","@happen":"assets/english-3a/voice/53a45e693b825fe0.mp3","@headache":"assets/english-3a/voice/da16e750864e2a76.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@hospital":"assets/english-3a/voice/475445625927ea77.mp3","@hurt":"assets/english-3a/voice/a75093c9dd080796.mp3","@ill":"assets/english-3a/voice/a9e25cb73f6e8ff8.mp3","@invite":"assets/english-3a/voice/d7c12b5df773ffe2.mp3","@kitchen":"assets/english-3a/voice/91a751d7e530f306.mp3","@knife":"assets/english-3a/voice/2a7d1d583725ccc1.mp3","@lantern":"assets/english-3a/voice/656c6c79d858a9d0.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","@leave":"assets/english-3a/voice/d0b0693b28ec0559.mp3","@left":"assets/english-3a/voice/8df0d05a440c11bb.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@lion dance":"assets/english-3a/voice/6ce5499f0bdfa909.mp3","@lost":"assets/english-3a/voice/ccc799ac21929eab.mp3","@lucky":"assets/english-3a/voice/8af79114b231af15.mp3","@medicine":"assets/english-3a/voice/d0cbe9c152edb013.mp3","@metro":"assets/english-3a/voice/aa9961688c472edd.mp3","@midnight":"assets/english-3a/voice/b3fa8f8a3c242b11.mp3","@minute":"assets/english-3a/voice/ac1745a0eeabd5bd.mp3","@mix":"assets/english-3a/voice/51441ceb65df08dd.mp3","@moon":"assets/english-3a/voice/9bd0e1ad161600d7.mp3","@mooncake":"assets/english-3a/voice/a242034f0ec03cea.mp3","@must":"assets/english-3a/voice/cd6241a6d6669c8a.mp3","@near":"assets/english-3a/voice/c4f6efe5f437bd2e.mp3","@next to":"assets/english-3a/voice/59869e3b70a346db.mp3","@nurse":"assets/english-3a/voice/4309ae78d5add1e3.mp3","@on foot":"assets/english-3a/voice/8970388958863573.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@parent":"assets/english-3a/voice/09f2d51d92a7edeb.mp3","@party":"assets/english-3a/voice/14c07ff47bffc6fc.mp3","@past":"assets/english-3a/voice/a1de81446501968d.mp3","@plane":"assets/english-3a/voice/ba539341730df9c0.mp3","@plate":"assets/english-3a/voice/8235264d132cb686.mp3","@post office":"assets/english-3a/voice/5bbccc5e76b70905.mp3","@pot":"assets/english-3a/voice/b5f219f6f7496245.mp3","@pour":"assets/english-3a/voice/5cb330fc984cebfb.mp3","@present":"assets/english-3a/voice/1041fcd487f67c56.mp3","@prince":"assets/english-3a/voice/ed288a15003c3796.mp3","@proud":"assets/english-3a/voice/fc24df6cfdff6c74.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@ready":"assets/english-3a/voice/fc91ad2fd64d584f.mp3","@red packet":"assets/english-3a/voice/777b369ffa070ad1.mp3","@rest":"assets/english-3a/voice/c7be94370474975b.mp3","@rice dumpling":"assets/english-3a/voice/93087c0523a53ca7.mp3","@right":"assets/english-3a/voice/0e39c6fe48158320.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@room":"assets/english-3a/voice/6bd11c0d1b2c2809.mp3","@salt":"assets/english-3a/voice/e1a6d6547c24a041.mp3","@school":"assets/english-3a/voice/6c21af00a18dc98c.mp3","@ship":"assets/english-3a/voice/b20d1e8b00192cd1.mp3","@shoe":"assets/english-3a/voice/7cc890f97aa743c0.mp3","@should":"assets/english-3a/voice/7db353c8a0fcc9be.mp3","@sing":"assets/english-3a/voice/1bb2879e6e1f756d.mp3","@song":"assets/english-3a/voice/8767fafc85db8b3e.mp3","@soup":"assets/english-3a/voice/ec856e585f0ed86a.mp3","@station":"assets/english-3a/voice/a24c4ec6d4eb6f9f.mp3","@story":"assets/english-3a/voice/bc3b93d841d011ce.mp3","@straight":"assets/english-3a/voice/c9cd371eb1dc9543.mp3","@strawberry":"assets/english-3a/voice/20c4c092dc1757e9.mp3","@street":"assets/english-3a/voice/a9f201291b3bc588.mp3","@sugar":"assets/english-3a/voice/7ca64d33931f2d7b.mp3","@surprise":"assets/english-3a/voice/05fd193f45045456.mp3","@sweep":"assets/english-3a/voice/c85fc87bb143e1d1.mp3","@taste":"assets/english-3a/voice/4547b0aa3582c503.mp3","@taxi":"assets/english-3a/voice/9e9e8f6467c70009.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@toothache":"assets/english-3a/voice/e117ad6178750dbb.mp3","@train":"assets/english-3a/voice/f21b135dc5ab96b7.mp3","@try":"assets/english-3a/voice/e9a00d0513d97629.mp3","@turn":"assets/english-3a/voice/e819b50c95cb5e41.mp3","@twelfth":"assets/english-3a/voice/51cb9af76f9ef48d.mp3","@visit":"assets/english-3a/voice/9aa0efa44a3daed6.mp3","@walk":"assets/english-3a/voice/84a74b81a8b6f7aa.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@way":"assets/english-3a/voice/41ddd552164a0711.mp3","@wish":"assets/english-3a/voice/45bd8977df482413.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A butterfly rests on the bed.":"assets/english-3a/voice/68c1fc1279aebbca.mp3","A deer pulled the carriage.":"assets/english-3a/voice/fb2e2408375e5480.mp3","A star shines over the ball.":"assets/english-3a/voice/82b96db14a00d7c9.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Asking the way":"assets/english-3a/voice/1b74f4b17acb8b42.mp3","Because it is the Dragon Boat Festival.":"assets/english-3a/voice/eee0bf3ee777f9f6.mp3","Because she had to go before midnight.":"assets/english-3a/voice/495973469cfb38ae.mp3","Birthdays":"assets/english-3a/voice/8ae49960697d7cab.mp3","Blow out the candles and make a wish.":"assets/english-3a/voice/1f8e12964b422fc6.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","Can I go to school tomorrow?":"assets/english-3a/voice/28949732a4ab5d86.mp3","Can the fairy help her?":"assets/english-3a/voice/d0f2740670121080.mp3","Can you water the flowers for me?":"assets/english-3a/voice/270c23afba15d0aa.mp3","Chinese festivals":"assets/english-3a/voice/b067b9acd7afa8e2.mp3","Cinderella":"assets/english-3a/voice/ad3b3b43dcaadcfc.mp3","Cut the apple into four pieces.":"assets/english-3a/voice/c8e0148e6dd611a1.mp3","Did you help your mother yesterday?":"assets/english-3a/voice/6283954d80e76955.mp3","Did you sleep well last night?":"assets/english-3a/voice/629670a80f54fe63.mp3","Did 提问时后面的动词用原形，回答原因用 Because 开头。":"assets/english-3a/voice/a86e98ca8f9ed3a1.mp3","Do the shoes fit you?":"assets/english-3a/voice/a28ae8a726579878.mp3","Do you live far from school?":"assets/english-3a/voice/8b3f05804d2557c7.mp3","Dragon Boat":"assets/english-3a/voice/8456964dbcaa1ee6.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Excuse me, how can I get to the post office?":"assets/english-3a/voice/4e0e92ee87300645.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","Go straight and turn left at the corner.":"assets/english-3a/voice/eaa07fe44423de3d.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","He walks there with his friend.":"assets/english-3a/voice/db7e15c5edfadc10.mp3","Helping our parents":"assets/english-3a/voice/c99542fc1d80267f.mp3","How do you come to school?":"assets/english-3a/voice/2fd802259c992230.mp3","How does the soup taste?":"assets/english-3a/voice/70bcb686ca764aa9.mp3","How does your brother go to school?":"assets/english-3a/voice/a5ff75b0c01fa99f.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I am cleaning my bedroom.":"assets/english-3a/voice/10388b2ce3e7d80b.mp3","I am folding the clothes.":"assets/english-3a/voice/39ed9c7c3e2ecf0b.mp3","I am going to have a party at home.":"assets/english-3a/voice/4075f9f5b58865ae.mp3","I am going to put strawberries on it.":"assets/english-3a/voice/52c51c45ccf9d92e.mp3","I am making a tomato soup.":"assets/english-3a/voice/d0722df9367a168e.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I come by metro every day.":"assets/english-3a/voice/46a902b516bcb503.mp3","I have a bad headache.":"assets/english-3a/voice/4b8b7207bf297b32.mp3","I leave at seven in the morning.":"assets/english-3a/voice/1bd58be8d5c3786d.mp3","I like the Spring Festival best.":"assets/english-3a/voice/575e570ef25b4817.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I washed the window yesterday.":"assets/english-3a/voice/0a9f874f5ece3fc5.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","In the kitchen":"assets/english-3a/voice/5f220d3963890f63.mp3","Is the bookshop far from here?":"assets/english-3a/voice/2769d7057c78bb3a.mp3","Is the lion dance more exciting than the fireworks?":"assets/english-3a/voice/c63e59fce21af4a8.mp3","Is there any milk in the fridge?":"assets/english-3a/voice/45ba3863305b3db4.mp3","It is mine. Mike made it for me.":"assets/english-3a/voice/84f848286639cb3f.mp3","It is on the twelfth of May.":"assets/english-3a/voice/cf7f2ffeb310754c.mp3","It tastes a little salty.":"assets/english-3a/voice/835f16d4099b1501.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","May":"assets/english-3a/voice/2b7b491093b08aac.mp3","Mid-Autumn":"assets/english-3a/voice/eae8fd805748809e.mp3","My father does it every evening.":"assets/english-3a/voice/98cc9100009893f9.mp3","My father drives a blue car.":"assets/english-3a/voice/8699c0ad086c373d.mp3","My grandma makes sweet dumplings.":"assets/english-3a/voice/623bc6280909d19b.mp3","My uncle gave me a toy bear.":"assets/english-3a/voice/aa171028911913cb.mp3","My uncle gave me this gift.":"assets/english-3a/voice/c7353f33b94c020f.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I coughed all night.":"assets/english-3a/voice/2e2cd7a8cb25dcbe.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, it is next to the station.":"assets/english-3a/voice/bf4f98731cfcae90.mp3","No, my home is near the park.":"assets/english-3a/voice/65aeec9f38d1b281.mp3","No, they are too small for me.":"assets/english-3a/voice/a15a21cd9c6f2c24.mp3","No, walk along this street first.":"assets/english-3a/voice/0d281e2bdaa3ae22.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Put the plates on the table.":"assets/english-3a/voice/beb8286de6ddd5af.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","Seeing the doctor":"assets/english-3a/voice/f5f5b250b82152bf.mp3","Send this postcard to the station.":"assets/english-3a/voice/d5fd7c4311905392.mp3","Shall I cut the bread?":"assets/english-3a/voice/40cd355a9f2a7a35.mp3","Shall I …? 用来主动提出帮忙，很自然。":"assets/english-3a/voice/10438feb68a15bc5.mp3","She lost one of her shoes.":"assets/english-3a/voice/349d4e05729c2921.mp3","Should I take the medicine now?":"assets/english-3a/voice/842b0655378fc4d3.mp3","Should I turn right here?":"assets/english-3a/voice/576ae2a3bf34da15.mp3","Someone played the piano for her.":"assets/english-3a/voice/7330b92656f02b0f.mp3","Spring Festival":"assets/english-3a/voice/bffa650af051adb1.mp3","Sure. I will do it after lunch.":"assets/english-3a/voice/d2d69ccb3e41e216.mp3","The bear ate two mooncakes.":"assets/english-3a/voice/04f51db45ff2fa19.mp3","The bell rings before class.":"assets/english-3a/voice/41c7c85839964c98.mp3","The cake is for my birthday.":"assets/english-3a/voice/deb8e02d90b64bd0.mp3","The cat comes early every day.":"assets/english-3a/voice/057acb767b88b683.mp3","The clock is on the wall.":"assets/english-3a/voice/b8e8bf01daa13b54.mp3","The doctor opens the door.":"assets/english-3a/voice/bda716288feccb5d.mp3","The dog walks to school with me.":"assets/english-3a/voice/b7c425ba48fc4894.mp3","The duck helps her mother.":"assets/english-3a/voice/4816b5bbce7eb70a.mp3","The fox watched the lion dance.":"assets/english-3a/voice/189737e1e928cf36.mp3","The hedgehog tastes the soup.":"assets/english-3a/voice/ad61ac86c933c662.mp3","The ladder is behind the kitchen.":"assets/english-3a/voice/dad181b42c610084.mp3","The music stopped at midnight.":"assets/english-3a/voice/de94b4826578a87a.mp3","The nurse is very kind.":"assets/english-3a/voice/9436568872d77299.mp3","The penguin asks the way here.":"assets/english-3a/voice/2735a45110922fde.mp3","The postbox is next to the corner.":"assets/english-3a/voice/6d25936216d225bb.mp3","The rabbit has a bad cough.":"assets/english-3a/voice/64a81450f275a351.mp3","The shop closes at nine.":"assets/english-3a/voice/2fe84f30d7acf80b.mp3","The squirrel goes by train.":"assets/english-3a/voice/7655d633f5db871b.mp3","There are rice dumplings in the basket.":"assets/english-3a/voice/ac055d22cf94c444.mp3","There is some milk on the top shelf.":"assets/english-3a/voice/8a022b56910b6f66.mp3","These flowers are for the nurse.":"assets/english-3a/voice/9a7292ce018e5f23.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Turn left at the tall lamp.":"assets/english-3a/voice/d2d4cb5a508cb61c.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","Wash the mushrooms before you cook.":"assets/english-3a/voice/0f9bd38b7fb19fc4.mp3","We ate mooncakes and watched the moon.":"assets/english-3a/voice/b87a1500e1550a9b.mp3","We blow up balloons for the festival.":"assets/english-3a/voice/82f104df2671f98c.mp3","We clean the house together.":"assets/english-3a/voice/54d197a2fdbaf25c.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We will blow out the candles.":"assets/english-3a/voice/745c47766a1a1709.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What are you cooking, Mum?":"assets/english-3a/voice/4f2efa13ca537ca6.mp3","What are you doing now?":"assets/english-3a/voice/913deaec9c35a737.mp3","What are you going to do this Sunday?":"assets/english-3a/voice/2c956179e27495ca.mp3","What did you do last Mid-Autumn Festival?":"assets/english-3a/voice/28dc285a87a023d6.mp3","What did you get last year?":"assets/english-3a/voice/88b2f1c181654b35.mp3","What happened to Cinderella?":"assets/english-3a/voice/26b4d9e02e6413b0.mp3","What’s the matter with you?":"assets/english-3a/voice/b82bfe462aadd1d6.mp3","When do you leave home?":"assets/english-3a/voice/c57c5ec57527aacd.mp3","When is your birthday?":"assets/english-3a/voice/5e00ec6bbcf2a569.mp3","Which bus can I take?":"assets/english-3a/voice/3c86b772dd2e6cfa.mp3","Which festival do you like best?":"assets/english-3a/voice/150fc5d57abb9d8e.mp3","Who feeds the fish at home?":"assets/english-3a/voice/22356b9f4659fa84.mp3","Who looks after the baby?":"assets/english-3a/voice/92e9c347f70e9bac.mp3","Whose birthday card is this?":"assets/english-3a/voice/8ad5ee33c475bf5a.mp3","Why did she run away?":"assets/english-3a/voice/6b851502b87dbb2f.mp3","Why do people race boats in June?":"assets/english-3a/voice/feec828ae8ed7197.mp3","Why 问原因，回答用 Because 开头。":"assets/english-3a/voice/0ffd161b281f8d31.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I washed all the dishes.":"assets/english-3a/voice/6badd1efac7a5c09.mp3","Yes, and you should drink more water.":"assets/english-3a/voice/c50f2de685cae532.mp3","Yes, but be careful with the knife.":"assets/english-3a/voice/e4ca3a2ed88d6205.mp3","Yes, it is the most exciting part.":"assets/english-3a/voice/102c61555edcc246.mp3","Yes, she can make a new dress.":"assets/english-3a/voice/8e40fabcd1f69943.mp3","You can take the number five bus.":"assets/english-3a/voice/26b62f34bbb1da38.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You must stay in bed and rest.":"assets/english-3a/voice/9a2e27444e184221.mp3","Z":"assets/english-3a/voice/8fa2b94d400ca5b0.mp3","along":"assets/english-3a/voice/5797f6a48212083f.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","baby":"assets/english-3a/voice/3a35dff63cbe8228.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","basket":"assets/english-3a/voice/51877b141e5e4ba1.mp3","be going to 表示打算做的事，后面接动词原形。":"assets/english-3a/voice/7651af47c5d9525b.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","beautiful":"assets/english-3a/voice/ce19ed6283f3dba3.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","before":"assets/english-3a/voice/5b5eab2103a34921.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","better":"assets/english-3a/voice/a06a1713c8c8a121.mp3","between":"assets/english-3a/voice/fd9dde87a75ec1b1.mp3","bike":"assets/english-3a/voice/11a8930dfc2601c5.mp3","birthday":"assets/english-3a/voice/ab25016681931d71.mp3","blow":"assets/english-3a/voice/c2bce77fc6a85ac9.mp3","boil":"assets/english-3a/voice/ccc17f872da3a42f.mp3","bookshop":"assets/english-3a/voice/11eda42569ba8125.mp3","bowl":"assets/english-3a/voice/57a1bfb7be11dcdf.mp3","bread":"assets/english-3a/voice/a1952d98685e4dc8.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","busy":"assets/english-3a/voice/e42b0a9da6183349.mp3","butterfly":"assets/english-3a/voice/84d2a55776c63138.mp3","by":"assets/english-3a/voice/17adbe918b57c454.mp3","by 后面直接接交通工具，中间不加 the。":"assets/english-3a/voice/12247ab209d2d767.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","can 后面接动词原形，表示“能够”。":"assets/english-3a/voice/766ba903af1b7931.mp3","candle":"assets/english-3a/voice/19eeb38c6eaf0447.mp3","car":"assets/english-3a/voice/559912dc5278ebd1.mp3","card":"assets/english-3a/voice/5296c1b9e9e7b4aa.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","carriage":"assets/english-3a/voice/133351d9a1a84321.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","celebrate":"assets/english-3a/voice/2046261369494199.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","clothes":"assets/english-3a/voice/6929596ee27efed5.mp3","cold":"assets/english-3a/voice/7ba6df3d636bf709.mp3","come":"assets/english-3a/voice/565c23869e1ba6bc.mp3","cook":"assets/english-3a/voice/770baf3988e79824.mp3","corner":"assets/english-3a/voice/d90a6f7b0464ba17.mp3","cough":"assets/english-3a/voice/7b6a6c2dfd17c1aa.mp3","crossing":"assets/english-3a/voice/76b6905a2f6191f4.mp3","cut":"assets/english-3a/voice/780570e1b545a16e.mp3","date":"assets/english-3a/voice/5af38b36fbf41365.mp3","deer":"assets/english-3a/voice/bec7b27ac621ed37.mp3","dish":"assets/english-3a/voice/a9c7f28e8a8e5bae.mp3","doctor":"assets/english-3a/voice/f257984ac93969ee.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","dress":"assets/english-3a/voice/1f7931910a79682a.mp3","drink":"assets/english-3a/voice/537c0bcdc92852b2.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","dumpling":"assets/english-3a/voice/aa35982289f0dcf7.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","excuse me":"assets/english-3a/voice/5d603b781021db00.mp3","fairy":"assets/english-3a/voice/2b0203e33d0fd7b6.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","far":"assets/english-3a/voice/0f24474abee7a4c3.mp3","far from 是离……远，near 是离……近。":"assets/english-3a/voice/306e6e8c6b6a5ff6.mp3","feed":"assets/english-3a/voice/ab5348703dc4a9a0.mp3","feel":"assets/english-3a/voice/1df506e0d9bb7a03.mp3","festival":"assets/english-3a/voice/d72c936a722b9b08.mp3","fever":"assets/english-3a/voice/283701f73054f6b3.mp3","firework":"assets/english-3a/voice/51083e6bdf253854.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","fit":"assets/english-3a/voice/fe298d75d9e269f0.mp3","fit 是尺寸合适。too 加形容词表示“太……了”。":"assets/english-3a/voice/23960079f3dd71ce.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","floor":"assets/english-3a/voice/fa1f183d3ee7bca1.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","fold":"assets/english-3a/voice/d1e47a23eaf25c46.mp3","found":"assets/english-3a/voice/f5d2d636f67212ac.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","fridge":"assets/english-3a/voice/baffe14f2ac49c96.mp3","get":"assets/english-3a/voice/3dd53231451bc6f4.mp3","get to":"assets/english-3a/voice/fc5bf380f6a9d209.mp3","gift":"assets/english-3a/voice/bce4be9437abcdc6.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","happen":"assets/english-3a/voice/4f257ca24b23f316.mp3","headache":"assets/english-3a/voice/173e509fce251e18.mp3","hedgehog":"assets/english-3a/voice/a41ae10756a465ed.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","hospital":"assets/english-3a/voice/26b7bf63d0ba78d3.mp3","house":"assets/english-3a/voice/b5ce913a08495d2b.mp3","hurt":"assets/english-3a/voice/01f5bf77b5394b29.mp3","ill":"assets/english-3a/voice/a48672b3d0cd3270.mp3","invite":"assets/english-3a/voice/3707438c5e924833.mp3","kitchen":"assets/english-3a/voice/0008385572cc4d2b.mp3","knife":"assets/english-3a/voice/2b3675121d1b31df.mp3","ladder":"assets/english-3a/voice/9218a66290929481.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","lantern":"assets/english-3a/voice/b4c2448606c41605.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","leave":"assets/english-3a/voice/b31312f8c9c91aa4.mp3","left":"assets/english-3a/voice/ffd150ec40ae4105.mp3","like … best 表示最喜欢，best 放在句子最后。":"assets/english-3a/voice/d227bf759deb4d42.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","lion dance":"assets/english-3a/voice/33028772c8b52388.mp3","lost":"assets/english-3a/voice/cb27ab7fbf45cd77.mp3","lucky":"assets/english-3a/voice/5dc81d12ab23b87e.mp3","medicine":"assets/english-3a/voice/9fb75ee080eba3c8.mp3","metro":"assets/english-3a/voice/b0ebe09ced2c9854.mp3","midnight":"assets/english-3a/voice/20dfca3f57f813b0.mp3","minute":"assets/english-3a/voice/061eaac704cb6621.mp3","mix":"assets/english-3a/voice/72b20e3fb769618d.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","moon":"assets/english-3a/voice/c8aad6eed075fac9.mp3","mooncake":"assets/english-3a/voice/0967ef37afe2e0ae.mp3","much":"assets/english-3a/voice/42b6e409df336193.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","must":"assets/english-3a/voice/283cf007eee23776.mp3","must 的语气比 should 更强，表示非做不可。":"assets/english-3a/voice/15d530ef39838c55.mp3","near":"assets/english-3a/voice/561004de7eaeccad.mp3","next to":"assets/english-3a/voice/5a1985982fa16791.mp3","next to 是“在……旁边”，说位置很好用。":"assets/english-3a/voice/a516a1cb4f962af9.mp3","nice":"assets/english-3a/voice/3f7eaa17aee4ac10.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","nurse":"assets/english-3a/voice/ec96a6e820f50c46.mp3","on foot":"assets/english-3a/voice/f6f04da89b9aa023.mp3","parent":"assets/english-3a/voice/3f469f08b70cdf2b.mp3","party":"assets/english-3a/voice/d3daf3f9ddab933b.mp3","past":"assets/english-3a/voice/ab5b269fa0cc8b92.mp3","penguin":"assets/english-3a/voice/9a4d4d3450087acb.mp3","piano":"assets/english-3a/voice/c0e6a456a8e3f75f.mp3","plane":"assets/english-3a/voice/6c2f655a06ffc7af.mp3","plate":"assets/english-3a/voice/ede1d43c7b12dfae.mp3","post":"assets/english-3a/voice/9065101a92288b20.mp3","post office":"assets/english-3a/voice/3ec9a96cd3137391.mp3","postbox":"assets/english-3a/voice/6c9daac66e74f499.mp3","postcard":"assets/english-3a/voice/21904b7c002bfa39.mp3","pot":"assets/english-3a/voice/36e4b0c0a8e640bb.mp3","pour":"assets/english-3a/voice/5bdb916db5a3d1f8.mp3","present":"assets/english-3a/voice/186b9e1f7e92ead3.mp3","prince":"assets/english-3a/voice/a7983a50fe5e7409.mp3","proud":"assets/english-3a/voice/74395b4139f54098.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","ready":"assets/english-3a/voice/bd2dd62e5c5dc3ee.mp3","red packet":"assets/english-3a/voice/02365813832d1663.mp3","rest":"assets/english-3a/voice/6f7c905f0c1c3a5a.mp3","rice dumpling":"assets/english-3a/voice/074d67afce6a2061.mp3","right":"assets/english-3a/voice/a9a6ea378bd89df0.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","room":"assets/english-3a/voice/49b265fd6b2daede.mp3","salt":"assets/english-3a/voice/ffa1fbc7f15c1abd.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","she":"assets/english-3a/voice/ac50821f8de07853.mp3","ship":"assets/english-3a/voice/d7e53c2a8859b1a0.mp3","shoe":"assets/english-3a/voice/9e68b8df9c570a47.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","should":"assets/english-3a/voice/e9e5f3afbc660b84.mp3","should 用来问“要不要”，along 是沿着。":"assets/english-3a/voice/9bd2042228a69571.mp3","should 表示“应该”，后面接动词原形。":"assets/english-3a/voice/46838f90dd19ab60.mp3","sing":"assets/english-3a/voice/c6158362540b608e.mp3","six":"assets/english-3a/voice/d18f1c024b73226d.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","song":"assets/english-3a/voice/78580ffbfda5d2b9.mp3","soup":"assets/english-3a/voice/f5ca6118c7d094c6.mp3","squirrel":"assets/english-3a/voice/6329a2351eab0e2c.mp3","star":"assets/english-3a/voice/b12d89eaebdb5e80.mp3","station":"assets/english-3a/voice/51a384b618132d7e.mp3","stop":"assets/english-3a/voice/7d073e8bfaad2692.mp3","story":"assets/english-3a/voice/56f8ab7ba37f1658.mp3","straight":"assets/english-3a/voice/1c66c375f54ced29.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","street":"assets/english-3a/voice/38c5f26ca6a1e6ea.mp3","sugar":"assets/english-3a/voice/9a0a9e0dadf414d6.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","surprise":"assets/english-3a/voice/0da47a841323e000.mp3","sweep":"assets/english-3a/voice/ef8a18edd1ae9b14.mp3","taste":"assets/english-3a/voice/c3f29186ec81c327.mp3","taste 后面接形容词，表示尝起来如何。":"assets/english-3a/voice/05ec9c5c7e2bba6a.mp3","taxi":"assets/english-3a/voice/7e5d34e93ed67cab.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","time":"assets/english-3a/voice/0c9e508467ae91be.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","toothache":"assets/english-3a/voice/1fafb0fe7ca506ec.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","try":"assets/english-3a/voice/977bd43b5cdf7483.mp3","turn":"assets/english-3a/voice/239426abaa1e0fa2.mp3","twelfth":"assets/english-3a/voice/30b9585317362b60.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","use":"assets/english-3a/voice/84d7e703d01da664.mp3","very":"assets/english-3a/voice/fe6b9edf2f86794c.mp3","visit":"assets/english-3a/voice/903c9bcc460f659d.mp3","walk":"assets/english-3a/voice/2252eadc6ecc9f00.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","way":"assets/english-3a/voice/6679ed2b715533fa.mp3","which 问“哪一个”，take a bus 表示乘公交车。":"assets/english-3a/voice/42a70e0947e283a1.mp3","who 问“谁”，回答时用 does 代替前面提过的动作。":"assets/english-3a/voice/b88282cf120b8de8.mp3","whose 问“谁的”，回答用 mine、yours 这类词。":"assets/english-3a/voice/0fbeaae8072d177c.mp3","will 表示马上要去做的事，后面接动词原形。":"assets/english-3a/voice/b635e3ec1c7213fc.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","wish":"assets/english-3a/voice/b2f9b6b52019cc20.mp3","yesterday 是过去时间，wash 要变成 washed。":"assets/english-3a/voice/8bd29a52710c1a54.mp3","zero":"assets/english-3a/voice/83a92eebd8e05e23.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","两人一组演一次看病：一个说哪里不舒服，另一个用 You should … 给两条建议。":"assets/english-3a/voice/212f3e6e54823bb2.mp3","主语是 he，动词要加 s：walk 变成 walks。":"assets/english-3a/voice/fe65c061c4fbb610.mp3","今天挑两件家务来做。做的时候用 I am … ing 说出来，做完再用过去式写一句。":"assets/english-3a/voice/e63dc47af9d0ad95.mp3","做一张英文生日卡：写上日期，再写一句 I am going to … 说你打算怎么过。":"assets/english-3a/voice/bdc10c53c8d86cde.mp3","和家人做一道简单的菜，边做边用 First… Then… 说出两三个步骤。":"assets/english-3a/voice/a42f439f0af7d945.mp3","挑故事里的三件事，用过去式各说一句，比如 She lost her shoe. 再按先后顺序排好。":"assets/english-3a/voice/7dc54e50cb8fab59.mp3","正在做的事用 am/is/are 加动词的 ing 形式。":"assets/english-3a/voice/02fdf041862deb93.mp3","正在做的事用现在进行时，be 动词加动词 ing。":"assets/english-3a/voice/cf80d98a953b411a.mp3","比较两样用 more … than，说“最……”用 the most。":"assets/english-3a/voice/a4fdd7d22b021a3a.mp3","画一张从家到学校的小地图，用 Go straight、Turn left 这样的句子把路线说一遍。":"assets/english-3a/voice/7466d99f163dca32.mp3","疑问句里常用 any，肯定句里用 some。":"assets/english-3a/voice/ce5504852508aa6f.mp3","讲过去发生的事，动词要用过去式，lose 变成 lost。":"assets/english-3a/voice/27b2eece78fdbb70.mp3","说具体某一天用 on，日期要用序数词 twelfth。":"assets/english-3a/voice/40a7f1fa8d6a3621.mp3","读 bus 和 much，嘴巴放松，声音短短的。读 use 和 music，声音拉长，像在说“优”。":"assets/english-3a/voice/57614527491d0d89.mp3","读 cake 和 celebrate，嘴巴张开再收住，像在念字母 A。读 family 和 lantern，嘴巴张开就停，声音又短又平。":"assets/english-3a/voice/c831ed0cfe93e921.mp3","读 cut 和 cook，舌根顶住上面再放开，只送气。读 good 和 get，动作一样，但喉咙要振动。":"assets/english-3a/voice/45f2f00382f6c40f.mp3","读 fever 和 she，嘴角往两边拉，声音长。读 bed 和 rest，嘴巴微微张开，声音短。":"assets/english-3a/voice/e14788e4af83fa0f.mp3","读 fish 和 floor，上牙轻碰下唇，只送气不出声。读 very 和 visit，口型一样，但喉咙会振动，摸一摸就知道。":"assets/english-3a/voice/a5a1f4e09d391e2d.mp3","读 nice 和 time，嘴巴从大滑到小，声音拉得长。读 fit 和 six，嘴巴只张开一点，声音又短又快。":"assets/english-3a/voice/3b4b2c1eea643f24.mp3","读 post 和 road，嘴巴圆圆地滑出去，声音长。读 stop 和 shop，嘴巴张开就收住，声音短。":"assets/english-3a/voice/e6f42f893256a9f5.mp3","读 sing 和 song，舌尖靠近牙齿只送气，像小蛇的声音。读 zero 和 zoo，口型一样，喉咙要振动，像小蜜蜂。":"assets/english-3a/voice/d995702a64364709.mp3","过去的事用过去式，give 变成 gave。":"assets/english-3a/voice/f508c248eba2285a.mp3","过去的事用过去式：eat 变 ate，watch 变 watched。":"assets/english-3a/voice/468b5b883e60f455.mp3","选一个你最喜欢的节日，用三句过去式说说去年你们一家做了什么。":"assets/english-3a/voice/d542872818fa4587.mp3","问三个同学怎么来上学，把答案写成 He comes by bike. 这样的句子，注意动词加 s。":"assets/english-3a/voice/687867119418701e.mp3","问时间用 When，回答具体时刻前面用 at。":"assets/english-3a/voice/a56256392c779540.mp3","问病情用 What’s the matter with you? 说症状用 have 加名词。":"assets/english-3a/voice/df68dcbbc7df537d.mp3","问路先说 Excuse me。指路用动词开头的祈使句，又短又清楚。":"assets/english-3a/voice/9b701e0f426d3699.mp3","问过去的事用 Did，回答时动词用过去式 coughed。":"assets/english-3a/voice/0f7e85acca837c7b.mp3"};
const packs=["assets/english-3a/listen-4f1681a6a6c4d99e.json","assets/english-3a/listen-1f755c15d2157aa5.json","assets/english-3a/listen-9a4976c5e1829a6d.json","assets/english-3a/listen-e0b9ce6bd04464d9.json","assets/english-3a/listen-198ceae669a5475b.json","assets/english-3a/listen-d08c7086300e30f1.json","assets/english-3a/listen-a437edfbdaed021a.json","assets/english-3a/listen-0c03acb5debab687.json"];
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
const journeyModes=[flight,memory,post,pictures,floaters,memory,pictures,flight,storm]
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
})({"map":"assets/english-3a/map-e47b586914399b6d-candy.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})