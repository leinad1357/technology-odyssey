// Editable classroom content. Each pair uses English|简体中文.
const ids=['early','ancient','industrial','electrical','digital']
const ERA=Object.fromEntries(LESSON.stages.map((s,i)=>[ids[i],{...s,id:ids[i],name:s.name.en+'|'+s.name.zh,period:s.period.en+'|'+s.period.zh,image:'assets/stages/'+ids[i]+'.webp'}]))
const PURPOSE={food:'Food & Drinks|食物与饮水',clothing:'Clothing|衣物',shelter:'Shelter|居住',transport:'Transportation|交通'}
// Shared across chapters. The two labels describe the degree of change in a comparison.
const INNOVATION=Object.freeze({
 incremental:'Incremental Innovation|渐进式创新',
 radical:'Disruptive / Radical Innovation|颠覆式/突破性创新'
})
const DEFINITIONS=Object.freeze({
 incremental:'Small changes help an existing solution do its job better.|通过逐步改进，让已有的解决方案更好地发挥作用。',
 radical:'A major change makes something possible that the earlier solution could not do.|重大突破让人们能做到原来的方法做不到的事。'
})
const OBJECTS={}
const core=LESSON.objects
// id, name (or lesson default), milestone, function, human need, significance, clue, image stem
function add(id,name,era,fn,need,why,clue='',image=id){
 const ref=core.find(x=>x.id===id)
 if(ref){name=name||ref.name.en+'|'+ref.name.zh;era=ids[ref.stageId-1]}
 OBJECTS[id]={id,name,image:'assets/objects/'+image+'.webp',historicalStage:era,context:ERA[era]?.period||era,fn,humanNeeds:[need],why,clue,encyclopediaEnabled:true}
}
add('stone-tools',null,null,'Shape and cut materials by hand.|用手加工和切割材料。','Preparing food|准备食物','People could process food long before farming.|早在农业出现之前，人们就能加工食物。','Look at the chipped surfaces. These needed no metal.|观察敲打的痕迹。制作它们不需要金属。')
add('bone-sewing-needles',null,null,'Carry thread through hides.|把线穿过兽皮。','Warm clothing|保暖衣物','People could make fitted clothing for cold weather.|人们能制作合身的御寒衣物。','Hunters could sew hides before people grew crops.|早在种植作物之前，猎人就能缝制兽皮。')
add('wheel',null,null,'Roll a load along the ground.|让重物在地面上滚动。','Moving goods|运输货物','Carts helped farmers carry harvests to market.|农民可以用车把收成运到集市。','Think of a cart in a farming settlement.|想想农耕村落里的木车。')
add('paper',null,null,'Hold written records on thin sheets.|用薄片记录文字。','Sharing information|传递信息','In ancient China, people could carry long texts on light sheets.|在古代中国，人们可以用轻便的纸张携带长篇文字。','People wrote on these sheets long before factories.|早在工厂出现之前，人们就在这种薄片上写字。')
add('steam-engine',null,null,'Turn steam energy into motion.|把蒸汽能转化为机械运动。','Power for production|为生产提供动力','Steam could drive factory machines away from rivers.|有了蒸汽，远离河流的工厂也能驱动机器。','Think about factories before electric motors.|想想电动机出现之前的工厂。')
add('steam-locomotive',null,null,'Pull railway carriages using steam.|用蒸汽动力牵引车厢。','Long-distance travel|长途出行','Railways moved many passengers and goods together.|铁路可以同时运送许多乘客和货物。','A boiler supplied power before electric railways.|电气化铁路出现前，锅炉提供动力。')
add('television',null,null,'Receive moving images and sound.|接收动态图像和声音。','Sharing news|传播新闻','Families could watch the same broadcasts at home.|许多家庭能在家观看同一场直播。','This early broadcast set worked without the internet.|这种早期电视机无需互联网就能接收节目。')
add('electronic-computer','Early Electronic Computer|早期电子计算机',null,'Perform calculations with electronic circuits.|用电子电路进行计算。','Large calculations|大量计算','Room-sized machines could calculate faster than teams working by hand.|房间大小的机器比多人手算更快。','Look at the room full of circuits. Personal laptops came later.|看看满屋的电路。个人笔记本电脑出现得更晚。')
add('smartphone',null,null,'Send messages and run apps on the move.|在路上收发信息、使用应用程序。','Mobile communication|移动通信','A pocket device can share photos and directions as well as calls.|口袋里的设备既能通话，也能分享照片和路线。','I have a touch screen, a camera and apps for talking to friends.|我有触摸屏、摄像头和与朋友聊天的应用程序。')
add('generative-ai','Generative AI Applications|生成式人工智能应用',null,'Generate text or pictures from prompts.|根据提示生成文字或图片。','Creating drafts|创作初稿','People can try new ideas quickly but must check the results.|人们可以快速尝试新想法，但要核查结果。','These apps learn patterns from large amounts of data.|这类应用从大量数据中学习规律。')
add('campfire','Controlled Use of Fire|火的使用','early','Provide heat and light.|提供热量和光亮。','Warmth and cooking|取暖和做饭','People could cook and stay warm before farming began.|农业出现前，人们就能做熟食、取暖。','People gathered around flames before they lived in farming villages.|人们在定居务农前就会围着火堆取暖。')
add('irrigation','Ancient Irrigation System|古代灌溉系统','ancient','Guide water to crops through channels.|通过水渠把水引到农田。','Growing food|种植粮食','Farmers could grow crops when rainfall was low.|降雨较少时，农民也能种植作物。','Villagers dug channels from a river to their fields.|村民挖水渠把河水引入农田。')
add('power-loom','Early Industrial Textile Machine|早期工业纺织机','industrial','Weave cloth with a powered loom.|用动力织机织布。','Making fabric for clothes|制作衣料','Factories could make more cloth in less time.|工厂能在更短的时间内织出更多布。','A steam engine drove rows of these looms in factories.|工厂里，蒸汽机带动一排排织机。')
add('radio','Broadcast Radio|广播收音机','electrical','Receive speech and music over radio waves.|通过无线电波接收语音和音乐。','Mass communication|大众传播','One station could reach many homes at once.|一个电台能同时向许多家庭传递信息。','Families tuned in for news in the 1930s.|20世纪30年代，家庭用它收听新闻。')
add('scissors','Scissors|剪刀','Before electric motors|电动机出现之前','Cut material accurately along a line.|沿线准确剪开材料。','Shaping materials|加工材料','A simple hand tool solves a problem without electricity.|简单的手工工具不用电也能解决问题。','Two blades cross when you squeeze my handles.|握紧手柄时，我的两片刀刃交叉。')
add('spoon','Spoon|勺子','Before farming|农业出现之前','Lift small amounts of liquid to the mouth.|把少量液体送入口中。','Eating soup|喝汤','A curved bowl holds food that fingers cannot easily pick up.|勺子的凹面能盛住手指不易拿起的食物。','My shallow bowl and handle help you eat soup.|我的浅凹面和手柄帮你喝汤。')
add('compass','Magnetic Compass|指南针','ancient','Find directions using a magnetic needle.|用磁针辨别方向。','Navigation|导航','Travellers could find their way even when clouds hid the stars.|即使云层遮住星星，旅行者也能辨别方向。','My needle points north even without a battery.|即使没有电池，我的磁针也能指向北方。')
add('glasses','Eyeglasses|眼镜','ancient','Bring blurry objects into focus.|让模糊的物体变清晰。','Clear vision|看清物体','Lenses help people read small print or see the board.|镜片帮助人们阅读小字或看清黑板。','Two lenses in a frame rest on your nose.|两片镜片装在架子上，架子搭在鼻梁上。')
add('calculator','Pocket Calculator|袖珍计算器','electrical','Work out number problems quickly.|快速解答计算题。','Accurate arithmetic|准确计算','Electronic circuits let people check sums in seconds.|电子电路让人们几秒钟就能核对算式。','My keys include numbers, plus and minus signs.|我的按键上有数字、加号和减号。')
add('usb','USB Drive|U盘','digital','Carry files between computers.|在电脑之间传送文件。','Storing information|储存信息','A tiny drive holds many books without a network.|无需联网，小小的U盘就能储存许多书。','I plug into a computer and remember your files.|我能插进电脑，保存你的文件。','digital-storage')
add('fridge','Refrigerator|冰箱','Household use in the 20th century|20世纪进入家庭','Keep food cold so it stays fresh longer.|冷藏食物，延长保鲜时间。','Food storage|储存食物','Cooling slows spoilage so families can waste less food.|低温减缓食物变质，减少浪费。','My shelves keep milk cold even on hot days.|即使天气炎热，我的隔层里也能冷藏牛奶。')
add('bike','Bicycle|自行车','industrial','Carry a rider using pedal power.|靠脚踏带动人出行。','Short journeys|短途出行','People can cover short distances without fuel.|人们短途出行时无需燃料。')
add('sewing','Hand-operated Sewing Machine|手摇缝纫机','industrial','Join fabric with rows of stitches.|用一排排针脚缝合布料。','Making clothes|制作衣服','Tailors could sew seams faster than by hand.|裁缝缝合衣服比手缝更快。')
add('insulation','Wall Insulation|墙体隔热材料','Modern buildings|现代建筑','Slow the flow of heat through walls.|减缓热量穿过墙壁的速度。','Comfortable rooms|舒适的房间','Rooms stay warmer in winter with less energy.|冬季房间能用更少的能源保持温暖。')
add('heating','Home Heating System|家用供暖系统','Modern homes|现代住宅','Warm the air inside a home.|加热屋内的空气。','Warm shelter|温暖的住所','Families can live comfortably in cold weather.|天气寒冷时，家人也能舒适地生活。')

