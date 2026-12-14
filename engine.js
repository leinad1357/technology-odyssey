const KEY='technology-odyssey:0.2:chapter1', VERSION=2
const pair=(a,b)=>a.split('|')[0]+' '+b.split('|')[0]+'|'+a.split('|')[1]+b.split('|')[1]
const joinPair=(a,b)=>a.split('|')[0]+' · '+b.split('|')[0]+'|'+a.split('|')[1]+' · '+b.split('|')[1]
const getName=id=>OBJECTS[id].name
const functional=id=>OBJECTS[id].fn
const stageName=id=>ERA[id].name
const why=id=>OBJECTS[id].why
const byNeed=id=>OBJECTS[id].humanNeeds[0]
const full=id=>pair(functional(id),why(id))
const pct=(a,b)=>Math.round(100*a/b)
const progressMax=GAMES.map(g=>g.max).join('-')
const keys=Object.keys
const bookIds=keys(OBJECTS).filter(id=>OBJECTS[id].encyclopediaEnabled)
let temporary=false
function makeSortGame(cfg){
 return {
  ...cfg,
  renderPool(tasks){return tasks.filter(t=>!t.stars).map(t=>t.id)},
  placed(tasks,zone){return tasks.filter(t=>t.stars&&this.match(t.id)===zone).map(t=>t.id)},
  select(run,id){const i=run.tasks.findIndex(t=>t.kind===cfg.kind&&t.id===id&&!t.stars)
   if(i>=0&&run.tasks[run.i].kind===cfg.kind)run.i=i},
  place(id,zone){return this.match(id)===zone}
 }
}
const timelineGame=makeSortGame({kind:'timeline',groups:ids,match:id=>OBJECTS[id].historicalStage})
const purposeGame=makeSortGame({kind:'purpose',groups:keys(PURPOSE),match:id=>PURPOSE_POOL[id]})
const sorts={timeline:timelineGame,purpose:purposeGame}
function build(scene,seed){
 const g=GAMES[scene-1],tasks=[]
 let state=seed
 const mix=arr=>shuffle(arr,()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296))
 const take=(arr,n)=>mix(arr).slice(0,n)
 const opts=(id,arr,n=4)=>mix([id,...take(arr.filter(x=>x!==id),n-1)])
 function task(kind,id,answer,options,extra={}){
   tasks.push({kind,id,answer,options,attempts:0,hint:false,first:null,stars:0,last:null,...extra})
 }
 const pool=take(g.pool,g.count)
 function sort(sorter){pool.forEach(id=>task(sorter.kind,id,sorter.match(id),sorter.groups))}
 function order(kind,sequence,extra={}){
   let choices=mix(sequence)
   if(choices.every((x,i)=>x===sequence[i]))choices.push(choices.shift())
   sequence.forEach((id,j)=>task(kind,id,id,choices,{sequence,j,...extra}))
 }
 function compareTask(id){task('compare',id,CASES[id].type,mix(keys(INNOVATION)))}
 switch(g.mode){
 case 'vault':
  for(const id of pool){
   task('guess',id,id,opts(id,BAG))
   task('function',id,id,opts(id,BAG,3))
  }break
 case 'history':
  order('stages',ids)
  sort(timelineGame)
  take(UNKNOWN,g.unknown).forEach(id=>task('unknown',id,OBJECTS[id].historicalStage,ids))
  take(keys(CHAINS),g.chains).forEach((chain,n)=>{
    order('chain',CHAINS[chain].order,{chain,n})
    task('same',chain,chain,mix(keys(CHAINS)),{chain,n})
  });break
 case 'community':
  sort(purposeGame)
  take(HELP,g.scenarios).forEach(([id])=>task('help',id,id,opts(id,g.pool)));break
 case 'lab':
  for(const id of pool){
    compareTask(id)
    task('reason',id,id,opts(id,INNOVATION_POOL,3))
  }break
 case 'mission':{
  const id=pool[0]
  task('recognise',id,id,opts(id,['robot','watch','wireless','ebike']))
  task('era',id,OBJECTS[id].historicalStage,ids)
  task('function',id,id,opts(id,['robot','watch','wireless','ebike'],3))
  compareTask(id)
 }}
 if(tasks.length!==g.tasks)throw Error('Review pool sizes')
 return {scene,seed,tasks,i:0,draft:''}
}
function cues(t){
 const {kind:k,id,j}=t,o=OBJECTS[id],c=CASES[id],v=ERA[id]
 const common='Look at what the object does, then match it to a problem.|先观察物品的作用，再找出对应的问题。'
 const time='Look for clues about materials, power or information.|留意材料、动力或信息方面的线索。'
 const type='Does the change improve how people do a task, or let them do something they could not do before?|这项变化是逐步改进原有做法，还是让人们能做到以前做不到的事？'
 switch(k){
 case 'guess':return ['Which object fits the clue?|哪件物品符合线索？',byNeed(id),functional(id),joinPair(o.name,o.clue)]
 case 'function':return ['What problem does this technology help humans solve?|这项科技帮助人类解决了什么问题？',byNeed(id),o.clue,full(id)]
 case 'stages':return ['Choose the next stage, from earliest to latest.|从早到晚，选择下一个阶段。','Think about when people began to farm, run factories and use computers.|想想人们何时开始耕种、开办工厂和使用电脑。',v.period,v.description.en+'|'+v.description.zh]
 case 'timeline':return ['Select an object, then tap its stage.|先选物品，再点对应阶段。',o.clue,ERA[t.answer].period,why(id)]
 case 'unknown':case 'era':return ['Which stage best fits this example?|这个例子最适合哪个阶段？',time,ERA[t.answer].period,joinPair(o.context,why(id))]
 case 'chain':return ['Choose the next solution, from earliest to latest.|从早到晚，选择下一项解决方案。','Which could people use with the simplest tools or power source?|哪一个只需要最简单的工具或动力？',o.context,full(id)]
 case 'same':return ['Which human need stayed the same?|哪种人类需求保持不变？','Look for a job all three can do.|想想三者都能做什么。',CHAINS[id].hint,CHAINS[id].why]
 case 'purpose':return ['Select an object, then tap the need it meets here.|先选物品，再点它在这里满足的需求。',common,functional(id),joinPair(byNeed(id),why(id))]
 case 'help':{const a=HELP.find(x=>x[0]===id);return [a[1],a[2],functional(id),full(id)]}
 case 'compare':return ['Which type of innovation fits this change?|按变化程度来看，这属于哪类创新？',type,c.clue,pair(DEFINITIONS[c.type],why(c.after))]
 case 'reason':return ['Why might people develop this solution?|人们为什么要开发这种解决方案？',c.clue,c.change,pair(c.change,why(c.after))]
 case 'recognise':return ['What is this technology?|这是什么科技？',common,byNeed(id),joinPair(o.name,o.clue)]
 }
}
function label(t,id){
 switch(t.kind){
 case 'stages':case 'timeline':case 'era':case 'unknown':return stageName(id)
 case 'function':return functional(id)
 case 'purpose':return PURPOSE[id]
 case 'compare':return INNOVATION[id]
 case 'same':return CHAINS[id].need
 case 'reason':return CASES[id].reason
 default:return getName(id)
 }}
