(()=>{
 let ctx,bus,track,finale,state=-1,phase=-1,step=-1,enabled=true,next=0,lastAlarm=-10
 const Context=window.AudioContext||window.webkitAudioContext
 if(!Context)return
 function unlock(){
  if(!ctx){
   ctx=new Context()
   bus=ctx.createGain();bus.connect(ctx.destination)
   bus.gain.value=enabled?1:0
   const silent=ctx.createBufferSource()
   silent.buffer=ctx.createBuffer(1,1,ctx.sampleRate)
   silent.connect(bus);silent.start()
   fetch('final21.mp3').then(r=>r.arrayBuffer()).then(a=>ctx.decodeAudioData(a)).then(b=>{
    track=b
    if(state===6)win()
   }).catch(()=>console.warn('No s’ha pogut carregar la música final.'))
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
 }
 for(const evt of ['pointerdown','touchend','click','keydown'])window.addEventListener(evt,unlock,true)
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend().catch(()=>{})
  else unlock()
 })
 function tone(f,d,g,delay=0,end=f){
  const t=ctx.currentTime+delay,src=ctx.createOscillator(),amp=ctx.createGain()
  src.frequency.setValueAtTime(f,t)
  src.frequency.exponentialRampToValueAtTime(end,t+d)
  amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(g,t+.006)
  amp.gain.exponentialRampToValueAtTime(.0001,t+d)
  src.connect(amp);amp.connect(bus);src.start(t);src.stop(t+d+.01)
 }
 function win(){
  if(!track||finale)return
  finale=ctx.createBufferSource();finale.buffer=track
  const volume=ctx.createGain();volume.gain.value=.64
  finale.connect(volume);volume.connect(bus);finale.start()
 }
 function cue(type){
  if(!ctx||!enabled||document.hidden)return
  if(type==='correct'){tone(730,.19,.15);tone(1095,.38,.16,.115)}
  if(type==='wrong'){tone(395,.26,.13,0,254);tone(276,.25,.09,.13,205)}
  if(type==='metal'){tone(1853,.17,.086);tone(2974,.11,.041);tone(1338,.19,.06,.053)}
  if(type==='click'){tone(1450,.046,.054,0,475);tone(2320,.03,.021,.013)}
  if(type==='alarm' && ctx.currentTime-lastAlarm>.85){
   lastAlarm=ctx.currentTime
   tone(566,.20,.14);tone(566,.20,.14,.21)
  }
 }
 window.cue27=cue
 window.scene27=(s,p,n,bpm,on)=>{
  window.menu27?.(s===0||s===5)
  if(enabled!==!!on){
   enabled=!!on
   if(bus)bus.gain.setTargetAtTime(enabled?1:0,ctx.currentTime,.009)
   if(enabled)cue('correct')
  }
  if(s!==state){
   if(s===6)win()
   else if(finale){finale.stop();finale=null}
   if(s===4)cue('alarm')
   if(state===8&&s!==5)cue('metal')
   if(state===4&&s===3)cue('correct')
   next=0
  }
  if(s===3&&p===phase&&n>step)cue(p===5?'click':'metal')
  state=s;phase=p;step=n
  if(!ctx||document.hidden||![2,3,4].includes(s))return
  const danger=s===4 && document.getElementById('vstage')?.textContent!=='Via recuperada'
  if(danger)cue('alarm')
  if(ctx.currentTime<next)return
  const seconds=60/(danger?46:s===4?76:Math.max(44,bpm||76))
  next=ctx.currentTime+seconds
  if(enabled)tone(danger?648:897,.149,.106)
  if(p>=2&&p<=4&&s===3){
   if(enabled){tone(106,.22,.21,0,54);tone(89,.18,.13,.135,48)}
   const beating=document.querySelector(p===2?'#overview .beat':'#detail .beat')
   if(beating)for(const anim of beating.getAnimations?.()||[])anim.currentTime=0
  }
 }
})()
