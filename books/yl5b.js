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