// Additional solutions and their particular historical contexts
add('handwritten-letter','Handwritten Letter|手写信件','ancient','Send written news by hand.|手写消息并寄出。','Communication|沟通交流','People could share news across long distances.|人们能向远方传递消息。')
add('telephone','Telephone|电话','industrial','Carry voices along a wire.|通过电线传输声音。','Communication|沟通交流','People could hear a reply immediately.|人们能立即听到回复。')
add('horse-drawn-carriage','Horse-drawn Carriage|马车','Before steam railways|蒸汽铁路出现前','Carry passengers using animal power.|靠畜力载客。','Travel|出行','People could travel together without walking.|人们能结伴乘车出行。')
add('high-speed-train','High-speed Train|高速列车','First high-speed rail services in the 1960s|20世纪60年代开始高速铁路客运','Move many people quickly by rail.|通过铁路快速运送大量乘客。','Travel between cities|城际出行','Journeys between cities can take less time.|城际旅行时间缩短了。')
add('handwritten-book','Handwritten Book|手抄书','ancient','Record ideas by hand.|手写记录想法。','Storing information|储存信息','Readers could pass knowledge to future generations.|读者可以把知识传给后代。')
add('printed-book','Printed Book|印刷书籍','Early woodblock printing|早期雕版印刷','Print copies of the same pages.|印制相同的书页。','Storing information|储存信息','More readers could get the same text.|更多读者能获得相同的文字。')
add('wireless','Wireless Headphones|无线耳机','Modern digital audio|现代数字音频','Play sound without a cable to the player.|无需连接音源线就能播放声音。','Listening while moving|走动时听音乐','Listeners can move without catching a cable.|听者活动时不用担心被线勾住。')
add('ebike','Electric Bicycle|电动自行车','Modern pedal assist|现代电动助力','Help a cyclist pedal with a motor.|用电机辅助骑行。','Travel with less effort|省力出行','Riders can climb hills with less effort.|骑车上坡更省力。')
add('electric-sewing','Electric Sewing Machine|电动缝纫机','Electrification of sewing|缝纫电气化','Drive a sewing needle with a motor.|用电机带动缝纫针。','Making clothes|制作衣物','Both hands can guide the cloth.|双手都可以引导布料。')
add('eco-fridge','Energy-efficient Refrigerator|节能冰箱','Modern cooling systems|现代制冷系统','Chill food with less electricity.|用更少的电冷藏食物。','Food storage|储存食物','Households can spend less on electricity.|家庭可以节省电费。')
add('plane','Early Powered Airplane|早期动力飞机','electrical','Fly under engine power with pilot control.|依靠发动机动力，由飞行员控制飞行。','Air travel|空中出行','Controlled powered flight opened new ways to travel.|可控的动力飞行为出行开辟了新途径。')
add('xray','Early Medical X-ray Imaging|早期医用X光成像','Late 19th century|19世纪末','Make images of bones inside the body.|拍摄体内骨骼的影像。','Examining injuries|检查损伤','Doctors could see a broken bone without an operation.|医生无需手术就能看到骨折。')
add('robot','Robotic Vacuum Cleaner|扫地机器人','digital','Clean floors without someone pushing the machine.|无需人推就能清洁地面。','Keeping a home clean|保持家里清洁','Sensors and a digital map help it plan where to clean.|传感器和数字地图帮助它规划清扫路线。','I roll around furniture and collect dust using a digital map.|我根据数字地图绕开家具，吸走灰尘。')
add('watch','Smartwatch|智能手表','digital','Show messages and record activity on a wrist.|在手腕上显示消息、记录活动。','Checking updates on the move|随时查看动态','A wearable computer can connect to a phone and run apps.|可穿戴电脑可连接手机、运行应用。','I sit on a wrist, run apps and receive messages from a phone.|我戴在手腕上，能运行应用并接收手机消息。')
const BAG=['scissors','spoon','compass','glasses','calculator','usb','fridge','smartphone']
const TIMELINE_POOL=core.map(x=>x.id)
const UNKNOWN=['campfire','irrigation','power-loom','radio']
const CHAINS=[
 {order:['handwritten-letter','telephone','smartphone'],need:'To communicate across distances|远距离交流',hint:'How does a friend far away hear your news?|远方的朋友怎样知道你的消息？',why:'People still share news, even as replies get faster.|回复变快了，人们传递消息的需求没有变。'},
 {order:['horse-drawn-carriage','steam-locomotive','high-speed-train'],need:'To travel from place to place|从一地到另一地',hint:'What are the passengers trying to do?|乘客的目的是什么？',why:'The source of power changes, but people still need to travel.|动力来源改变了，人们仍需要出行。'},
 {order:['handwritten-book','printed-book','usb'],need:'To store information for later|储存信息供以后使用',hint:'What can you save and read again?|什么可以保存起来再读？',why:'The material changes, but people still save ideas for later.|材料改变了，人们仍需要保存想法。'}]
