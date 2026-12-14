'use strict';
invite12=(()=>{
 const prefix='bitume-v12-guest:',mem=new Map()
 let durable=true
 try{sessionStorage.setItem(prefix+'test','1');sessionStorage.removeItem(prefix+'test')}catch{durable=false}
 const set=(k,v)=>{mem.set(k,v);if(durable)try{sessionStorage.setItem(prefix+k,JSON.stringify(v))}catch{durable=false}}
 const get=(k,d)=>{
  if(mem.has(k))return mem.get(k)
  if(durable)try{const raw=sessionStorage.getItem(prefix+k);if(raw!==null)return JSON.parse(raw)}catch{}
  return d
 }
 const l=new URLSearchParams(location.search).get('lang')
 if(l==='en'||l==='fr')set('cdb-lang',l)
 function paint(){
  const en=document.documentElement.lang==='en'
  const a=document.querySelector('#guest12')
  a.href='../index.html?lang='+(en?'en':'fr')
  a.textContent=en?'← Guest · Temporary game':'← Invité · Partie temporaire'
  a.title=en?'Return to welcome screen':'Retour à l’accueil'
 }
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 paint()
 return {get,set}
})()
