// 人教版 PEP（三年级起点，主编吴欣，2024 新版）三年级下册 · 英语奇遇岛 · 第二季
// 单元名依据新版目录：Meeting new people / My words and actions /
// Tools and senses for learning / Healthy food / Old things / Numbers in life
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['相遇岛','Meeting new people','认识新朋友',
 'hello你好 hi嗨 name名字 new新的 class班级 from来自 meet遇见 welcome欢迎 together一起 friend朋友 boy男孩 girl女孩 teacher老师 classmate同学 happy开心的 glad高兴的 goodbye再见 see_you回头见',
 'a:cat猫 a:bag书包 a:map地图 a:hand手','读 cat、bag、map、hand，嘴巴张开，声音短短的，像小猫一下子跳出来。',
 '见到新同学，先说 Hello，再问名字。听到对方的名字，重复一遍，就不容易忘记。',
 ['Hello! I\u2019m Coco.','你好！我是可可。','Hi, Coco. I\u2019m Ruby.','你好，可可。我是露比。','介绍自己用 I\u2019m 加名字。对方介绍完，也要把名字说出来。'],
 ['Are you new here?','你是新来的吗？','Yes. I\u2019m in Class Two.','是的，我在二班。','回答后多说一句信息，对话就能接下去。'],
 ['Where are you from?','你来自哪里？','I\u2019m from Nanjing.','我来自南京。','from 后面接地方的名字。'],
 ['Nice to meet you!','很高兴认识你！','Nice to meet you too!','我也很高兴认识你！','回答时加上 too，表示“也”。'],
 'I like apples.'],

 ['礼貌岛','My words and actions','说话做事有礼貌',
 'please请 thank_you谢谢 sorry对不起 excuse_me打扰一下 may_I我可以吗 here_you_are给你 welcome不客气 wait等 queue排队 quiet安静的 share分享 help帮助 open打开 close关上 careful小心的 kind友好的 door门 window窗户',
 'e:pen钢笔 e:ten十 e:red红色的 e:desk课桌','读 pen、ten、red、desk，嘴巴微微张开，声音短，像轻轻按一下琴键。',
 '想借东西先说 May I …? 别人帮了忙说 Thank you. 把这两句挂在嘴边，谁都愿意帮你。',
 ['May I use your pen?','我可以用你的钢笔吗？','Here you are.','给你。','借东西用 May I …? 很有礼貌。递东西说 Here you are.'],
 ['Thank you very much.','非常感谢。','You\u2019re welcome.','不客气。','别人道谢，就回 You\u2019re welcome.'],
 ['Excuse me, can I come in?','打扰一下，我可以进来吗？','Yes, please.','可以，请进。','打断别人之前先说 Excuse me.'],
 ['Please be quiet.','请安静。','Sorry. I\u2019ll be careful.','对不起，我会注意的。','提醒别人用 Please 开头，语气更柔和。'],
 'I\u2019m from Nanjing.'],

 ['感官岛','Tools and senses for learning','用工具和感官学习',
 'look看 listen听 touch摸 smell闻 taste尝 eye眼睛 ear耳朵 nose鼻子 hand手 mouth嘴巴 book书 pen钢笔 pencil铅笔 ruler尺子 rubber橡皮 glass放大镜 colour颜色 soft柔软的',
 'i:big大的 i:six六 i:pin别针 i:ink墨水','读 big、six、pin、ink，嘴巴只张开一点点，声音又短又轻。',
 '学新东西时，先看一看，再听一听，能摸就摸一摸。用不同的感官，记得更牢。',
 ['What can you see?','你能看见什么？','I can see a rainbow.','我能看见一道彩虹。','can see 表示能看见。回答时说出具体的东西。'],
 ['Listen! What is it?','听！那是什么？','It\u2019s the rain.','是雨声。','listen 是用心去听，look 是用眼去看。'],
 ['Touch it. How does it feel?','摸一摸，感觉怎么样？','It\u2019s soft.','很柔软。','feel 是感觉。回答用 It\u2019s 加一个描述词。'],
 ['What do you need?','你需要什么？','I need a ruler and a rubber.','我需要一把尺子和一块橡皮。','need 是需要。用 and 把两样东西连起来。'],
 'Here you are.'],

 ['果园岛','Healthy food','吃得健康',
 'food食物 eat吃 drink喝 milk牛奶 egg鸡蛋 rice米饭 bread面包 fish鱼 meat肉 vegetable蔬菜 fruit水果 strawberry草莓 mushroom蘑菇 water水 healthy健康的 sweet甜的 hungry饿的 breakfast早餐',
 'o:box盒子 o:dog狗 o:hot热的 o:pot锅','读 box、dog、hot、pot，嘴巴张开成圆形，声音短促。',
 '早餐要有一样主食、一样蛋白质、一样水果。说说你今天吃了什么，用 I have …。',
 ['What do you have for breakfast?','你早餐吃什么？','I have milk and bread.','我喝牛奶、吃面包。','for breakfast 是“作为早餐”。'],
 ['Do you like vegetables?','你喜欢蔬菜吗？','Yes, I do. They\u2019re healthy.','喜欢，它们很健康。','回答 Do you …? 用 Yes, I do. 或 No, I don\u2019t.'],
 ['Are you hungry?','你饿了吗？','Yes. May I have an egg?','饿了，我可以吃个鸡蛋吗？','hungry 是饿。要东西吃可以说 May I have …?'],
 ['Too many sweets are bad.','糖吃太多不好。','I know. I\u2019ll drink water.','我知道，我去喝水。','too many 后面接可数名词的复数。'],
 'Touch it with your hand.'],

 ['旧物岛','Old things','旧东西的故事',
 'old旧的 new新的 thing东西 toy玩具 box盒子 photo照片 story故事 keep保存 give给 clean干净的 broken坏了的 fix修理 use使用 again再一次 still仍然 lovely可爱的 mine我的 yours你的',
 'u:cup杯子 u:bus公交车 u:sun太阳 u:duck鸭子','读 cup、bus、sun、duck，嘴巴放松地张开，声音短，像轻轻叹一口气。',
 '找一件家里的旧东西，想想它是谁的、用了多久。旧东西修一修，还能接着用。',
 ['Is this toy old?','这个玩具旧吗？','Yes, but I still like it.','旧了，但我还是喜欢它。','but 用来连接两句意思相反的话。'],
 ['Whose photo is this?','这是谁的照片？','It\u2019s my grandpa\u2019s.','是我爷爷的。','人名或称呼后面加撇号和 s，表示“谁的”。'],
 ['The box is broken.','这个盒子坏了。','Dad can fix it.','爸爸能修好它。','broken 是坏了的，fix 是修理。'],
 ['What do you do with old toys?','旧玩具你怎么处理？','I give them to my cousin.','我送给我的表弟。','give them to 后面接人。them 指前面说过的玩具。'],
 'I have milk and bread.'],

 ['数字岛','Numbers in life','生活里的数字',
 'number数字 one一 two二 three三 four四 five五 six六 seven七 eight八 nine九 ten十 count数 how_many多少 room房间 floor楼层 phone电话 old岁数 tall高的',
 'a:name名字 a:cake蛋糕 i:nine九 i:kite风筝','读 name 和 cake，嘴巴滑一下，像在说字母 A。读 nine 和 kite，像在说字母 I。词尾那个 e 不发音。',
 '数一数身边的东西：楼层、门牌、几个人。数完用 There are … 说出来。',
 ['How many flags can you see?','你能看见几面旗子？','I can see six flags.','我能看见六面旗子。','How many 后面接名词复数。'],
 ['What floor do you live on?','你住几楼？','I live on the ninth floor.','我住九楼。','说第几层，数字要用 ninth 这样的形式。'],
 ['How old is your brother?','你弟弟几岁？','He\u2019s seven.','他七岁。','How old 问年龄，回答直接说数字。'],
 ['There are ten pine trees.','这里有十棵松树。','Let\u2019s count them again.','我们再数一遍吧。','There are 后面接复数，表示“有几个”。'],
 'Dad can fix it.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['认识新同学','打招呼 Hello / Hi，介绍自己 I\u2019m …，问名字 What\u2019s your name?','说来处用 I\u2019m from …，后面接城市或国家。','和三位同学互相介绍，把他们的名字和来处记在小卡片上。'],
 ['礼貌三件套','请求用 May I …? 道谢用 Thank you. 道歉用 Sorry.','递东西说 Here you are. 回应道谢说 You\u2019re welcome.','一天里数一数自己说了几次 please 和 thank you。'],
 ['五官小实验','看用 look，听用 listen，摸用 touch，闻用 smell，尝用 taste。','说能力用 can：I can see / I can hear。','蒙上眼睛摸三样东西，用英语说出它们摸起来怎么样。'],
 ['健康早餐盘','说吃喝用 have：I have milk for breakfast.','问喜好用 Do you like …? 肯定 Yes, I do. 否定 No, I don\u2019t.','画一个早餐盘，写上三样食物的英文，说说为什么健康。'],
 ['旧物的故事','说归属在名字后加 \u2019s：my grandpa\u2019s photo。','old 和 new 是一对，broken 的反义是 good。','挑一件家里的旧物，用三句英文介绍它是谁的、多旧了、还能不能用。'],
 ['数字小达人','问数量用 How many，后面接名词复数。','问年龄用 How old，说楼层要用 ninth 这样的序数。','数出教室里的门、窗、灯各有几个，用 There are … 说出来。']
]