const PURPOSE_POOL={fridge:'food',irrigation:'food','power-loom':'clothing',sewing:'clothing',insulation:'shelter',heating:'shelter',bike:'transport','steam-locomotive':'transport'}
const HELP=[
 ['irrigation','A farmer has little rain but a nearby river. What can bring water to the crops?|雨水少，附近有条河。什么能把水引到农田？','Think about a path for water.|想一想水流的通道。'],
 ['fridge','Which device can keep milk fresh for several days at home?|家里哪种设备能让牛奶保鲜好几天？','Think about temperature and freshness.|想想温度与保鲜的关系。'],
 ['heating','A cold room needs a source of heat. What can warm the air inside?|寒冷的房间需要热源。什么能加热室内空气？','Keeping heat in is different from adding heat.|保温和提供热量是两回事。'],
 ['bike','Which vehicle lets you travel to a nearby park using only your legs?|哪种交通工具能让你只靠双腿的力量去附近公园？','Look for pedals.|找一找脚踏板。']]
// Comparison-specific classifications. Each row stores a baseline and a testable change.
const CASES={}
function compare(id,before,image,after,change,type,reason,clue){
 if(!Object.hasOwn(INNOVATION,type))throw new Error('Unknown degree of change for '+id)
 CASES[id]={id,before,image,after,change,type,reason,clue}
}
compare('sound','Wired headphones|有线耳机','wired','wireless','The music now reaches the headphones without a cable.|音乐现在无需连接线就能传到耳机。','incremental','To move freely while listening|听音乐时能自由活动','Could people already listen privately?|原来就能独自听音乐吗？')
compare('cycling','Standard bicycle|普通自行车','bike','ebike','A motor now helps the rider pedal.|电机现在能辅助踩踏。','incremental','To ride farther with less effort|更省力地骑得更远','Think about riding uphill.|想想骑车上坡。')
compare('stitch','Hand-operated sewing machine|手摇缝纫机','sewing','electric-sewing','A motor turns the wheel instead of a hand crank.|电机代替手摇柄转动轮子。','incremental','To sew faster and guide cloth with both hands|缝得更快，双手可引导布料','What was the hand doing before?|以前手在做什么？')
compare('cooling','Earlier refrigerator|早期冰箱','old-fridge','eco-fridge','The same amount of food stays cold using less power.|冷藏同样多的食物，用电更少。','incremental','To save energy while keeping food fresh|保鲜的同时节约能源','Compare the electricity bills.|比较一下电费。')
compare('flight','Ground travel before powered flight|动力飞行前的陆地出行','horse-drawn-carriage','plane','For the first time a pilot controlled a sustained, engine-powered flight in an airplane.|飞行员首次驾驶动力飞机进行持续、可控的飞行。','radical','To travel through the air under engine power|靠发动机动力在空中出行','Could a ground vehicle do this at all?|地面车辆能做到这一点吗？')
compare('bones','Looking at the hand|观察手部外观','hand','xray','With X-rays, doctors could see the bones inside the hand without surgery.|借助X光，医生无需手术就能看到手部的骨骼。','radical','To see a bone injury without an operation|无需手术就能看到骨伤','What can the X-ray show that you cannot see from the outside?|X光能显示哪些从外表看不到的细节？')
const INNOVATION_POOL=Object.keys(CASES)
compare('robot','Push vacuum cleaner|手推吸尘器','vacuum','robot','Compare floor cleaning. A digital map lets the cleaner move without someone pushing it.|比较地面清洁方式。数字地图让机器无需人推就能移动。','incremental','To clean with less human effort|让清洁更省力','Could the earlier machine already remove dust?|以前的机器已经能吸尘吗？')
compare('watch','Time-only wristwatch|仅能显示时间的手表','analog','watch','Compare receiving live phone messages on your wrist. The old watch could only tell time.|比较在手腕上接收手机即时消息的能力。旧手表只能显示时间。','radical','To see messages without taking out a phone|不用拿出手机就能看消息','Could the earlier watch receive a message at all?|旧手表能接收消息吗？')
const QUIZ=['watch','robot']
const CHAPTERS=[
 {name:'Discover Technology|科技发现',scenes:[1,2,3,4,5]},
 {name:'Evolution of Technology|科技进化'},
 {name:'Technology and Responsibility|科技与责任'},
 {name:'Innovation Challenge|创新挑战',reserved:true}]
