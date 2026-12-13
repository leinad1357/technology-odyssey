const $ = id => document.getElementById(id);
// Original Fisher-Yates shuffle with an optional seeded generator for exact resume.
function shuffle(arr,random=Math.random){
 const a=arr.slice()
 for(let i=a.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
