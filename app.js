const app=$('app')
const bi=str=>{const [en,zh]=str.split('|');return '<span class="pair">'+en+(zh?'<span class="zh" lang="zh-CN">'+zh+'</span>':'')+'</span>'}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const objectImage=id=>OBJECTS[id]?.image||'assets/objects/'+id+'.webp'
const img=(id,cls='art')=>'<img class="'+cls+'" alt="" src="'+objectImage(id)+'">'
const icon=id=>'<img class="icon" alt="" src="assets/icons/'+id+'.svg">'
const btn=(act,label,cls='',extra='')=>'<button class="btn '+cls+'" data-action="'+act+'" '+extra+'>'+label+'</button>'
const b=(act,label,cls='')=>btn(act,bi(label),cls)
const count=()=>keys(player.scenes).length
const total=()=>Object.values(player.scenes).reduce((n,s)=>n+s.best.score,0)
const best=id=>player.scenes[id]?.best.score||0
const meter=(n,m)=>'<progress value="'+n+'" max="'+m+'"></progress>'
let view='home',entry='',current=player.scene
const scene=()=>GAMES[current-1]
const run=()=>player.runs[current]
const open=id=>id===1||!!player.scenes[id-1]
const resume=()=>player.runs[player.scene]?player.scene:+keys(player.runs)[0]||Math.min(5,count()+1)
function navigation(){
 const nav=(k,l)=>btn(k,icon(k)+bi(l),'navbtn '+(view===k?'active':''))
 return '<header><div class="wrap bar"><button class="brand" data-action="home">'+icon('compass')+bi('G6 UOI · How the World Works|六年级探究单元 · 世界如何运作')+'</button><nav>'+nav('home','Home|首页')+nav('map','Chapter Map|章节地图')+nav('book','Technology Encyclopedia|科技百科')+'</nav></div></header>'
}
function stats(){
 return '<div class="stats">'+[['flag',count()+' / 5','Scenes completed|已完成关卡'],['star',total()+' / '+MAX,'Best stars|最佳星数'],['book',player.entries.length+' / '+bookIds.length,'Entries unlocked|已解锁词条']].map(([ic,n,title])=>'<div>'+icon(ic)+'<strong>'+n+'</strong>'+bi(title)+'</div>').join('')+'</div>'
}
function home(){
 let pending=keys(player.runs).length
 return `<section class="hero"><div><div class="eyebrow">Junior Technology Explorer · 少年科技探索者</div>
 <h1>Technology <em>Odyssey</em></h1><div class="chTitle" lang="zh-CN">科技探索之旅</div>
 <p>${bi('Explore the past. Understand the present. Imagine the future.|探索过去，理解现在，想象未来。')}</p></div>
 <img alt="" src="assets/explorer.webp"></section>
 <section class="chapter"><div class="chInfo"><div class="eyebrow">Chapter 01 · 第一章</div><h2>${bi(CHAPTERS[0].name)}</h2>${meter(count(),5)}</div>
 ${stats()}<div class="cta">${btn('continue',bi(player.completed&&!pending?'Explorer Report|科技探索报告':'Continue Adventure|继续探索')+'<span>→</span>','primary')}
 ${b('map','View chapter map|查看章节地图','plain')}</div></section>
 <div class="future">${CHAPTERS.slice(1).map((c,i)=>`<article><div class="row">${icon('lock')}<b>Chapter 0${i+2} · 第${i+2}章</b></div><h3>${bi(c.name)}</h3><small>${c.reserved?'To be confirmed · 待定':'Coming soon · 敬请期待'}</small></article>`).join('')}</div>
 <section class="unit"><div><h3>Central Idea · 中心思想</h3>${bi('Scientific innovations help humans solve problems and improve quality of life.|科学创新帮助人类解决问题并提高生活质量。')}</div>
 <div><h3>Guiding Question · 引导性问题</h3>${bi('How do advances in technology shape the way we live?|科技进步如何改变我们的生活方式？')}</div></section>
 <details><summary>About This Unit · 关于本单元</summary>
 <h3>Lines of Inquiry · 探究线索</h3>${['Different types of scientific and technological innovations|不同类型的科学与技术创新','Changes in technology|技术的变革与发展','Impacts and responsibilities in using technology|技术使用中的影响与责任'].map(bi).join('')}
 <h3>Specified Concepts · 特定概念</h3>${bi('Function, Change, Causation|功能、变化、因果')}
 <h3>Innovation by degree of change · 按变化程度划分创新</h3>
 ${keys(INNOVATION).map(k=>'<strong>'+bi(INNOVATION[k])+'</strong>'+bi(DEFINITIONS[k])).join('')}
 <h3>Additional Concepts · 附加概念</h3>${bi('Advancement, Replacement, Artificial Intelligence|进步、替代、人工智能')}
 <h3>Learner Profile · 学习者培养目标</h3>${bi('Thinkers, Inquirers, Principled|勤于思考、积极探究、坚持原则')}
 <h3>ATL Skills · 学习方法</h3>${bi('Research, thinking and communication skills|研究、思考和沟通技能')}
 <h3>Week 1 · 第一周</h3>${bi('Mystery Tech Bag, timeline, human needs, innovation comparisons and Friday review.|神秘科技袋、时间线、人类需求、创新比较和周五复习。')}
 <h3>Five-week plan · 五周计划</h3>
 ${['Week 1 · Provocation and Inquiry 1|第一周 · 激发兴趣与探究线索一','Week 2 · Inquiry 2 and introduction to Inquiry 3|第二周 · 探究线索二，初步了解探究线索三','Week 3 · Inquiry 3 and summative task announcement|第三周 · 探究线索三，公布总结性评估任务','Week 4 · Prepare the summative task|第四周 · 准备总结性评估','Week 5 · Prepare and present|第五周 · 准备与展示'].map(bi).join('')}
 </details><details><summary>Device settings · 设备设置</summary>${bi('Progress belongs to this browser on this device. Use one explorer per browser profile.|进度保存在本设备的浏览器中。每个浏览器用户配置限一名探索者。')}${b('reset','Reset progress|清除进度','danger')}</details>`
}
function mapPage(){
 return `<div class="heading"><div class="eyebrow">Chapter 01 · 第一章</div><h2>${bi(CHAPTERS[0].name)}</h2>
 <p>${bi('Technology is everywhere. Some technologies are thousands of years old, while others are changing our lives today.|科技无处不在。有些科技已经存在了数千年，而另一些科技正在改变我们今天的生活。')}</p>
 ${bi('Your mission is to discover what technology is, investigate its history and understand how innovations help humans solve problems.|你的任务是认识科技、探究科技的发展历史，并理解创新如何帮助人类解决问题。')}</div>
 ${player.completed?b('report','Explorer Report|科技探索报告','primary'):''}
 <details class="rules"><summary>How to earn stars · 如何获得星星</summary>${bi('3 stars for a first try, 2 for a second try, 1 with a hint or more tries. Correct every task to unlock the next scene. A replay keeps your best score.|首次答对得3星，第二次答对得2星，使用提示或尝试更多次后答对得1星。完成并订正每一题即可解锁下一关。重玩保留最佳成绩。')}</details><div class="route">${GAMES.map(g=>{
 let done=player.scenes[g.id],active=player.runs[g.id],locked=!open(g.id)
 return btn('start:'+g.id,`<span class="num">${g.id}</span>${img(g.image)}<span><strong>${bi(g.name)}</strong>${bi(g.goal)}</span><span>${bi(done?'✓ Completed|已完成':locked?'Locked|未解锁':active?'In progress|进行中':'Available|可挑战')}<b>★ ${best(g.id)} / ${g.max}</b></span><span>${locked?icon('lock'):bi(active?'Resume →|继续':done?'Replay ↻|重玩':'Start →|开始')}</span>`,'stop',locked?'disabled':'')
 }).join('')}</div>`
}
const stageImg=id=>'<img class="stageArt" src="'+ERA[id].image+'" alt="">'
function bookPage(){
 if(entry&&player.entries.includes(entry)){
  const o=OBJECTS[entry],era=ERA[o.historicalStage]
  return `<article class="panel entry">${b('book','← Encyclopedia|返回科技百科','plain')}<div class="spread">${img(entry)}<div><h2>${bi(o.name)}</h2>
  ${era?bi(era.name):''}${bi(o.context)}
  ${[['Function · 功能',o.fn],['Human need · 人类需求',o.humanNeeds[0]],['Why it matters · 意义',o.why]].map(([h,t])=>'<h3>'+h+'</h3>'+bi(t)).join('')}</div></div></article>`
 }
 return `<div class="heading"><h2>${bi('Technology Encyclopedia|科技百科')}</h2><p>${player.entries.length} / ${bookIds.length} · Unlocked 已解锁</p>${bi('Complete tasks to collect entries. Tap a collected object to read its story.|完成任务收集词条。点选已收集的物品，阅读它的故事。')}</div>
 <div class="collection">${[...player.entries,...bookIds.filter(id=>!player.entries.includes(id))].map((id,i)=>player.entries.includes(id)?btn('read:'+id,img(id)+bi(getName(id)),'option'):'<div class="locked">'+icon('lock')+bi('Locked|未解锁')+'</div>').join('')}</div>`
}
const rounds={guess:'Identify the object|识别物品',function:'Find its function|找出功能',stages:'1 · Restore the stages|恢复历史阶段',timeline:'2 · Place the inventions|科技归位',unknown:'3 · Unknown technology|未知科技挑战',chain:'4 · Development chains|科技发展链',same:'4 · What stayed the same?|什么保持不变？',purpose:'1 · Sort by human needs|根据人类需求分类',help:'2 · Help the community|帮助社区',compare:'Degree of change|变化程度',reason:'Why did it change?|为什么会发生变化？',recognise:'Recognise the device|识别设备',era:'Find its historical stage|找出历史阶段'}
function comparison(id){
 let c=CASES[id]
 return `<div class="compare"><div>${img(c.image)}${bi(c.before)}</div><b>→</b><div>${img(c.after)}${bi(getName(c.after))}</div><p>${bi(c.change)}</p></div>`
}
function promptArt(t){
 let {id,kind:k}=t,o=OBJECTS[id]
 if(k==='compare'||k==='reason')return comparison(id)
 if(k==='same')return '<div class="strip">'+CHAINS[id].order.map(x=>'<div>'+img(x)+bi(getName(x))+'</div>').join('<b>→</b>')+'</div>'
 if(!['guess','function','unknown','era','recognise'].includes(k))return ''
 return '<div class="focus">'+img(k==='guess'?'bag':id)+bi(k==='guess'||k==='recognise'?o.clue:k==='function'?o.name:joinPair(o.name,o.clue))+'</div>'
}
function options(t){
 const k=t.kind,sort=sorts[k],tasks=run().tasks.filter(a=>a.kind===k)
 let pool='',trail=''
 if(sort)pool='<div class="pool">'+sort.renderPool(tasks).map(id=>btn('pick:'+id,img(id)+bi(getName(id)),'obj-card '+(id===t.id?'selected':''),'aria-pressed="'+(id===t.id)+'" '+(t.stars?'disabled':''))).join('')+'</div><div class="chosen">'+bi('Selected · '+getName(t.id).replace('|','|已选 · '))+'</div>'
 if(t.sequence){
 const step=t.j+(t.stars?1:0)
 trail='<div class="trail">'+t.sequence.map((id,i)=>'<div '+(i<step&&k==='stages'?'style="border-top:6px solid '+ERA[id].color+'"':'')+'><b>'+(i+1)+'</b> '+(i<step?bi(label(t,id))+(k==='stages'?bi(ERA[id].period):''):i===step?'↓':'…')+'</div>').join('')+'</div>'
 }
 let shown=t.options.filter(x=>!t.sequence||!t.sequence.slice(0,t.j+(t.stars?1:0)).includes(x))
 const content=shown.map(x=>{
 const used=t.last===x,correct=t.stars&&used
 let top=['guess','chain','help'].includes(k)?img(x):k==='stages'?stageImg(x):''
 let placed=sort?sort.placed(tasks,x):[]
 return btn('answer:'+x,top+bi(label(t,x))+(placed.length?'<span class="placed">'+placed.map(y=>img(y)).join('')+'</span>':'')+(used?'<b class="mark">'+(correct?'✓':'×')+'</b>':''),'option '+(used?correct?'good':'bad':''),(used||t.stars?'disabled ':'')+(sort===timelineGame||k==='unknown'||k==='era'?'style="border-top:5px solid '+ERA[x].color+'"':''))
 }).join('')
 return pool+trail+'<div class="options '+(k==='compare'?'degree':k)+'" style="--n:'+Math.min(shown.length,5)+'">'+content+'</div>'
}
function feedback(t){
 const [,hint,more,whyText]=cues(t)
 const done=!!t.stars
 if(!done&&!t.hint&&!t.attempts)return b('hint','Use a hint · 1 star max|使用提示 · 本题最多1星','plain')
 let tip=done?whyText:t.attempts>=3?pair('Choose this option.|请选择这一项。',label(t,t.answer)):t.attempts>=2||t.hint&&t.attempts?more:hint
 let status=done?'✓ Correct · '+t.stars+' / 3 ★|答对了':t.attempts?'× Try again|再试一次':'Hint · 1 star max|提示 · 最多1星'
 return `<div class="feedback ${done?'good':t.attempts?'bad':''}" role="status" tabindex="-1"><b>${bi(status)}</b><div>${done?'<strong>'+bi(label(t,t.answer))+'</strong>':''}${bi(tip)}</div>${done?b('next','Continue →|继续','primary'):!t.hint&&t.attempts===1?b('hint','More help · 1 star max|更多提示 · 最多1星'):''}</div>`
}
function game(){
 const r=run(),g=scene(),t=r.tasks[r.i],n=r.tasks.filter(a=>a.stars).length
 const head=`<div class="gamebar"><div><strong>${current} · ${bi(g.name)}</strong></div><div>${n} / ${g.tasks} ${meter(n,g.tasks)}</div><b>★ ${sum(r.tasks)} / ${g.max}</b>${b('restart','Restart ↻|重新开始','plain')}</div>`
 if(!t)return head+`<section class="panel reflect"><h2>${bi('Final reflection|最后的思考')}</h2>${img(r.tasks[0].id)}
 <label for="thought">${bi('How could this technology be improved in the future?|这项科技未来还可以如何改进？')}</label>
 <p>${bi('Write an idea or discuss it with a partner. This part earns no stars.|写下想法或与同伴讨论。这部分不计分。')}</p>
 <textarea maxlength="350" id="thought" rows="4">${esc(r.draft)}</textarea>
 <div class="actions">${btn('submit',bi('Save my idea|保存想法'),'primary',r.draft.trim()?'':'disabled')}${b('discuss','I shared my idea aloud|我已口头分享')}</div></section>`
 let round=rounds[t.kind]
 return head+`<section class="panel play"><div class="round">${bi(round)}</div>
 <h2 tabindex="-1">${bi(cues(t)[0])}</h2>${promptArt(t)}${options(t)}${feedback(t)}
 ${t.kind==='stages'&&t.j===4&&t.stars?bi('Technologies from different historical periods often overlap and continue to develop.|不同时期的科技往往相互重叠，并持续发展。'):''}</section>`
}
function result(){
 const g=scene(),a=player.scenes[current]
 return `<article class="panel result">${img(g.image)}<div class="eyebrow">✓ Scene ${current} complete · 第${current}关已完成</div><h2>${bi(g.name)}</h2>
 <strong class="score">★ ${a.recent.score} / ${g.max}</strong>
 <p>${bi('Best '+a.best.score+' ★ · First try '+pct(a.recent.first,g.tasks)+'% · Runs '+a.plays+'|最佳 '+a.best.score+' 星 · 首次答对率 '+pct(a.recent.first,g.tasks)+'% · 完成 '+a.plays+' 次')}</p>
 <p>${bi(['Simple tools count as technology too. They solve human problems.|简单工具也是科技，它们能解决人类的问题。','Human needs may remain similar, but technological solutions continue to develop. These chains compare solutions to the same need.|人类的需求可能保持相似，但解决问题的科技方式却在不断发展。每条链都在比较满足同一需求的方案。','The same technology can meet different needs. Look at how people use it.|同一项科技能满足不同的需求，要看人们怎样使用它。','Compare what people could do before and after the change. Even a useful innovation can bring new challenges.|比较变化前后人们能做的事。即使是有用的创新，也可能带来新的挑战。'][current-1])}</p>
 <div class="actions">${b('start:'+(current+1),'Continue to Next Scene →|继续下一关','primary')}${b('start:'+current,'Replay|重玩')}${b('map','Chapter Map|章节地图')}</div></article>`
}
function report(){
 const score=total(),ratio=score/MAX
 const badge=ratio>=.9?'Independent Explorer|独立探索者':ratio>=.7?'Confident Explorer|自信探索者':ratio>=.5?'Developing Explorer|成长中的探索者':'Keep Exploring|继续探索'
 const ranked=GAMES.slice().sort((a,b)=>best(b.id)/b.max-best(a.id)/a.max)
 const top=ranked[0],practice=ranked[4],id=player.finalId,o=OBJECTS[id],c=CASES[id]
 return `<article class="panel report"><div class="row between"><h2>${bi('Technology Explorer Report|科技探索报告')}</h2>${b('print','Print|打印')}</div>
 <div class="summary"><strong>★ ${score} / ${MAX} · ${pct(score,MAX)}%</strong>${bi(badge)}</div>
 <small>${bi('Best completed runs. First-try accuracy comes from the same runs. This is game feedback, not an IB grade.|采用各关最佳成绩，首次答对率来自同一次挑战。游戏反馈不代表IB评分。')}</small>
 <table><thead><tr>${['Dimension|学习维度','Best ★|最佳星数','Mastery|掌握率','First try|首次答对率','Status|状态'].map(x=>'<th>'+bi(x)+'</th>').join('')}</tr></thead>
 <tbody>${GAMES.map(g=>'<tr><td>'+bi(g.dimension)+'</td><td>'+best(g.id)+' / '+g.max+'</td><td>'+pct(best(g.id),g.max)+'%</td><td>'+pct(player.scenes[g.id].best.first,g.tasks)+'%</td><td>'+bi('✓ Done|已完成')+'</td></tr>').join('')}</tbody></table>
 <div class="highlights"><div><b>Strongest · 最强项</b>${bi(top.dimension)}</div><div><b>Practise next · 建议练习</b>${bi(practice.dimension)}</div>${b('start:'+practice.id,pair('Revisit|再挑战',practice.name),'primary')}</div>
 <section class="analysis"><h3>Technology Analysis Card · 科技分析卡</h3><div class="spread"><div>${img(id)}<b>${bi(o.name)}</b></div><div>${bi(ERA[o.historicalStage].name)}${bi(joinPair(byNeed(id),functional(id)))}<b>Degree of change · 变化程度</b>${bi(INNOVATION[c.type])}${bi(joinPair('Compared with|比较对象',c.before))}${bi(c.change)}
 <b>My idea · 我的想法</b><p>${player.reflection?esc(player.reflection):bi('Shared in discussion|已在讨论中分享')}</p></div></div></section>
 <div class="actions">${b('map','Chapter Map|章节地图')}${b('book','Technology Encyclopedia|科技百科')}</div></article>`
}
const media=new Map()
function paint(focus='top'){
 app.innerHTML=(navigation()+'<main class="wrap" tabindex="-1">'+(temporary?bi('Storage unavailable. Progress lasts only while this tab stays open.|无法保存进度，关闭或刷新页面后将丢失。'):'')+({home,map:mapPage,book:bookPage,game,result,report}[view])()+'</main>').replace(/src="(assets\/[^"]+)"/g,(tag,url)=>media.has(url)?'src="'+media.get(url)+'"':tag)
 if(focus==='top'){document.querySelector('main').focus({preventScroll:true});window.scrollTo(0,0)}
 else{
 const el=document.querySelector(focus)
 if(el){if(focus==='.options')el.setAttribute('tabindex','-1');el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}
 }
}
function start(id,reset=false){
 if(!open(id)||!GAMES[id-1])return
 current=player.scene=id
 if(!run()||reset)player.runs[id]=build(id,Math.floor(Math.random()*4294967296))
 view='game'
}
function advance(){
 let r=run(),t=r.tasks[r.i]
 if(!t?.stars)return
 let n=r.tasks.findIndex(a=>!a.stars)
 if(n<0&&current!==5){finish(r);view='result'}else r.i=n<0?r.tasks.length:n
}
app.addEventListener('input',e=>{
 if(e.target.id==='thought'){
  run().draft=e.target.value
  app.querySelector('[data-action="submit"]').disabled=!run().draft.trim()
  save()
 }
})
app.addEventListener('click',e=>{
 const el=e.target.closest('button[data-action]')
 if(!el||el.disabled||!app.contains(el))return
 let [cmd,arg]=el.dataset.action.split(':'),r=run(),t=r?.tasks[r.i],focus='top'
 switch(cmd){
 case 'home':case 'book':case 'map':view=cmd;entry='';break
 case 'continue':if(player.completed&&!keys(player.runs).length)view='report';else if(!count()&&!keys(player.runs).length)view='map';else start(resume());break
 case 'report':if(player.completed)view='report';break
 case 'read':entry=arg;view='book';break
 case 'start':start(+arg);break
 case 'restart':if(!confirm('Restart this attempt? Completed results stay saved.\n重新开始本次挑战？已完成的成绩会保留。'))return;start(current,true);break
 case 'reset':if(!confirm('Clear all stars, entries and progress on this device?\n确定清除此设备的全部星星、词条和进度吗？'))return;player=fresh();current=1;view='home';break
 case 'pick':if(t&&!t.stars){sorts[t.kind].select(r,arg);focus='.options'}break
 case 'answer':answer(t,arg);focus='.feedback';break
 case 'hint':if(!t.stars)t.hint=true;focus='.feedback';break
 case 'next':advance();break
 case 'discuss':case 'submit':
  if(current!==5||t||cmd==='submit'&&!r.draft.trim())return
  if(cmd==='discuss')r.draft=''
  finish(r);view='report';break
 case 'print':window.print();return
 }
 save();paint(focus)
})
if(run())view='game'
paint()

// Keep the small image set in memory for a class with intermittent connectivity.
const localArt=[...Object.values(OBJECTS).map(o=>o.image),...Object.values(ERA).map(o=>o.image),
 ...Object.values(CASES).map(c=>objectImage(c.image)),
 'assets/explorer.webp','assets/objects/bag.webp','assets/objects/book.webp',
 ...['compass','book','flag','home','map','star','lock'].map(x=>'assets/icons/'+x+'.svg')]
const artCache=[...new Set(localArt)].map(async src=>{
 let address=src
 if(/^https?:$/.test(location.protocol)){
   try{
    const response=await fetch(src)
    if(response.ok){
      address=URL.createObjectURL(await response.blob())
      media.set(src,address)
      if(src==='assets/icons/compass.svg')document.querySelector('link[rel=icon]').href=address
    }
   }catch{/* A regular relative path is still usable if preloading is blocked. */}
 }
 const pic=new Image();pic.src=address;await pic.decode();return pic
})
const mediaReady=Promise.allSettled(artCache)