// Counts control random sampling without changing the per-decision maximum.
const GAMES=[
 {name:'Mystery Tech Vault|神秘科技仓库',goal:'Match clues to objects and explain their jobs.|根据线索找出物品，说明它们的用途。',dimension:'Technology Recognition & Function|科技识别与功能',image:'bag',mode:'vault',pool:BAG,count:5},
 {name:'Repair the Timeline|修复时间线',goal:'Restore five stages and trace changing solutions.|还原五个阶段，追踪解决方案的变化。',dimension:'Historical Understanding|历史理解',image:'steam-locomotive',mode:'history',pool:TIMELINE_POOL,count:10,unknown:2,chains:2},
 {name:'Technology for Humanity|服务人类的科技',goal:'Sort tools by need and help a community.|按需求分类，帮助社区解决问题。',dimension:'Human Needs & Applications|人类需求与运用',image:'bike',mode:'community',pool:Object.keys(PURPOSE_POOL),count:8,scenarios:3},
 {name:'Innovation Laboratory|创新实验室',goal:'Classify innovations by how much they change a solution.|根据变化程度给创新分类。',dimension:'Innovation Analysis|创新分析',image:'plane',mode:'lab',pool:INNOVATION_POOL,count:6},
 {name:"Explorer’s Final Challenge|探索者终极挑战",goal:'Investigate one unfamiliar device and share an idea.|研究一种新设备，分享你的想法。',dimension:'Integrated Application|综合运用',image:'book',mode:'mission',pool:QUIZ,count:1}
].map((g,i)=>({...g,id:i+1,chapter:1,requires:i,rewards:'completed objects',tasks:[2*g.count,ids.length+g.count+g.unknown+4*g.chains,g.count+g.scenarios,2*g.count,4][i]}))
GAMES.forEach(g=>g.max=g.tasks*3)
const MAX=GAMES.reduce((n,g)=>n+g.max,0)

