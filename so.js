// Optional Web Audio layer. Unity and the surgical controls never wait for a sound.
;(()=>{
 const Context=window.AudioContext||window.webkitAudioContext
 if(!Context)return
 const btn=document.getElementById('so27')
 const buffers=new Map(), playing=new Set()
 let ctx,enabled=true,menu=false,quiz=false,hidden=document.hidden
 try{enabled=localStorage.getItem('pofabo-so')!=='off'}catch{}
 const ready=()=>enabled&&!hidden&&!quiz&&!menu&&ctx?.state==='running'
 function render(){
  btn.setAttribute('aria-pressed',String(enabled))
  btn.setAttribute('aria-label',enabled?'Silencia el so':'Activa el so')
  btn.title=btn.getAttribute('aria-label')
 }
 async function load(name){
  try{
   const r=await fetch(name+'.mp3?v=31')
   if(r.ok)buffers.set(name,await ctx.decodeAudioData(await r.arrayBuffer()))
  }catch{} // A missing sound must not interrupt a case.
 }
 function unlock(){
  if(!enabled||hidden)return
  try{
   if(!ctx){
    ctx=new Context({latencyHint:'interactive'})
    for(const name of ['bisturi','acer','clic','batec','fil','victoria','diploma'])load(name)
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }catch{}
 }
 for(const evt of ['pointerdown','touchend','click','keydown'])window.addEventListener(evt,unlock,{capture:true,passive:true})
 let blade,release
 function silence(){
  clearTimeout(release);blade=null
  for(const node of playing){try{node.stop()}catch{}}
  playing.clear()
 }
 function connect(node,volume){
  const gain=ctx.createGain()
  gain.gain.value=volume
  node.connect(gain);gain.connect(ctx.destination)
  playing.add(node)
  node.onended=()=>{playing.delete(node);node.disconnect();gain.disconnect()}
  return gain.gain
 }
 function play(name,volume,speed=1,loop=false){
  if(!ready()||!buffers.has(name))return
  const node=ctx.createBufferSource()
  node.buffer=buffers.get(name);node.playbackRate.value=speed;node.loop=loop
  const gain=connect(node,volume)
  node.start()
  return {node,gain}
 }
 function cut(progress){
  if(!ready())return
  if(!blade)blade=play('bisturi',.62,1,true)
  if(!blade)return
  clearTimeout(release)
  release=setTimeout(()=>{
   const {node,gain}=blade
   blade=null
   gain.setTargetAtTime(0,ctx.currentTime,.012)
   node.stop(ctx.currentTime+.06)
  },progress>=1?50:98)
 }
 // Short envelopes keep the monitor distinct at low speaker volume.
 function tone(hz,volume,duration,delay=0){
  if(!ready())return
  const t=ctx.currentTime+delay,node=ctx.createOscillator(),gain=connect(node,0)
  node.frequency.value=hz
  gain.setValueAtTime(0,t)
  gain.linearRampToValueAtTime(volume,t+.008)
  gain.exponentialRampToValueAtTime(.0001,t+duration)
  node.start(t);node.stop(t+duration+.01)
 }
 let nextBeep=0
 function monitor(recovered,reset=false){
  if(!ready())return
  const now=ctx.currentTime
  if(!reset&&now<nextBeep)return
  tone(recovered?960:748,.09,.22)
  nextBeep=now+60/(recovered?76:46)
 }
 function alert(){
  tone(595,.085,.29);tone(595,.085,.29,.2)
  nextBeep=0
 }
 const api={
  cut,monitor,alert,
  ratchet:()=>play('clic',.42,.84),
  place:()=>play('acer',.54,.9),
  thread:()=>play('fil',.37,1.22),
  snip:()=>play('acer',.44,1.45),
  pulse:rate=>play('batec',.32,Math.max(.92,Math.min(1.38,rate/74))),
  valve:closed=>play('clic',closed?.62:.48,closed?.92:1.28),
  quiz(){quiz=true;silence()},
  photo(){quiz=false;play('victoria',.72)},
  notice(){tone(840,.07,.37);tone(1120,.065,.51,.13)},
  diploma(){silence();play('diploma',.48)}
 }
 // No audio exception may propagate across the WebGL bridge.
 window.so27=Object.fromEntries(Object.entries(api).map(([name,fn])=>[name,(...args)=>{
  try{fn(...args)}catch{}
 }]))
 const menuUpdate=window.menu27
 window.menu27=on=>{
  menuUpdate?.(on)
  if(on===menu)return
  menu=on;btn.hidden=!on
  if(on){quiz=false;silence()}
 }
 btn.onclick=()=>{
  enabled=!enabled;render()
  try{localStorage.setItem('pofabo-so',enabled?'on':'off')}catch{}
  if(enabled)unlock()
  else silence()
 }
 for(const event of ['pointerdown','pointerup','touchstart','touchend','keydown','keyup'])
  btn.addEventListener(event,e=>e.stopPropagation())
 function visibility(){
  hidden=document.hidden
  if(hidden)silence()
  else if(ctx)unlock()
 }
 document.addEventListener('visibilitychange',visibility)
 window.addEventListener('pagehide',()=>{hidden=true;silence()})
 window.addEventListener('pageshow',visibility)
 render()
})()
