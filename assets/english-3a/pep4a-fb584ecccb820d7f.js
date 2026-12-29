// 人教版 PEP（三年级起点，2024 新版）四年级上册 · 英语晨光小镇
// 单元名依据新版目录：Helping at home / My friends / Places we live in /
// Helping in the community / The weather and us / Changing for the seasons
// 讲解、对话、练习全部原创，不抄课本原文。
const units=[
 ['小鸭之家','Helping at home','在家里帮忙',
 'help帮助 home家 chore家务 clean打扫 tidy整理 wash洗 sweep扫 cook做饭 water浇水 feed喂 dish盘子 floor地面 bed床 room房间 window窗户 duck鸭子 together一起 every_day每天',
 'i:dish盘子 i:milk牛奶 i:tidy整理 i:white白色的','读 dish 和 milk，嘴巴只开一条缝，声音又短又轻。读 tidy 和 white，声音要滑一下，像在说字母 I。',
 '回家挑一件家务做：喂鸭子、擦窗户都行。做完用 I can … every day. 说给家人听。',
 ['Can you help me at home?','你能在家帮我忙吗？','Yes. I can sweep the floor.','能，我会扫地。','问能力用 Can you …? 回答用 I can 加动作原形。'],
 ['Wash the dishes now, please.','请现在洗碗。','All right. I wash them every day.','好的，我每天都洗。','以动词原形开头的句子是祈使句，用来请别人做事。'],
 ['Who feeds the ducks?','谁喂鸭子？','My sister feeds them.','我姐姐喂。','主语是一个人时，动词要加 s：feeds。'],
 ['Is your room tidy?','你的房间整齐吗？','Yes. I tidy it after school.','整齐，我放学后收拾。','问状态用 Is …? 回答时补一句时间，信息更全。'],
 'The baby is in the house.'],

 ['气球乐园','My friends','说说我的朋友',
 'friend朋友 best最好的 kind友善的 funny有趣的 clever聪明的 shy害羞的 tall高的 short矮的 strong强壮的 quiet安静的 hair头发 glasses眼镜 bear熊 fox狐狸 balloon气球 basket篮子 share分享 together一起',
 'e:pen钢笔 e:best最好的 e:we我们 e:he他','读 pen 和 best，声音短，像轻轻敲一下桌子。读 we 和 he，声音拉长，像在说字母 E。',
 '想一个朋友，用三句话介绍他：He is …. He has …. He can ….',
 ['Who is your best friend?','谁是你最好的朋友？','Lily is. She is very kind.','是莉莉，她很友善。','介绍朋友先说名字，再用 She is 加一个形容词。'],
 ['What does he look like?','他长什么样？','He is tall and he has short hair.','他很高，留着短发。','说长相用 be 加形容词，说有什么用 has。'],
 ['Can your friend draw?','你朋友会画画吗？','Yes, she can. She is clever.','会的，她很聪明。','用 Can 提问，就用 can 回答。'],
 ['Is Tom quiet?','汤姆安静吗？','No, he is funny.','不，他很有趣。','否定回答后面再补一句，对话更自然。'],
 'We feed the ducks together.'],

 ['双兔树洞','Places we live in','我们住的地方',
 'live住 place地方 house房子 flat公寓 village村庄 town小镇 city城市 door门 garden花园 tree树 river河 bridge桥 shop商店 road马路 near靠近 behind在后面 next_to在旁边 flower花',
 'o:shop商店 o:box盒子 o:home家 o:nose鼻子','读 shop 和 box，嘴巴张圆，声音很短。读 home 和 nose，声音要滑出去，像在说字母 O。',
 '画一张你家周围的小地图，用 There is 和 There are 说出三样东西。',
 ['Where do you live?','你住在哪里？','I live in a small village.','我住在一个小村子里。','问住处用 Where do you live? 回答用 live in 加地方。'],
 ['Is there a river near your home?','你家附近有条河吗？','Yes, there is. A bridge is over it.','有的，上面还有座桥。','There is 表示“有一个”，回答用 Yes, there is.'],
 ['What is behind the door?','门后面是什么？','There are two rabbits.','有两只兔子。','There are 后面接名词的复数形式。'],
 ['Do you like your town?','你喜欢你的小镇吗？','Yes. There are many flowers here.','喜欢，这里有很多花。','many 后面接可数名词的复数。'],
 'My best friend is funny.'],

 ['彩虹邮局','Helping in the community','在社区里帮忙',
 'community社区 neighbour邻居 help帮助 post寄 letter信 postcard明信片 postbox邮筒 stamp邮票 street街道 litter垃圾 bin垃圾桶 lamp灯 carry搬 cross穿过 old年老的 kind友善的 thank_you谢谢 Sunday星期天',
 'p:post寄 p:park公园 b:bin垃圾桶 b:bag书包','读 post 和 park，嘴唇先合上再爆开，喉咙不振动。读 bin 和 bag，嘴型一样，但喉咙会抖。',
 '在小区里做一件小事：帮邻居按电梯、把垃圾丢进垃圾桶。做完用 I help … 说一句。',
 ['Can I help you with the box?','我能帮您拿这个箱子吗？','Thank you. You are so kind.','谢谢你，你真好。','主动帮忙用 Can I help you with …?'],
 ['Where can I post this letter?','我在哪里寄这封信？','Put it in the red postbox.','放进那个红色邮筒里。','祈使句 Put it in … 告诉别人怎么做。'],
 ['What do you do on Sunday?','你星期天做什么？','I clean the street with my mum.','我和妈妈一起打扫街道。','with 后面接一起做事的人。'],
 ['Do not drop litter here.','不要在这里乱扔垃圾。','Sorry. I will use the bin.','对不起，我会用垃圾桶。','Do not 开头的祈使句表示“不要做某事”。'],
 'My neighbour lives in a flat.'],

 ['亲亲树屋','The weather and us','天气和我们',
 'weather天气 sunny晴朗的 rainy下雨的 cloudy多云的 windy有风的 snowy下雪的 hot热的 cold冷的 warm温暖的 cool凉爽的 wet湿的 dry干的 rain雨 wind风 cloud云 umbrella雨伞 mushroom蘑菇 ladder梯子',
 'a:rain雨 a:day天 a:hat帽子 a:map地图','读 rain 和 day，声音滑一下，像在说字母 A。读 hat 和 map，嘴巴张开就停住，声音很短。',
 '每天记一笔天气，用 It is … today. 一周以后看看哪种天气最多。',
 ['What is the weather like today?','今天天气怎么样？','It is wet and cool.','又湿又凉。','问天气用 What is the weather like? 回答用 It is 加形容词。'],
 ['Is it rainy outside?','外面在下雨吗？','Yes. Take your umbrella.','是的，带上你的伞。','祈使句 Take … 提醒别人带东西。'],
 ['Why do mushrooms grow here?','蘑菇为什么长在这里？','Because the ground is wet.','因为地面是湿的。','Why 问原因，回答用 Because 开头。'],
 ['Can we climb the ladder now?','我们现在能爬梯子吗？','No. It is too windy.','不行，风太大了。','too 加形容词表示“太……了”。'],
 'I post a letter today.'],

 ['晨光学校','Changing for the seasons','跟着季节变化',
 'season季节 spring春天 summer夏天 autumn秋天 winter冬天 change变化 leaf叶子 nut坚果 squirrel松鼠 bell铃铛 coat外套 sweater毛衣 picnic野餐 ice冰 grow生长 fall落下 wear穿着 best最',
 'u:nut坚果 u:sun太阳 u:June六月 u:use使用','读 nut 和 sun，嘴巴放松，声音又短又闷。读 June 和 use，声音拉长，像在喊“优”。',
 '选一个季节，画三样这个季节才有的东西，用 In autumn, we … 说出来。',
 ['Which season do you like best?','你最喜欢哪个季节？','I like autumn best.','我最喜欢秋天。','Which 问“哪一个”，回答用 like … best。'],
 ['What does the squirrel do in autumn?','松鼠在秋天做什么？','It keeps nuts in the tree.','它把坚果藏在树里。','问第三个人做什么用 does，回答时动词加 s。'],
 ['Is it cold in winter here?','这里冬天冷吗？','Yes. We wear thick coats.','冷，我们穿厚外套。','wear 是穿着，后面接衣服。'],
 ['The bell rings at eight.','铃声八点响。','Then our class begins.','我们的课就开始了。','at 后面接具体的钟点。'],
 'Take your umbrella with you.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['在家帮把手','请人做事用祈使句：Wash the dishes. 前面加 Please 更客气。','说会做什么用 can：I can sweep the floor.','列一张家务表，每天做一件，用英文写下来。'],
 ['介绍我的朋友','说长相用 be 加形容词：He is tall. 说有什么用 has：She has long hair.','问能力用 Can …? 回答 Yes, she can. 或 No, she cannot.','给三位同学各写一句介绍，念给他们听。'],
 ['我住的地方','说住处用 live in 加地方名：I live in a town.','说“有”用 There is 接单数，There are 接复数。','画出你家到学校的路，标上三样建筑的英文。'],
 ['社区小帮手','主动帮忙说 Can I help you with …?','提醒别人不要做某事，用 Do not 开头的祈使句。','在家附近做一件小事，用一句英文记下来。'],
 ['天气观察员','问天气用 What is the weather like? 回答 It is sunny.','说原因用 because，说“太……了”用 too 加形容词。','连续五天记录天气，画成一张小表。'],
 ['季节的变化','问“哪一个”用 Which，回答 I like … best.','说第三个人做的事，动词要加 s：The squirrel keeps nuts.','给四个季节各画一幅画，每幅写上一句英文。']
]

;[
 [
 ['听线索选家务','The floor is dirty and I have a broom.',['扫地','洗碗','喂鸭子'],'有扫帚又说地脏，要做的就是扫地。'],
 ['说自己会做的事','I ___ sweep the floor.','can','am','do','说会做某事用 can 加动词原形。'],
 ['请别人洗碗','___ the dishes now, please.','Wash','Washes','Washing','祈使句用动词原形开头。'],
 ['姐姐喂鸭子','My sister ___ the ducks.','feeds','feed','feeding','主语是一个人，动词要加 s。'],
 ['找出 i 读短音的词','嘴巴只开一条缝','dish','tidy','white','dish 里的 i 读短音。']
 ],[
 ['听线索猜朋友','She is tall and she wears glasses.',['戴眼镜的高个子','留短发的矮个子','安静的小男孩'],'tall 是高，glasses 是眼镜。'],
 ['描述朋友的样子','She ___ very kind.','is','are','be','主语是 She，用 is。'],
 ['说他有短发','He ___ short hair.','has','have','having','主语是 He，have 要变成 has。'],
 ['回答会不会画画','Can she draw? Yes, she ___.','can','is','does','用 can 提问就用 can 回答。'],
 ['找出 e 读字母名的词','声音拉得长','he','pen','best','he 里的 e 读字母 E 的音。']
 ],[
 ['听线索猜地方','Many people live here and the shops are tall.',['city','village','garden'],'人多、商店高，是城市。'],
 ['说自己住在哪里','I live ___ a small village.','in','on','at','住在村子或城市用 in。'],
 ['说有一座桥','There ___ a bridge over the river.','is','are','be','后面是单数，用 is。'],
 ['说有很多花','There are ___ flowers here.','many','much','a','flowers 是复数，用 many。'],
 ['找出 o 读短音的词','嘴巴张圆，声音短','shop','home','nose','shop 里的 o 读短音。']
 ],[
 ['听线索选做法','There is an empty bottle on the street.',['放进垃圾桶','留在原地','踢到路边'],'垃圾要丢进 bin 里。'],
 ['主动提出帮忙','___ I help you with the box?','Can','Do','Am','请求帮忙用 Can I …?'],
 ['把信放进邮筒','Put the letter ___ the postbox.','in','of','to','放进某样东西里用 in。'],
 ['说和妈妈一起','I clean the street ___ my mum.','with','and so','by','和某人一起做事用 with。'],
 ['找出喉咙会振动的词','摸着喉咙读一读','bin','post','park','bin 开头的 b 喉咙会振动。']
 ],[
 ['听线索猜天气','I open my umbrella and my shoes are wet.',['rainy','sunny','snowy'],'要打伞、鞋子湿了，是下雨天。'],
 ['询问今天的天气','What is the weather ___ today?','like','likes','as','问天气用 What is the weather like?'],
 ['说明原因','Mushrooms grow here ___ the ground is wet.','because','so that','why','说原因用 because。'],
 ['风太大了','It is ___ windy to climb.','too','very much','so much','“太……了”用 too 加形容词。'],
 ['找出 a 读字母名的词','声音要滑一下','rain','hat','map','rain 里的 a 读字母 A 的音。']
 ],[
 ['听线索猜季节','The leaves fall and the squirrel keeps nuts.',['autumn','spring','summer'],'落叶、藏坚果都是秋天的事。'],
 ['说最喜欢的季节','I like autumn ___.','best','good','more best','“最喜欢”用 like … best。'],
 ['问松鼠做什么','What ___ the squirrel do in autumn?','does','do','is','主语是第三人称单数，用 does。'],
 ['冬天穿什么','We ___ thick coats in winter.','wear','put','dress','穿着衣服用 wear。'],
 ['找出 u 读长音的词','声音拉得长','June','nut','sun','June 里的 u 读长音。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={
 tint:'dawn',
 title:'英语晨光小镇', grade:'四年级上册', icon:'🏡', key:'english-pep4a-1',
 blurb:'在家搭把手、认识新朋友、说说住的地方和天气。六站小镇，把日常说清楚。',
 edition:'人教 PEP', anchor:'english-pep',
 map:'map-e47b586914399b6d.webp',
 titles:['家务飞行队','朋友翻翻乐','家园看图猜','社区小邮差','天气热气球','四季小果园'],
 rooms:[0,2,1,3,0,3,1],
 modes:['flight','memory','pictures','post','floaters','orchard','storm']
}
// 用乡村小镇那张图的六格，热点都是画面里真实画着的东西。
const landmarks=[
[0,455,[176,684,'duck','鸭子','I feed the ducks every day.','我每天喂鸭子。'],[302,700,'baby','宝宝','The baby sleeps in the room.','宝宝在房间里睡觉。'],[239,544,'house','房子','We clean the house together.','我们一起打扫房子。'],[80,577,'window','窗户','Please wash the window.','请擦一擦窗户。']],
[1216,57,[1448,100,'balloon','气球','My friend gives me a balloon.','我的朋友送我一个气球。'],[1388,233,'fox','狐狸','The fox is clever and funny.','狐狸又聪明又有趣。'],[1498,237,'bear','熊','The bear is big and strong.','熊又大又壮。'],[1440,316,'basket','篮子','We share the food in the basket.','我们分享篮子里的食物。']],
[828,90,[936,273,'rabbit','兔子','Two rabbits live in this tree.','两只兔子住在这棵树里。'],[1048,285,'door','门','There is a small door here.','这里有一扇小门。'],[1153,130,'flower','花','Many flowers grow near the house.','房子旁边长着很多花。'],[1204,263,'butterfly','蝴蝶','A butterfly flies over the garden.','一只蝴蝶飞过花园。']],
[414,96,[616,154,'postcard','明信片','I send a postcard to my neighbour.','我给邻居寄一张明信片。'],[748,301,'postbox','邮筒','Put the letter in the postbox.','把信放进邮筒里。'],[624,310,'penguin','企鹅','The penguin helps us carry the bags.','企鹅帮我们拎袋子。'],[490,226,'lamp','灯','The street lamp is bright at night.','夜里街灯很亮。']],
[405,420,[646,460,'apple','苹果','The apples are dry and sweet today.','今天的苹果又干爽又甜。'],[655,642,'ladder','梯子','Do not climb the ladder on a windy day.','刮大风的日子不要爬梯子。'],[486,657,'mushroom','蘑菇','Mushrooms grow after the rain.','雨后蘑菇就长出来了。'],[760,668,'hedgehog','刺猬','The hedgehog hides when it is cold.','天冷的时候刺猬就躲起来。']],
[0,97,[230,148,'bell','铃铛','The bell rings in every season.','每个季节铃声都会响。'],[104,307,'dog','狗','The dog runs on the autumn leaves.','小狗在秋天的落叶上跑。'],[198,327,'cat','猫','The cat sleeps in the warm sun.','猫在暖暖的太阳下睡觉。'],[346,313,'squirrel','松鼠','The squirrel keeps nuts for winter.','松鼠存坚果过冬。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[16,50,84][i%3],i<3?38:80]
})
;
const voices={"@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","@Sunday":"assets/english-3a/voice/5169c952286e9a18.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","@autumn":"assets/english-3a/voice/ef250eef021638be.mp3","@balloon":"assets/english-3a/voice/432a4b8c3d101aef.mp3","@basket":"assets/english-3a/voice/87c3580b9d672745.mp3","@bear":"assets/english-3a/voice/88c4858590a47647.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","@behind":"assets/english-3a/voice/9e23bb172f6d9c33.mp3","@bell":"assets/english-3a/voice/670f57f213d2e8e9.mp3","@best":"assets/english-3a/voice/993697299a6793e4.mp3","@bin":"assets/english-3a/voice/2417e4de69c3f980.mp3","@bridge":"assets/english-3a/voice/aa05c193ab0ee103.mp3","@carry":"assets/english-3a/voice/489f65a77d71e5d3.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@change":"assets/english-3a/voice/23410db47a3f01e1.mp3","@chore":"assets/english-3a/voice/5a61e03eda4b9ecc.mp3","@city":"assets/english-3a/voice/d2471702f2c38185.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","@clever":"assets/english-3a/voice/1920c3e59a08758b.mp3","@cloud":"assets/english-3a/voice/364d129504fde2e2.mp3","@cloudy":"assets/english-3a/voice/d360ef4b203df6fe.mp3","@coat":"assets/english-3a/voice/ee8db37394542e28.mp3","@cold":"assets/english-3a/voice/0f2637704ba2e58a.mp3","@community":"assets/english-3a/voice/1097365ecab80f4d.mp3","@cook":"assets/english-3a/voice/7e211ec60c7957ee.mp3","@cool":"assets/english-3a/voice/d995759937ae4642.mp3","@cross":"assets/english-3a/voice/b1c6c36099be4e49.mp3","@dish":"assets/english-3a/voice/0cea3ca63d34ac2b.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@door":"assets/english-3a/voice/5f73c2f6547b2fd3.mp3","@dry":"assets/english-3a/voice/fa310f8929565fd5.mp3","@duck":"assets/english-3a/voice/93dbcefec956c58c.mp3","@every day":"assets/english-3a/voice/fc3b448f4b7ca8c1.mp3","@fall":"assets/english-3a/voice/9ec4c977466348f2.mp3","@feed":"assets/english-3a/voice/5d2021a4d24a043a.mp3","@flat":"assets/english-3a/voice/c131b0c842d17798.mp3","@floor":"assets/english-3a/voice/6ef10bed58ada859.mp3","@flower":"assets/english-3a/voice/044757d9fa30e8f4.mp3","@fox":"assets/english-3a/voice/9881257c4c9f7958.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","@funny":"assets/english-3a/voice/d1326602366c3752.mp3","@garden":"assets/english-3a/voice/8cb139f7d9f3ada7.mp3","@glasses":"assets/english-3a/voice/91d4865ab99ad74f.mp3","@grow":"assets/english-3a/voice/56c760f93b223ebf.mp3","@hair":"assets/english-3a/voice/3cdf13cae5587f76.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","@home":"assets/english-3a/voice/fe3f02f8b052cb9a.mp3","@hot":"assets/english-3a/voice/df4f79d440ca6f97.mp3","@house":"assets/english-3a/voice/f23d93b95d989bfe.mp3","@ice":"assets/english-3a/voice/4d43d975e5e07f7e.mp3","@kind":"assets/english-3a/voice/3baa884eeb4e0992.mp3","@ladder":"assets/english-3a/voice/c10d6414ceced2fa.mp3","@lamp":"assets/english-3a/voice/4e67a786c06cbe2f.mp3","@leaf":"assets/english-3a/voice/033986b213d7f0e9.mp3","@letter":"assets/english-3a/voice/6dc2a785c7102f4f.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@litter":"assets/english-3a/voice/26f6ee76d48e343b.mp3","@live":"assets/english-3a/voice/1f13686fa1b7fa70.mp3","@mushroom":"assets/english-3a/voice/6409a5debc1ebbeb.mp3","@near":"assets/english-3a/voice/c4f6efe5f437bd2e.mp3","@neighbour":"assets/english-3a/voice/0c96de261332225f.mp3","@next to":"assets/english-3a/voice/59869e3b70a346db.mp3","@nut":"assets/english-3a/voice/2fc97d85267ab9ee.mp3","@old":"assets/english-3a/voice/f4866b8f350869fe.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@picnic":"assets/english-3a/voice/2b25c5449dc1a86a.mp3","@place":"assets/english-3a/voice/3a691e23655750a8.mp3","@post":"assets/english-3a/voice/0a49c86ab0c088f6.mp3","@postbox":"assets/english-3a/voice/b13dc234c78ebdc7.mp3","@postcard":"assets/english-3a/voice/e2a5b49ee8dd140d.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@rain":"assets/english-3a/voice/27d5d6fd64fc3cf3.mp3","@rainy":"assets/english-3a/voice/d1b7d59160ad4a30.mp3","@river":"assets/english-3a/voice/e71f97194334bdb7.mp3","@road":"assets/english-3a/voice/1aff6b773e6d8b05.mp3","@room":"assets/english-3a/voice/6bd11c0d1b2c2809.mp3","@season":"assets/english-3a/voice/e567bd07cb3a1654.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","@shop":"assets/english-3a/voice/e81ad3db150a034d.mp3","@short":"assets/english-3a/voice/f8f65cbc3c4db73d.mp3","@shy":"assets/english-3a/voice/2ca982748556cdc7.mp3","@snowy":"assets/english-3a/voice/684f306911f05cfa.mp3","@spring":"assets/english-3a/voice/f37db3e903dbe7df.mp3","@squirrel":"assets/english-3a/voice/89d5d087f7127517.mp3","@stamp":"assets/english-3a/voice/9eea8a4012b102b8.mp3","@street":"assets/english-3a/voice/a9f201291b3bc588.mp3","@strong":"assets/english-3a/voice/afe4b2e4169269f7.mp3","@summer":"assets/english-3a/voice/02b6cea21bd6c372.mp3","@sunny":"assets/english-3a/voice/dcab222c4600cb0f.mp3","@sweater":"assets/english-3a/voice/c2385c863485d45e.mp3","@sweep":"assets/english-3a/voice/c85fc87bb143e1d1.mp3","@tall":"assets/english-3a/voice/f66423764d59d486.mp3","@thank you":"assets/english-3a/voice/5ac11426796732b0.mp3","@tidy":"assets/english-3a/voice/dd2ffb135e8fb1f0.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","@town":"assets/english-3a/voice/0e1e6fbaf8ae5f50.mp3","@tree":"assets/english-3a/voice/a677105e0a519fce.mp3","@umbrella":"assets/english-3a/voice/71c15a1463578ea9.mp3","@village":"assets/english-3a/voice/d2c389a819151c4a.mp3","@warm":"assets/english-3a/voice/66a6e33e551242b7.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@wear":"assets/english-3a/voice/8b862b0c8f9a1884.mp3","@weather":"assets/english-3a/voice/eb29987355e53390.mp3","@wet":"assets/english-3a/voice/893b75b80d1d793e.mp3","@wind":"assets/english-3a/voice/dbafb37f8af34ca1.mp3","@window":"assets/english-3a/voice/0b18ee52c3b15b89.mp3","@windy":"assets/english-3a/voice/7036884d7ee68448.mp3","@winter":"assets/english-3a/voice/b146f4eeb5edf794.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","A butterfly flies over the garden.":"assets/english-3a/voice/b87979ac5b49ad36.mp3","All right. I wash them every day.":"assets/english-3a/voice/c824908da05325ae.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","Because the ground is wet.":"assets/english-3a/voice/e153d1ca64991cd3.mp3","Can I help you with the box?":"assets/english-3a/voice/a992ed95398584bf.mp3","Can we climb the ladder now?":"assets/english-3a/voice/c768ce7eafb45f4b.mp3","Can you help me at home?":"assets/english-3a/voice/3bf5c6e017b4f148.mp3","Can your friend draw?":"assets/english-3a/voice/883d7009e7d1876c.mp3","Changing for the seasons":"assets/english-3a/voice/4f3b0d575ec3d9b3.mp3","Do not climb the ladder on a windy day.":"assets/english-3a/voice/df6db84f2a434204.mp3","Do not drop litter here.":"assets/english-3a/voice/cee220c91c96c253.mp3","Do not 开头的祈使句表示“不要做某事”。":"assets/english-3a/voice/57f12cb7371ebdac.mp3","Do you like your town?":"assets/english-3a/voice/45d13d63731f26d2.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","He is tall and he has short hair.":"assets/english-3a/voice/6750d965e3a9ee80.mp3","Helping at home":"assets/english-3a/voice/c167cda89e00192f.mp3","Helping in the community":"assets/english-3a/voice/a4de50f6e5a95469.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I clean the street with my mum.":"assets/english-3a/voice/c9010ff062fe0ddb.mp3","I feed the ducks every day.":"assets/english-3a/voice/a252343493b0e49f.mp3","I like autumn best.":"assets/english-3a/voice/bfc696482a4d10f7.mp3","I live in a small village.":"assets/english-3a/voice/d6ef3edcb70bab88.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","I post a letter today.":"assets/english-3a/voice/16bbd5f1e2074d40.mp3","I send a postcard to my neighbour.":"assets/english-3a/voice/ba10d440be6cecff.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","Is Tom quiet?":"assets/english-3a/voice/ae750b9d0c54ab69.mp3","Is it cold in winter here?":"assets/english-3a/voice/c977a7562a8ddfbe.mp3","Is it rainy outside?":"assets/english-3a/voice/b87470658d0db113.mp3","Is there a river near your home?":"assets/english-3a/voice/29a52ae13923a927.mp3","Is your room tidy?":"assets/english-3a/voice/ce09ee2c5502a161.mp3","It is wet and cool.":"assets/english-3a/voice/8144f2abae77ceea.mp3","It keeps nuts in the tree.":"assets/english-3a/voice/4231b84f95a84510.mp3","June":"assets/english-3a/voice/ff3e632015ba5510.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","Lily is. She is very kind.":"assets/english-3a/voice/243556e17f845084.mp3","Many flowers grow near the house.":"assets/english-3a/voice/8ecc95d0a8ccc422.mp3","Mushrooms grow after the rain.":"assets/english-3a/voice/cce9b71ae6a3785e.mp3","My best friend is funny.":"assets/english-3a/voice/abed049ab9c68f0b.mp3","My friend gives me a balloon.":"assets/english-3a/voice/d78490d8766f043e.mp3","My friends":"assets/english-3a/voice/8062d247004b677e.mp3","My neighbour lives in a flat.":"assets/english-3a/voice/ffdb6d60c341c1d5.mp3","My sister feeds them.":"assets/english-3a/voice/665c2f189b980226.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3","No, he is funny.":"assets/english-3a/voice/ac4620b981aa1426.mp3","No. It is too windy.":"assets/english-3a/voice/964090393c9b49b6.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","Places we live in":"assets/english-3a/voice/2c70d64325eaf5dc.mp3","Please wash the window.":"assets/english-3a/voice/52ee9e4278d90190.mp3","Put it in the red postbox.":"assets/english-3a/voice/d032df197b4fd30e.mp3","Put the letter in the postbox.":"assets/english-3a/voice/3f22756759ccf5d4.mp3","Sorry. I will use the bin.":"assets/english-3a/voice/07880bf4675dd6b6.mp3","Sunday":"assets/english-3a/voice/46adda83c840af65.mp3","Take your umbrella with you.":"assets/english-3a/voice/70b54f7b1422b718.mp3","Thank you. You are so kind.":"assets/english-3a/voice/8e8e713630cc87f3.mp3","The apples are dry and sweet today.":"assets/english-3a/voice/84124b834f082248.mp3","The baby is in the house.":"assets/english-3a/voice/361b5f574cebaa6b.mp3","The baby sleeps in the room.":"assets/english-3a/voice/1a120bd8ea2f04f1.mp3","The bear is big and strong.":"assets/english-3a/voice/03ef3a645fa4a35c.mp3","The bell rings at eight.":"assets/english-3a/voice/97ee0afa4be67515.mp3","The bell rings in every season.":"assets/english-3a/voice/7d7f56037e64d867.mp3","The cat sleeps in the warm sun.":"assets/english-3a/voice/7e5c9b69db64db95.mp3","The dog runs on the autumn leaves.":"assets/english-3a/voice/44879def64e4fdc5.mp3","The fox is clever and funny.":"assets/english-3a/voice/3abdc5ca5989f12b.mp3","The hedgehog hides when it is cold.":"assets/english-3a/voice/c4501ac2c4d57f92.mp3","The penguin helps us carry the bags.":"assets/english-3a/voice/8c7c5b4fe3792906.mp3","The squirrel keeps nuts for winter.":"assets/english-3a/voice/ecb7e84705f333e4.mp3","The street lamp is bright at night.":"assets/english-3a/voice/b642f02c0b26dec6.mp3","The weather and us":"assets/english-3a/voice/4075351444606a56.mp3","Then our class begins.":"assets/english-3a/voice/8faef894ac28f003.mp3","There are two rabbits.":"assets/english-3a/voice/42fbc67ba6a2bedd.mp3","There are 后面接名词的复数形式。":"assets/english-3a/voice/76f73cb2a32fdb46.mp3","There is a small door here.":"assets/english-3a/voice/f6c849ce2336a31d.mp3","There is 表示“有一个”，回答用 Yes, there is.":"assets/english-3a/voice/0880caebc0591859.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Two rabbits live in this tree.":"assets/english-3a/voice/c3db8a4860a45c32.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","Wash the dishes now, please.":"assets/english-3a/voice/69b796d5eeb506d7.mp3","We clean the house together.":"assets/english-3a/voice/54d197a2fdbaf25c.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","We feed the ducks together.":"assets/english-3a/voice/45be0427c54bef51.mp3","We share the food in the basket.":"assets/english-3a/voice/75727f028a45f515.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","What do you do on Sunday?":"assets/english-3a/voice/d86a2a4b67d55a1f.mp3","What does he look like?":"assets/english-3a/voice/f54a5286bd489df6.mp3","What does the squirrel do in autumn?":"assets/english-3a/voice/9b11bb36563b2c18.mp3","What is behind the door?":"assets/english-3a/voice/e1464a0d38c1247f.mp3","What is the weather like today?":"assets/english-3a/voice/c18b1d458b5a2320.mp3","Where can I post this letter?":"assets/english-3a/voice/6eceb1180a528ff2.mp3","Where do you live?":"assets/english-3a/voice/a527a67f8d0f3882.mp3","Which season do you like best?":"assets/english-3a/voice/1177092de658073a.mp3","Which 问“哪一个”，回答用 like … best。":"assets/english-3a/voice/7d1e6d34d3224b55.mp3","Who feeds the ducks?":"assets/english-3a/voice/0c922387e1b356b6.mp3","Who is your best friend?":"assets/english-3a/voice/3bf6e9d951823b95.mp3","Why do mushrooms grow here?":"assets/english-3a/voice/6da15132ea9d60bf.mp3","Why 问原因，回答用 Because 开头。":"assets/english-3a/voice/0ffd161b281f8d31.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Yes, she can. She is clever.":"assets/english-3a/voice/26d634c690e4e4b0.mp3","Yes, there is. A bridge is over it.":"assets/english-3a/voice/065065215e1d7067.mp3","Yes. I can sweep the floor.":"assets/english-3a/voice/dbb65ee3dd9a713e.mp3","Yes. I tidy it after school.":"assets/english-3a/voice/7381e42d66e86c09.mp3","Yes. Take your umbrella.":"assets/english-3a/voice/5813c0d7d95667dc.mp3","Yes. There are many flowers here.":"assets/english-3a/voice/6f34188693b24ff1.mp3","Yes. We wear thick coats.":"assets/english-3a/voice/bc9eea4efdcb0274.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","at 后面接具体的钟点。":"assets/english-3a/voice/d8a5224a8ebda789.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","baby":"assets/english-3a/voice/3a35dff63cbe8228.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","basket":"assets/english-3a/voice/51877b141e5e4ba1.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","behind":"assets/english-3a/voice/48998857594a7841.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","best":"assets/english-3a/voice/0bca0d6566cad38b.mp3","bin":"assets/english-3a/voice/fc1296a1cca05420.mp3","box":"assets/english-3a/voice/9de5d80d5f9f4786.mp3","bridge":"assets/english-3a/voice/7c3c562c54ef0f9c.mp3","butterfly":"assets/english-3a/voice/84d2a55776c63138.mp3","carry":"assets/english-3a/voice/f4ebec37d0056eae.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","change":"assets/english-3a/voice/c37d4bf4c985fc1e.mp3","chore":"assets/english-3a/voice/4954dbd95bb49f57.mp3","city":"assets/english-3a/voice/9b07d96550485e1c.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","clever":"assets/english-3a/voice/3b343c0055d6c700.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","cloudy":"assets/english-3a/voice/966b57e89e96d8e8.mp3","coat":"assets/english-3a/voice/79146712d8b2ee9a.mp3","cold":"assets/english-3a/voice/7ba6df3d636bf709.mp3","community":"assets/english-3a/voice/41d6743756813274.mp3","cook":"assets/english-3a/voice/770baf3988e79824.mp3","cool":"assets/english-3a/voice/97967275181cdd6e.mp3","cross":"assets/english-3a/voice/2332cba6556fb203.mp3","day":"assets/english-3a/voice/44ba48a2d868bdfb.mp3","dish":"assets/english-3a/voice/a9c7f28e8a8e5bae.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","dry":"assets/english-3a/voice/f4f0b2c4a86c2ad8.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","every day":"assets/english-3a/voice/52affb4e64048d56.mp3","fall":"assets/english-3a/voice/9618b13260dd57be.mp3","feed":"assets/english-3a/voice/ab5348703dc4a9a0.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","flat":"assets/english-3a/voice/1a991b9326681ce7.mp3","floor":"assets/english-3a/voice/fa1f183d3ee7bca1.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","funny":"assets/english-3a/voice/c675943518532df6.mp3","garden":"assets/english-3a/voice/9ba293ef613d1a78.mp3","glasses":"assets/english-3a/voice/02a6dbe2866a34e8.mp3","grow":"assets/english-3a/voice/369757475e29e32e.mp3","hair":"assets/english-3a/voice/9be27955c72e0615.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","he":"assets/english-3a/voice/5e477bc718a32439.mp3","hedgehog":"assets/english-3a/voice/a41ae10756a465ed.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","home":"assets/english-3a/voice/72ac74c45824e55d.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","house":"assets/english-3a/voice/b5ce913a08495d2b.mp3","ice":"assets/english-3a/voice/6c22d77344426369.mp3","kind":"assets/english-3a/voice/c00d35d088a1ca9c.mp3","ladder":"assets/english-3a/voice/9218a66290929481.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","leaf":"assets/english-3a/voice/74aae224e9f77377.mp3","letter":"assets/english-3a/voice/2d8eef393cb01e44.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","litter":"assets/english-3a/voice/169c4f7ef8acb17a.mp3","live":"assets/english-3a/voice/44ec2a9d031eb0d4.mp3","many 后面接可数名词的复数。":"assets/english-3a/voice/bb4b3591fdedc8e3.mp3","map":"assets/english-3a/voice/272e3378aa7277ce.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","near":"assets/english-3a/voice/561004de7eaeccad.mp3","neighbour":"assets/english-3a/voice/0c05a7689ff438d4.mp3","next to":"assets/english-3a/voice/5a1985982fa16791.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","nut":"assets/english-3a/voice/d6e1c4bb5784c316.mp3","old":"assets/english-3a/voice/f852bab81e35aba4.mp3","park":"assets/english-3a/voice/bedce5e338a76a3b.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","penguin":"assets/english-3a/voice/9a4d4d3450087acb.mp3","picnic":"assets/english-3a/voice/5d7b4b99e4b907de.mp3","place":"assets/english-3a/voice/18866f70970cd06c.mp3","post":"assets/english-3a/voice/9065101a92288b20.mp3","postbox":"assets/english-3a/voice/6c9daac66e74f499.mp3","postcard":"assets/english-3a/voice/21904b7c002bfa39.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rain":"assets/english-3a/voice/e3f9d674612e5017.mp3","rainy":"assets/english-3a/voice/dcf52dd304996dce.mp3","river":"assets/english-3a/voice/9c144067a1b6f996.mp3","road":"assets/english-3a/voice/7904cf733ec17e00.mp3","room":"assets/english-3a/voice/49b265fd6b2daede.mp3","season":"assets/english-3a/voice/899c6b9ee70c6fbc.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","shop":"assets/english-3a/voice/d5dcfec26c530b89.mp3","short":"assets/english-3a/voice/aa53dc8bcf6255dc.mp3","shy":"assets/english-3a/voice/55b52505e87145de.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","snowy":"assets/english-3a/voice/2dde92a070fd4d9f.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","squirrel":"assets/english-3a/voice/6329a2351eab0e2c.mp3","stamp":"assets/english-3a/voice/4dd2efecda1c8868.mp3","street":"assets/english-3a/voice/38c5f26ca6a1e6ea.mp3","strong":"assets/english-3a/voice/51a8f82ee77e707d.mp3","summer":"assets/english-3a/voice/79c67b8d5bd70769.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","sunny":"assets/english-3a/voice/4923429438c62698.mp3","sweater":"assets/english-3a/voice/2784398ba2296c25.mp3","sweep":"assets/english-3a/voice/ef8a18edd1ae9b14.mp3","tall":"assets/english-3a/voice/5a405de03bc16533.mp3","thank you":"assets/english-3a/voice/9e866c2788bb6ce7.mp3","tidy":"assets/english-3a/voice/1f2cf55b6402e79a.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","too 加形容词表示“太……了”。":"assets/english-3a/voice/862b6dada6151e11.mp3","town":"assets/english-3a/voice/5dcb26c66833d305.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","use":"assets/english-3a/voice/84d7e703d01da664.mp3","village":"assets/english-3a/voice/9702e658c9741754.mp3","warm":"assets/english-3a/voice/45da9702e9bf4766.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","we":"assets/english-3a/voice/27175ecb6d6d3f01.mp3","wear":"assets/english-3a/voice/aba86daf74beb171.mp3","wear 是穿着，后面接衣服。":"assets/english-3a/voice/9eb048f184b2991e.mp3","weather":"assets/english-3a/voice/c966dd759c408ee1.mp3","wet":"assets/english-3a/voice/3d95d2c5bb6f2bf8.mp3","white":"assets/english-3a/voice/cdb869e9c7b318d6.mp3","wind":"assets/english-3a/voice/f2bafa2970285e11.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","windy":"assets/english-3a/voice/9e60cb1df650ee94.mp3","winter":"assets/english-3a/voice/3664ec42a616b147.mp3","with 后面接一起做事的人。":"assets/english-3a/voice/06be543548ab8ab4.mp3","主动帮忙用 Can I help you with …?":"assets/english-3a/voice/c2973a5ba54e8265.mp3","主语是一个人时，动词要加 s：feeds。":"assets/english-3a/voice/c62a27daad3e9ca4.mp3","介绍朋友先说名字，再用 She is 加一个形容词。":"assets/english-3a/voice/465ac194d4900494.mp3","以动词原形开头的句子是祈使句，用来请别人做事。":"assets/english-3a/voice/681a5e018fcf3be8.mp3","否定回答后面再补一句，对话更自然。":"assets/english-3a/voice/6b176159db7133cd.mp3","回家挑一件家务做：喂鸭子、擦窗户都行。做完用 I can … every day. 说给家人听。":"assets/english-3a/voice/a4e7a006e32e5d45.mp3","在小区里做一件小事：帮邻居按电梯、把垃圾丢进垃圾桶。做完用 I help … 说一句。":"assets/english-3a/voice/0daf64b6df7d3130.mp3","想一个朋友，用三句话介绍他：He is …. He has …. He can ….":"assets/english-3a/voice/485b5051f82f1118.mp3","每天记一笔天气，用 It is … today. 一周以后看看哪种天气最多。":"assets/english-3a/voice/e87d3685071f631d.mp3","用 Can 提问，就用 can 回答。":"assets/english-3a/voice/086047570288bbb1.mp3","画一张你家周围的小地图，用 There is 和 There are 说出三样东西。":"assets/english-3a/voice/b1898f57fe002617.mp3","祈使句 Put it in … 告诉别人怎么做。":"assets/english-3a/voice/eabbf40c1f1c4004.mp3","祈使句 Take … 提醒别人带东西。":"assets/english-3a/voice/61d80b93ef08c269.mp3","说长相用 be 加形容词，说有什么用 has。":"assets/english-3a/voice/969545aee7761bfc.mp3","读 dish 和 milk，嘴巴只开一条缝，声音又短又轻。读 tidy 和 white，声音要滑一下，像在说字母 I。":"assets/english-3a/voice/0b046ad978d91814.mp3","读 nut 和 sun，嘴巴放松，声音又短又闷。读 June 和 use，声音拉长，像在喊“优”。":"assets/english-3a/voice/828e4dcd5412e74e.mp3","读 pen 和 best，声音短，像轻轻敲一下桌子。读 we 和 he，声音拉长，像在说字母 E。":"assets/english-3a/voice/3d4f4a40f53c962d.mp3","读 post 和 park，嘴唇先合上再爆开，喉咙不振动。读 bin 和 bag，嘴型一样，但喉咙会抖。":"assets/english-3a/voice/6e9c43d8fc993010.mp3","读 rain 和 day，声音滑一下，像在说字母 A。读 hat 和 map，嘴巴张开就停住，声音很短。":"assets/english-3a/voice/db3dad569c6127f7.mp3","读 shop 和 box，嘴巴张圆，声音很短。读 home 和 nose，声音要滑出去，像在说字母 O。":"assets/english-3a/voice/7801ad291002fc45.mp3","选一个季节，画三样这个季节才有的东西，用 In autumn, we … 说出来。":"assets/english-3a/voice/5fc87a7c41784121.mp3","问住处用 Where do you live? 回答用 live in 加地方。":"assets/english-3a/voice/3ef7bf81ff7669c3.mp3","问天气用 What is the weather like? 回答用 It is 加形容词。":"assets/english-3a/voice/0e701417d7461aee.mp3","问状态用 Is …? 回答时补一句时间，信息更全。":"assets/english-3a/voice/27c06bc97983aa59.mp3","问第三个人做什么用 does，回答时动词加 s。":"assets/english-3a/voice/847978065c9039ea.mp3","问能力用 Can you …? 回答用 I can 加动作原形。":"assets/english-3a/voice/5ccaf15229742090.mp3"};
const packs=["assets/english-3a/listen-118af28a298c718e.json","assets/english-3a/listen-3ccca57d6fad210b.json","assets/english-3a/listen-afe6d6f422f809df.json","assets/english-3a/listen-8c5591317ae9f90a.json","assets/english-3a/listen-5b0a3eff854a23dc.json","assets/english-3a/listen-16be2ef5f668ade2.json"];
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
const journeyModes=[flight,memory,pictures,post,floaters,orchard,storm]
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
})({"map":"assets/english-3a/map-e47b586914399b6d-dawn.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})