function reward(t){
 if(['stages','same','guess','recognise','era'].includes(t.kind))return []
 if(t.kind==='compare')return [CASES[t.id].after]
 if(t.kind==='reason')return [CASES[t.id].after]
 return [t.id]
}
const fresh=()=>({version:VERSION,config:progressMax,chapter:1,scene:1,scenes:{},runs:{},entries:[],completed:false,reflection:'',finalId:null})
const sum=tasks=>tasks.reduce((n,t)=>n+t.stars,0)
const points=t=>t.hint||t.attempts>2?1:4-t.attempts
const validInt=n=>Number.isSafeInteger(n)&&n>=0
function restore(){
 let raw
 try{raw=localStorage.getItem(KEY)}catch{temporary=true}
 if(!raw)return fresh()
 try{
 const p=JSON.parse(raw)
 if(!p||!p.runs||!p.scenes||p.runs.constructor!==Object||p.scenes.constructor!==Object||p.version!==VERSION||p.config!==progressMax||p.chapter!==1||!GAMES[p.scene-1]||!validInt(p.scene)||!Array.isArray(p.entries)||p.entries.some(id=>!bookIds.includes(id)))return fresh()
 p.entries=[...new Set(p.entries)]
 const open=id=>id===1||!!p.scenes[id-1]
 if(!open(p.scene)||typeof p.reflection!=='string'||p.completed!==!!p.scenes[5]||p.completed&&!QUIZ.includes(p.finalId))return fresh()
 for(const key of [...keys(p.runs),...keys(p.scenes)])if(!/^[1-5]$/.test(key)||!GAMES[+key-1]||!open(+key))return fresh()
 for(const g of GAMES){
  const rec=p.scenes[g.id]
  if(rec!==undefined){
   if(!rec||!validInt(rec.plays)||!rec.plays||rec.recent.score>rec.best.score)return fresh()
   for(const a of [rec.best,rec.recent]){
    if(!validInt(a.score)||a.score<g.tasks||a.score>g.max||!validInt(a.first)||a.first>g.tasks||!Array.isArray(a.log)||a.log.length!==g.tasks||sum(a.log)!==a.score||a.log.filter(t=>t.first).length!==a.first)return fresh()
   }
  }
  const old=p.runs[g.id]
  if(!old){delete p.runs[g.id];continue}
  const run=build(g.id,old.seed)
  if(!validInt(old.seed)||!validInt(old.i)||old.i>=run.tasks.length+(g.id===5?1:0)||typeof old.draft!=='string')return fresh()
  run.i=old.i;run.draft=old.draft.slice(0,350)
  run.tasks.forEach((t,i)=>{
   const a=old.tasks[i]
   // A saved attempt may use the original v0.2 answer IDs. Preserve its score and position.
   if(t.kind==='compare'){
    if(a.last==='improvement')a.last='incremental'
    if(a.last==='brand')a.last='radical'
   }
   if(!validInt(a.attempts)||typeof a.hint!=='boolean'||!validInt(a.stars)||a.stars&&(!a.attempts||a.stars!==points(a))||(a.attempts===0)!==(a.last===null)||a.last!==null&&!t.options.includes(a.last)||!!a.stars!==(a.last===t.answer)||a.first!==(a.attempts?!!a.stars&&a.attempts===1:null))throw Error()
   if(i>run.i&&a.attempts&&(!sorts[t.kind]||run.tasks[run.i]?.kind!==t.kind))throw Error()
   if(i<run.i&&!a.stars&&(!sorts[t.kind]||run.tasks[run.i]?.kind!==t.kind))throw Error()
   Object.assign(t,{attempts:a.attempts,first:a.first,hint:a.hint,last:a.last,stars:a.stars})
  })
  p.runs[g.id]=run
 }
 return p
 }catch{return fresh()}
}
let player=restore()
function save(){try{localStorage.setItem(KEY,JSON.stringify(player));temporary=false}catch{temporary=true}}
function answer(t,value){
 if(!t||t.stars||!t.options.includes(value)||t.sequence?.slice(0,t.j).includes(value)||value===t.last)return
 const ok=sorts[t.kind]?sorts[t.kind].place(t.id,value):value===t.answer
 t.attempts++;t.last=value
 if(t.first===null)t.first=ok
 if(ok){
  t.stars=points(t)
  player.entries=[...new Set([...player.entries,...reward(t).filter(id=>bookIds.includes(id))])]
 }
}
function finish(run){
 if(!run||!run.tasks.every(t=>t.stars)||player.runs[run.scene]!==run)return
 const id=run.scene,old=player.scenes[id]
 const log=run.tasks.map(({kind,id,attempts,hint,first,stars})=>({kind,id,attempts,hint,first,stars}))
 const recent={score:sum(log),first:log.filter(t=>t.first).length,log}
 const best=old&&(old.best.score>recent.score||old.best.score===recent.score&&old.best.first>recent.first)?old.best:recent
 player.scenes[id]={best,recent,plays:(old?.plays||0)+1}
 if(id===5){player.completed=true;player.reflection=run.draft.trim();player.finalId=run.tasks[0].id}
 delete player.runs[id]
}

