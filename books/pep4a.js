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