;[
 [
 ['听线索选回应','Hi! I\u2019m Ruby. What\u2019s your name?',['I\u2019m Coco.','I\u2019m fine.','I\u2019m nine.'],'对方问名字，要回答名字。'],
 ['介绍自己','___ Coco.','I\u2019m','My','Me','介绍自己用 I\u2019m 加名字。'],
 ['问对方来自哪里','Where are you ___?','from','in','to','问来处用 Where are you from?'],
 ['回应初次见面','Nice to meet you ___!','too','two','to','表示“也”用 too。'],
 ['找出 a 读短音的词','听一听','bag','name','cake','bag 里的 a 读短音。']
 ],[
 ['听线索选句子','你想借同桌的橡皮。',['May I use your rubber?','Here you are.','You\u2019re welcome.'],'借东西要先问 May I …?'],
 ['礼貌地递东西','___ you are.','Here','There','This','递东西说 Here you are.'],
 ['回应别人的道谢','You\u2019re ___.','welcome','welcomed','welcoming','回应道谢用 You\u2019re welcome.'],
 ['打断别人之前','___ me, can I come in?','Excuse','Sorry','Please','打扰别人先说 Excuse me.'],
 ['找出 e 读短音的词','声音短而轻','ten','tree','three','ten 里的 e 读短音。']
 ],[
 ['听线索猜感官','I close my eyes and use my ears.',['listen','look','taste'],'闭上眼睛用耳朵，就是在听。'],
 ['用眼睛','I can ___ a rainbow.','see','hear','smell','用眼睛是 see。'],
 ['需要两样文具','I need a ruler ___ a rubber.','and','or not','with no','连接两样东西用 and。'],
 ['形容摸起来柔软','It ___ soft.','feels','feel','feeling','主语 It 后面动词加 s。'],
 ['找出 i 读短音的词','嘴巴只开一点点','six','kite','nine','six 里的 i 读短音。']
 ],[
 ['听线索选食物','I\u2019m thirsty and I want something healthy.',['a glass of milk','three sweets','a big cake'],'渴了又要健康，选牛奶。'],
 ['说早餐吃什么','I ___ bread for breakfast.','have','am','do','说吃喝用 have。'],
 ['回答喜欢蔬菜','Do you like vegetables? Yes, I ___.','do','am','like','用 Do 提问就用 do 回答。'],
 ['糖吃得太多','___ many sweets are bad.','Too','Very','Much','too many 表示太多。'],
 ['找出 o 读短音的词','嘴巴张圆','pot','nose','home','pot 里的 o 读短音。']
 ],[
 ['听线索做判断','The box is broken, but Dad has a toolbox.',['可以修好','只能扔掉','要买新的'],'有工具箱，说明可以修。'],
 ['这是爷爷的照片','It\u2019s my ___ photo.','grandpa\u2019s','grandpa','grandpas','表示“谁的”在名字后加 \u2019s。'],
 ['旧了但还喜欢','It\u2019s old, ___ I still like it.','but','and so','because of','前后意思相反用 but。'],
 ['把玩具送人','I give ___ to my cousin.','them','they','their','动词后面用 them。'],
 ['找出 u 读短音的词','声音放松又短','duck','use','cute','duck 里的 u 读短音。']
 ],[
 ['听线索数一数','Three flags are red and three are yellow.',['六面旗子','三面旗子','九面旗子'],'三加三是六。'],
 ['询问数量','How ___ trees are there?','many','much','old','trees 可数，用 How many。'],
 ['说明有十棵树','There ___ ten pine trees.','are','is','be','复数用 are。'],
 ['问年龄','How ___ is your brother?','old','many','tall','问年龄用 How old。'],
 ['找出 i 读字母名的词','词尾有不发音的 e','kite','big','pin','kite 里的 i 读字母 I 的音。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'sunset',
 title:'英语奇遇岛·第二季', grade:'三年级下册', icon:'🏝️', key:'english-pep3b-1',
 blurb:'打招呼、讲礼貌、用五官去认识世界。六座小岛再闯一遍，英语越说越溜。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-c9a6276756a0def6.webp',
 titles:['相遇飞行队','礼貌翻翻乐','感官猜猜看','果园大丰收','旧物寻宝记','数字水球炮'],
 rooms:[0,3,1,1,3,2,2],
 modes:['flight','memory','pictures','orchard','floaters','post','storm']
}
// 沿用奇遇岛那张图的六座小岛，热点都是画面里真实画着的东西。
const landmarks=[
[63,58,[396,135,'balloon','气球','Two balloons are for new friends.','两个气球是送给新朋友的。'],[290,246,'rabbit','兔子','The rabbit says hello.','兔子在打招呼。'],[423,285,'fox','狐狸','The fox is new here.','狐狸是新来的。'],[216,170,'tree','树','We meet under the tree.','我们在树下见面。']],
[566,45,[808,265,'door','门','Please open the door.','请把门打开。'],[698,218,'window','窗户','May I close the window?','我可以关窗户吗？'],[972,161,'apple','苹果','Here you are. An apple for you.','给你，一个苹果。'],[870,113,'roof','屋顶','The roof is red.','屋顶是红色的。']],
[518,421,[782,478,'rainbow','彩虹','Look! I can see a rainbow.','看！我能看见一道彩虹。'],[646,596,'cloud','云','The cloud is soft and white.','云朵又白又软。'],[786,623,'crystal','水晶','Touch the crystal. It\u2019s cold.','摸摸水晶，它是凉的。'],[726,685,'paint','颜料','Smell the paint, please.','闻一闻这颜料。']],
[994,410,[1250,522,'sunflower','向日葵','The sunflower is tall.','向日葵很高。'],[1156,652,'strawberry','草莓','Strawberries are sweet.','草莓很甜。'],[1461,662,'mushroom','蘑菇','Wash the mushrooms first.','先把蘑菇洗一洗。'],[1355,678,'watering can','浇水壶','Water the plants, please.','请给植物浇水。']],
[1071,57,[1322,217,'giraffe','长颈鹿','This toy giraffe is old.','这只玩具长颈鹿很旧了。'],[1397,304,'elephant','大象','My elephant is still lovely.','我的大象还是很可爱。'],[1480,192,'waterfall','瀑布','The waterfall is still here.','瀑布还在那里。'],[1225,210,'banana','香蕉','Keep the banana box.','把装香蕉的盒子留着。']],
[15,407,[300,530,'tower','塔','The tower has nine floors.','这座塔有九层。'],[336,453,'flag','旗子','Count the flags with me.','和我一起数旗子。'],[298,664,'gate','大门','There is one gate.','这里有一扇大门。'],[157,646,'pine tree','松树','Ten pine trees stand here.','这里立着十棵松树。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
