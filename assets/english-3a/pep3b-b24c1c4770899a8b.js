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
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@again":"assets/english-3a/voice/2a9606567ba5742b.mp3","@book":"assets/english-3a/voice/2283582af28bb086.mp3","@box":"assets/english-3a/voice/c6df782aebb902bc.mp3","@boy":"assets/english-3a/voice/e49c14566b02d501.mp3","@bread":"assets/english-3a/voice/f5b615eb038c2bb0.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","@broken":"assets/english-3a/voice/8b94b23c58b62f03.mp3","@careful":"assets/english-3a/voice/699a26208334996c.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@class":"assets/english-3a/voice/7a827b2ec02c2c59.mp3","@classmate":"assets/english-3a/voice/c62a6eb40cf46948.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@close":"assets/english-3a/voice/e8a1d6fe365fc1c3.mp3","@colour":"assets/english-3a/voice/f1a9ef2aa176d2fd.mp3","@count":"assets/english-3a/voice/3fbc0ed6253c6587.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@door":"assets/english-3a/voice/5f73c2f6547b2fd3.mp3","@drink":"assets/english-3a/voice/cc7251d9fb3c03e7.mp3","@ear":"assets/english-3a/voice/d5e4eee6b5536aa4.mp3","@eat":"assets/english-3a/voice/532971c808a235b3.mp3","@egg":"assets/english-3a/voice/7e1eee649bf0ccc8.mp3","@eight":"assets/english-3a/voice/f5ff568b0b172e33.mp3","@excuse me":"assets/english-3a/voice/a25ae897bec956d5.mp3","@eye":"assets/english-3a/voice/19b263a98fad6397.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","@five":"assets/english-3a/voice/cbc4e3d6cc5d3a66.mp3","@fix":"assets/english-3a/voice/22b9bbe4d168c8b4.mp3","@floor":"assets/english-3a/voice/6ef10bed58ada859.mp3","@food":"assets/english-3a/voice/d9b33fe31539000f.mp3","@four":"assets/english-3a/voice/60eefce29be3b491.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","@from":"assets/english-3a/voice/9905734cae5df2f6.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","@girl":"assets/english-3a/voice/2e972857a7517f4e.mp3","@give":"assets/english-3a/voice/e90e6c6287f48f45.mp3","@glad":"assets/english-3a/voice/64b382d14f767a0a.mp3","@glass":"assets/english-3a/voice/68825f30d4c0f200.mp3","@goodbye":"assets/english-3a/voice/25c7eb7d3f32279d.mp3","@hand":"assets/english-3a/voice/f057641a7282c859.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","@healthy":"assets/english-3a/voice/2e14f4c35e66f780.mp3","@hello":"assets/english-3a/voice/3d9359d9029a941a.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@here you are":"assets/english-3a/voice/64ce29d8b844f039.mp3","@hi":"assets/english-3a/voice/fce0205face283c6.mp3","@how many":"assets/english-3a/voice/56e387eed403c01e.mp3","@hungry":"assets/english-3a/voice/eca543d71c83f02a.mp3","@keep":"assets/english-3a/voice/a771637cf95cffa9.mp3","@kind":"assets/english-3a/voice/3baa884eeb4e0992.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@listen":"assets/english-3a/voice/aac6c3eab9d7a818.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","@lovely":"assets/english-3a/voice/ab8bc591ea1eed09.mp3","@may I":"assets/english-3a/voice/ce4bb96dc0bd11bd.mp3","@meat":"assets/english-3a/voice/c61b522f550e9d69.mp3","@meet":"assets/english-3a/voice/035115ce0f3684a8.mp3","@milk":"assets/english-3a/voice/e9bfa35ffdef045b.mp3","@mine":"assets/english-3a/voice/fdece91a0382ad52.mp3","@mouth":"assets/english-3a/voice/33151544a1348cd9.mp3","@mushroom":"assets/english-3a/voice/6409a5debc1ebbeb.mp3","@name":"assets/english-3a/voice/0778158690e412a1.mp3","@new":"assets/english-3a/voice/6ac77e5f35d7c2c1.mp3","@nine":"assets/english-3a/voice/cb3ec8c30dc60660.mp3","@nose":"assets/english-3a/voice/6095177fa3eed6d6.mp3","@number":"assets/english-3a/voice/380bcf4d4cbae00b.mp3","@old":"assets/english-3a/voice/f4866b8f350869fe.mp3","@one":"assets/english-3a/voice/8bd1575338a2bfd6.mp3","@open":"assets/english-3a/voice/4dafe7b386ede88d.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@pen":"assets/english-3a/voice/2857d5fdd9137f00.mp3","@pencil":"assets/english-3a/voice/8c9347132c8efa84.mp3","@phone":"assets/english-3a/voice/2793ed090c6f662e.mp3","@photo":"assets/english-3a/voice/b6c072573fdefc2c.mp3","@please":"assets/english-3a/voice/aeb815876dc41129.mp3","@queue":"assets/english-3a/voice/6811f403bc0d36e7.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@rice":"assets/english-3a/voice/883210e41be271a0.mp3","@room":"assets/english-3a/voice/6bd11c0d1b2c2809.mp3","@rubber":"assets/english-3a/voice/80ea2b9be29eea41.mp3","@ruler":"assets/english-3a/voice/d3502d0938e0ccce.mp3","@see you":"assets/english-3a/voice/423c50139b83d78c.mp3","@seven":"assets/english-3a/voice/182cc577dbd8de61.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@six":"assets/english-3a/voice/6b1aac7cb814a0f4.mp3","@smell":"assets/english-3a/voice/0b65dd438c980283.mp3","@soft":"assets/english-3a/voice/111efc6c53702277.mp3","@sorry":"assets/english-3a/voice/421679866679f28e.mp3","@still":"assets/english-3a/voice/ad465a48da1a2260.mp3","@story":"assets/english-3a/voice/bc3b93d841d011ce.mp3","@strawberry":"assets/english-3a/voice/20c4c092dc1757e9.mp3","@sweet":"assets/english-3a/voice/02fa8e5628a7b17c.mp3","@tall":"assets/english-3a/voice/f66423764d59d486.mp3","@taste":"assets/english-3a/voice/4547b0aa3582c503.mp3","@teacher":"assets/english-3a/voice/6a30e200cf8eea5f.mp3","@ten":"assets/english-3a/voice/ba437d1df1d91562.mp3","@thank you":"assets/english-3a/voice/5ac11426796732b0.mp3","@thing":"assets/english-3a/voice/c4ab7f9fd3e2af98.mp3","@three":"assets/english-3a/voice/d744269f10f9e343.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@touch":"assets/english-3a/voice/c22d9619e2b02a2a.mp3","@toy":"assets/english-3a/voice/737b0835f856b864.mp3","@two":"assets/english-3a/voice/97061c09d3582d3a.mp3","@use":"assets/english-3a/voice/a714b5d8926ed8b2.mp3","@vegetable":"assets/english-3a/voice/bb65cc5bd1682168.mp3","@wait":"assets/english-3a/voice/7943fd901316b4e8.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@welcome":"assets/english-3a/voice/3e64654d26e5f7a1.mp3","@window":"assets/english-3a/voice/0b18ee52c3b15b89.mp3","@yours":"assets/english-3a/voice/f5009e941a537063.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you hungry?":"assets/english-3a/voice/12d3e81fbed2e028.mp3","Are you new here?":"assets/english-3a/voice/d8aecdaa39a5f953.mp3","Count the flags with me.":"assets/english-3a/voice/ebeb8c532de69f71.mp3","Dad can fix it.":"assets/english-3a/voice/0abe3e3f1a668dbc.mp3","Do you like vegetables?":"assets/english-3a/voice/aa6238471dc989fd.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Excuse me, can I come in?":"assets/english-3a/voice/0ad41d09221f1e0c.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Healthy food":"assets/english-3a/voice/d084ca738be13c8d.mp3","Hello! I’m Coco.":"assets/english-3a/voice/3402bba2c91f3627.mp3","Here you are.":"assets/english-3a/voice/c0f3016298924703.mp3","Here you are. An apple for you.":"assets/english-3a/voice/fa1c869df38a5bb4.mp3","He’s seven.":"assets/english-3a/voice/e4562f7275659dd2.mp3","Hi, Coco. I’m Ruby.":"assets/english-3a/voice/24ff3984176f22bc.mp3","How many flags can you see?":"assets/english-3a/voice/5e3699927834920b.mp3","How many 后面接名词复数。":"assets/english-3a/voice/f107dab6130df321.mp3","How old is your brother?":"assets/english-3a/voice/4c87935bd8be463f.mp3","How old 问年龄，回答直接说数字。":"assets/english-3a/voice/96efdd7b09bdb1f8.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can see a rainbow.":"assets/english-3a/voice/9c267d553ec12f89.mp3","I can see six flags.":"assets/english-3a/voice/7054ebfa4b339aba.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I give them to my cousin.":"assets/english-3a/voice/6d04d98f73a23a31.mp3","I have milk and bread.":"assets/english-3a/voice/dea78e9f534a9eba.mp3","I know. I’ll drink water.":"assets/english-3a/voice/a2e4df2200f07109.mp3","I like apples.":"assets/english-3a/voice/ab8d97e7a1f6162f.mp3","I live on the ninth floor.":"assets/english-3a/voice/9d62b01268a38879.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I need a ruler and a rubber.":"assets/english-3a/voice/87a5bc13a4c5105b.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is this toy old?":"assets/english-3a/voice/33647a128dda45ed.mp3","It’s my grandpa’s.":"assets/english-3a/voice/f80d1d37242b99b9.mp3","It’s soft.":"assets/english-3a/voice/89a7e8ed40bf1bf5.mp3","It’s the rain.":"assets/english-3a/voice/88a68948b2b81940.mp3","I’m from Nanjing.":"assets/english-3a/voice/d25dd74ec102c28b.mp3","Keep the banana box.":"assets/english-3a/voice/defc08a24af7a27f.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Let’s count them again.":"assets/english-3a/voice/68017a6b38366b9a.mp3","Listen! What is it?":"assets/english-3a/voice/f3eafbbc945b8912.mp3","Look! I can see a rainbow.":"assets/english-3a/voice/de65f153cdede9d0.mp3","May I close the window?":"assets/english-3a/voice/9b6b4d1dc96089d4.mp3","May I use your pen?":"assets/english-3a/voice/1212a086ddabee79.mp3","Meeting new people":"assets/english-3a/voice/b881d60816fd4d02.mp3","My elephant is still lovely.":"assets/english-3a/voice/273976e141632f95.mp3","My words and actions":"assets/english-3a/voice/5f07f835aa5fe99a.mp3","Nice to meet you too!":"assets/english-3a/voice/0e15320c116d4b32.mp3","Nice to meet you!":"assets/english-3a/voice/760b835d95911a20.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","Numbers in life":"assets/english-3a/voice/695d3f1840cf0eb5.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","Old things":"assets/english-3a/voice/36fe54fad60c2b00.mp3","Please be quiet.":"assets/english-3a/voice/f624b0aefd3d213b.mp3","Please open the door.":"assets/english-3a/voice/6f72b56fc8a71048.mp3","Smell the paint, please.":"assets/english-3a/voice/4dd86f4b63ba1212.mp3","Sorry. I’ll be careful.":"assets/english-3a/voice/5dd0dd135ec8a74e.mp3","Strawberries are sweet.":"assets/english-3a/voice/2fb5d0021af53acd.mp3","Ten pine trees stand here.":"assets/english-3a/voice/37c1145c997e3255.mp3","Thank you very much.":"assets/english-3a/voice/c77c8f3aa92a23ac.mp3","The box is broken.":"assets/english-3a/voice/25342be86fca5210.mp3","The cloud is soft and white.":"assets/english-3a/voice/ef4cc271eee84f9f.mp3","The fox is new here.":"assets/english-3a/voice/5bb15adc86b483bf.mp3","The rabbit says hello.":"assets/english-3a/voice/796aa17773ca3096.mp3","The roof is red.":"assets/english-3a/voice/682b0160540e313e.mp3","The sunflower is tall.":"assets/english-3a/voice/c0bbb9fc2f85d11d.mp3","The tower has nine floors.":"assets/english-3a/voice/a68e872cef08b3b8.mp3","The waterfall is still here.":"assets/english-3a/voice/57cc270ddd7ce650.mp3","There are ten pine trees.":"assets/english-3a/voice/cd1207dec6ea1700.mp3","There are 后面接复数，表示“有几个”。":"assets/english-3a/voice/abb0187dc2a5064a.mp3","There is one gate.":"assets/english-3a/voice/cb14a1646806aca1.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This toy giraffe is old.":"assets/english-3a/voice/c006ff4bc97f992c.mp3","Too many sweets are bad.":"assets/english-3a/voice/30e062c21ffb8b11.mp3","Tools and senses for learning":"assets/english-3a/voice/bd84e588b736d06f.mp3","Touch it with your hand.":"assets/english-3a/voice/f65e05b7d983138a.mp3","Touch it. How does it feel?":"assets/english-3a/voice/510f46f2e57c4260.mp3","Touch the crystal. It’s cold.":"assets/english-3a/voice/32e8a0eb37706126.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Two balloons are for new friends.":"assets/english-3a/voice/52253e00a3f8ba36.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","Wash the mushrooms first.":"assets/english-3a/voice/8c2fc672083d2dbe.mp3","Water the plants, please.":"assets/english-3a/voice/d03d1baea70f6172.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We meet under the tree.":"assets/english-3a/voice/b5b018aa11b34ed5.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What can you see?":"assets/english-3a/voice/3635992ad97960fe.mp3","What do you do with old toys?":"assets/english-3a/voice/c30f66e23d8175cb.mp3","What do you have for breakfast?":"assets/english-3a/voice/7dfca5b68dc78949.mp3","What do you need?":"assets/english-3a/voice/28079490f405fa51.mp3","What floor do you live on?":"assets/english-3a/voice/8a8925d60d1df652.mp3","Where are you from?":"assets/english-3a/voice/4bac035c37fc2a24.mp3","Whose photo is this?":"assets/english-3a/voice/e714d1133474af55.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, I do. They’re healthy.":"assets/english-3a/voice/3777a1077c8a8d37.mp3","Yes, but I still like it.":"assets/english-3a/voice/562470cf6505cb5d.mp3","Yes, please.":"assets/english-3a/voice/7aa84cc6961e5a9d.mp3","Yes. I’m in Class Two.":"assets/english-3a/voice/6099b2a138a52b2a.mp3","Yes. May I have an egg?":"assets/english-3a/voice/ddf806ba0f36d977.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","You’re welcome.":"assets/english-3a/voice/7625c74575f38f0e.mp3","again":"assets/english-3a/voice/6965f4f64806f90b.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","box":"assets/english-3a/voice/9de5d80d5f9f4786.mp3","boy":"assets/english-3a/voice/45a2cb8c8b7d5d9f.mp3","bread":"assets/english-3a/voice/a1952d98685e4dc8.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","broken":"assets/english-3a/voice/48d0dec5fa9a3267.mp3","broken 是坏了的，fix 是修理。":"assets/english-3a/voice/bbc6e2e41ee43d21.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","but 用来连接两句意思相反的话。":"assets/english-3a/voice/6a17c32964f52934.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","can see 表示能看见。回答时说出具体的东西。":"assets/english-3a/voice/54ad70c82d3b682d.mp3","careful":"assets/english-3a/voice/4eec2169d5b7d17d.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","class":"assets/english-3a/voice/6c65785c80a91a95.mp3","classmate":"assets/english-3a/voice/43a4ffd9a89c04e5.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","close":"assets/english-3a/voice/00f32620e9118adc.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","colour":"assets/english-3a/voice/a85869f1a169faa8.mp3","count":"assets/english-3a/voice/e3f787b66e79addf.mp3","crystal":"assets/english-3a/voice/9b65ca8d285e6ca5.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","desk":"assets/english-3a/voice/4ed1d5846210e094.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","drink":"assets/english-3a/voice/537c0bcdc92852b2.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","ear":"assets/english-3a/voice/75253457760512cc.mp3","eat":"assets/english-3a/voice/5c2ea463516870ca.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","eight":"assets/english-3a/voice/3a4d343b8cfada14.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","excuse me":"assets/english-3a/voice/5d603b781021db00.mp3","eye":"assets/english-3a/voice/f7c8ac03aac35d06.mp3","feel 是感觉。回答用 It’s 加一个描述词。":"assets/english-3a/voice/333577972a3fd9c3.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","five":"assets/english-3a/voice/39356d33e39eab65.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","fix":"assets/english-3a/voice/e7a7272ffcdce769.mp3","flag":"assets/english-3a/voice/c56b0d2b53524c0b.mp3","floor":"assets/english-3a/voice/fa1f183d3ee7bca1.mp3","food":"assets/english-3a/voice/e37e89bf6b2b1505.mp3","for breakfast 是“作为早餐”。":"assets/english-3a/voice/d065153a2f167cc5.mp3","four":"assets/english-3a/voice/913f5c123c270d43.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","from":"assets/english-3a/voice/8a64bcf833cd9be2.mp3","from 后面接地方的名字。":"assets/english-3a/voice/6a348f649ff19f24.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","gate":"assets/english-3a/voice/8af2cabdab6e1d05.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","girl":"assets/english-3a/voice/365f6224b4945cd9.mp3","give":"assets/english-3a/voice/d7205eaab086903a.mp3","give them to 后面接人。them 指前面说过的玩具。":"assets/english-3a/voice/089bbc43ef3f2d33.mp3","glad":"assets/english-3a/voice/78027089a3de533d.mp3","glass":"assets/english-3a/voice/84ff3e90e4c8d9ce.mp3","goodbye":"assets/english-3a/voice/d1af02969b983b50.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","healthy":"assets/english-3a/voice/ebfc59326d5586a3.mp3","hello":"assets/english-3a/voice/66c5426b8d7b69be.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","here you are":"assets/english-3a/voice/24a72d8bb720ec82.mp3","hi":"assets/english-3a/voice/2cc13dc2092689d6.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","how many":"assets/english-3a/voice/9fc1a21f9105b76c.mp3","hungry":"assets/english-3a/voice/b990b0ef7bd56663.mp3","hungry 是饿。要东西吃可以说 May I have …?":"assets/english-3a/voice/0fa972f27057323c.mp3","ink":"assets/english-3a/voice/10cb10b17db7dc2f.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","kind":"assets/english-3a/voice/c00d35d088a1ca9c.mp3","kite":"assets/english-3a/voice/5dc6c0e69d70b7b8.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","listen":"assets/english-3a/voice/16cb2db1f2d98e1c.mp3","listen 是用心去听，look 是用眼去看。":"assets/english-3a/voice/957e116f5025d64f.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","lovely":"assets/english-3a/voice/77eb5413b6de1de4.mp3","map":"assets/english-3a/voice/272e3378aa7277ce.mp3","may I":"assets/english-3a/voice/d2a3ca623c725b88.mp3","meat":"assets/english-3a/voice/1a255c1bd23e3e41.mp3","meet":"assets/english-3a/voice/87e1cab698b824de.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","mine":"assets/english-3a/voice/26db9a268bf247a8.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","mouth":"assets/english-3a/voice/f045d96c9b77d5ac.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","name":"assets/english-3a/voice/3d7916377ff64ba4.mp3","need 是需要。用 and 把两样东西连起来。":"assets/english-3a/voice/c1d566aec3416cb7.mp3","new":"assets/english-3a/voice/1098995f6393a22a.mp3","nine":"assets/english-3a/voice/b517f3f15ba2a6f2.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","number":"assets/english-3a/voice/b55b68e051d7afea.mp3","old":"assets/english-3a/voice/f852bab81e35aba4.mp3","one":"assets/english-3a/voice/319292426126dea3.mp3","open":"assets/english-3a/voice/884a44d027b2b051.mp3","paint":"assets/english-3a/voice/528e83f2d9050a3c.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","pencil":"assets/english-3a/voice/ada2a89b2b1c3cc9.mp3","phone":"assets/english-3a/voice/2cd2403f6414e61a.mp3","photo":"assets/english-3a/voice/3bc07adef3bc3cdc.mp3","pin":"assets/english-3a/voice/c801692cfa04593f.mp3","pine tree":"assets/english-3a/voice/ebb6c7de613ce4a2.mp3","please":"assets/english-3a/voice/4724a7e1fb2b0b56.mp3","pot":"assets/english-3a/voice/36e4b0c0a8e640bb.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","queue":"assets/english-3a/voice/975b487a1d4d13dd.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","rice":"assets/english-3a/voice/92d06baee64dcf69.mp3","roof":"assets/english-3a/voice/647a8ca585fa40f6.mp3","room":"assets/english-3a/voice/49b265fd6b2daede.mp3","rubber":"assets/english-3a/voice/f56ead2ba451e2cb.mp3","ruler":"assets/english-3a/voice/33e02187854440db.mp3","see you":"assets/english-3a/voice/78148cc8aa6ab371.mp3","seven":"assets/english-3a/voice/c23c09215c2846ea.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","six":"assets/english-3a/voice/d18f1c024b73226d.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","smell":"assets/english-3a/voice/cd673a52a115869d.mp3","soft":"assets/english-3a/voice/17e63cbe869890ce.mp3","sorry":"assets/english-3a/voice/15301e0745ae7f7f.mp3","still":"assets/english-3a/voice/57c874b767eb4c29.mp3","story":"assets/english-3a/voice/56f8ab7ba37f1658.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sunflower":"assets/english-3a/voice/cb0c450919594dcc.mp3","sweet":"assets/english-3a/voice/53bd3a4806bfbdc0.mp3","tall":"assets/english-3a/voice/5a405de03bc16533.mp3","taste":"assets/english-3a/voice/c3f29186ec81c327.mp3","teacher":"assets/english-3a/voice/d95826adb6dcde9d.mp3","ten":"assets/english-3a/voice/2e990be65dea0d32.mp3","thank you":"assets/english-3a/voice/9e866c2788bb6ce7.mp3","thing":"assets/english-3a/voice/0b4ac3d6a4835be7.mp3","three":"assets/english-3a/voice/e4c2f78265b18f83.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","too many 后面接可数名词的复数。":"assets/english-3a/voice/9ee24c10b1c5147e.mp3","touch":"assets/english-3a/voice/7bbf2b1520bc1aae.mp3","tower":"assets/english-3a/voice/e1da5f84f326bcee.mp3","toy":"assets/english-3a/voice/06a9029d5c41a697.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","two":"assets/english-3a/voice/501088ecdc092b0d.mp3","use":"assets/english-3a/voice/84d7e703d01da664.mp3","vegetable":"assets/english-3a/voice/04f4feabb59540c2.mp3","wait":"assets/english-3a/voice/aa262526315902c0.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","waterfall":"assets/english-3a/voice/140c6d81abe1b3e1.mp3","watering can":"assets/english-3a/voice/78a1244c4303a35d.mp3","welcome":"assets/english-3a/voice/0e569fe7faac3a3b.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","yours":"assets/english-3a/voice/f35f96fdab1c6ed5.mp3","人名或称呼后面加撇号和 s，表示“谁的”。":"assets/english-3a/voice/ed4e4ffbe3a2d1ad.mp3","介绍自己用 I’m 加名字。对方介绍完，也要把名字说出来。":"assets/english-3a/voice/84714c46e6e7c5c8.mp3","借东西用 May I …? 很有礼貌。递东西说 Here you are.":"assets/english-3a/voice/c349e9a4a6f80a86.mp3","别人道谢，就回 You’re welcome.":"assets/english-3a/voice/b963c31e3682473f.mp3","回答 Do you …? 用 Yes, I do. 或 No, I don’t.":"assets/english-3a/voice/7da94e1e018b1e1c.mp3","回答后多说一句信息，对话就能接下去。":"assets/english-3a/voice/311d11939b5f1269.mp3","回答时加上 too，表示“也”。":"assets/english-3a/voice/0b545e63a32d0e60.mp3","学新东西时，先看一看，再听一听，能摸就摸一摸。用不同的感官，记得更牢。":"assets/english-3a/voice/5cca7c4416d22f6b.mp3","想借东西先说 May I …? 别人帮了忙说 Thank you. 把这两句挂在嘴边，谁都愿意帮你。":"assets/english-3a/voice/53e4a775dda177c7.mp3","打断别人之前先说 Excuse me.":"assets/english-3a/voice/ea22738cb1d2672c.mp3","找一件家里的旧东西，想想它是谁的、用了多久。旧东西修一修，还能接着用。":"assets/english-3a/voice/8e14870af58301a2.mp3","提醒别人用 Please 开头，语气更柔和。":"assets/english-3a/voice/04acbfc368920c00.mp3","数一数身边的东西：楼层、门牌、几个人。数完用 There are … 说出来。":"assets/english-3a/voice/e64780ce9bdd5a0e.mp3","早餐要有一样主食、一样蛋白质、一样水果。说说你今天吃了什么，用 I have …。":"assets/english-3a/voice/fd5fe3c21167ac5d.mp3","见到新同学，先说 Hello，再问名字。听到对方的名字，重复一遍，就不容易忘记。":"assets/english-3a/voice/c9a1fe252fd87a5b.mp3","说第几层，数字要用 ninth 这样的形式。":"assets/english-3a/voice/db740b2e6efb5076.mp3","读 big、six、pin、ink，嘴巴只张开一点点，声音又短又轻。":"assets/english-3a/voice/ce3c67b8e6dd75d8.mp3","读 box、dog、hot、pot，嘴巴张开成圆形，声音短促。":"assets/english-3a/voice/638bd04655e44591.mp3","读 cat、bag、map、hand，嘴巴张开，声音短短的，像小猫一下子跳出来。":"assets/english-3a/voice/82dc806eb6a8604c.mp3","读 cup、bus、sun、duck，嘴巴放松地张开，声音短，像轻轻叹一口气。":"assets/english-3a/voice/87a5d7546a7ffe44.mp3","读 name 和 cake，嘴巴滑一下，像在说字母 A。读 nine 和 kite，像在说字母 I。词尾那个 e 不发音。":"assets/english-3a/voice/af075bb7cf3b0b14.mp3","读 pen、ten、red、desk，嘴巴微微张开，声音短，像轻轻按一下琴键。":"assets/english-3a/voice/5ea848c4db3ab157.mp3"};
const packs=["assets/english-3a/listen-b0617812d317d333.json","assets/english-3a/listen-a5400eadcecda4ca.json","assets/english-3a/listen-80647a67c70f8785.json","assets/english-3a/listen-d3e0972b5704aa85.json","assets/english-3a/listen-28e33487785a434d.json","assets/english-3a/listen-ccd9ed0574d3f8b0.json"];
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
const journeyModes=[flight,memory,pictures,orchard,floaters,post,storm]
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
})({"map":"assets/english-3a/map-c9a6276756a0def6-sunset.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})