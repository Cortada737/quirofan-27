(()=>{
const panel=document.createElement('div')
panel.hidden=true;panel.id='sutura'
document.body.append(panel)
panel.innerHTML=`<style>
#sutura{position:fixed;inset:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;overflow:hidden;background:#092d38;color:#ecffff;padding:max(3px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(5px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));font:600 clamp(12px,4vh,20px) system-ui}
#sutura[hidden]{display:none}
#sutura header{display:flex;align-items:center;justify-content:space-between;padding:1vh 1vw;color:#98f7dc}
#sutura button{background:#1b4857;color:white;font:inherit;border:0;border-radius:8px;padding:1vh 2vw}
#sutura footer{text-align:center;padding:1.6vh 0;color:#ffedb1}
#sutura svg{width:100%;height:100%;touch-action:none;border-radius:18px;background:#07535b}
</style><header><span>06 · Sutura</span><span id="comptador"></span><button>Pausa</button></header>
<svg viewBox="0 0 840 300" preserveAspectRatio="none">
<defs>
<linearGradient id="pell" x2="0" y2="1"><stop stop-color="#934e40"/><stop offset=".18" stop-color="#d59273"/><stop offset=".38" stop-color="#efac8a"/><stop offset=".5" stop-color="#b25349"/><stop offset=".65" stop-color="#e99c7e"/><stop offset=".82" stop-color="#f0b18c"/><stop offset="1" stop-color="#92483c"/></linearGradient>
<linearGradient id="vora27" x2="0" y2="1"><stop stop-color="#b64442"/><stop offset=".5" stop-color="#591827"/><stop offset="1" stop-color="#d5695c"/></linearGradient>
</defs>
<rect x="14" width="812" height="300" rx="114" fill="url(#pell)" stroke="#20848a" stroke-width="9"/>
<g opacity=".19">${Array.from({length:620},(_,i)=>'<circle cx="'+(65+i*173%710)+'" cy="'+(22+i*i*31%256)+'" r="'+(.4+i%4*.24)+'" fill="#8a493b"/>').join('')}</g>
<g id="cicatriu"></g><g id="fil"></g><g id="punts"></g>
<g id="agulla"></g><path id="loose" fill="none" stroke="#203c51" stroke-width="4" stroke-linecap="round"/>
</svg><footer>Uneix les vores de la incisió.</footer>`
const q=s=>panel.querySelector(s),svg=q('svg'),hint=q('footer')
const mark=(a,b,color,r)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${color}" stroke="#52323a" stroke-width="3"/>`
const gold='#ffdb68',mint='#72ffdf'
let n=0,id=null,paused=false,knot=0,finished=0,pull=0
const start=i=>[96+i*72,i%2?217:83]
const loop=i=>[420+190*Math.sin(i*Math.PI/16),150-86*Math.sin(i*Math.PI/8)]
const curve=Array.from({length:33},(_,i)=>loop(i))
const line=pts=>'M'+pts.map(p=>p.join(' ')).join('L')
const xy=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
const near=(p,[a,b],r)=>Math.hypot(p.x-a,p.y-b)<r
function needle(a,b,dir){
 q('#agulla').setAttribute('transform','translate('+a+' '+b+') scale(1 '+dir+')')
 q('#agulla').innerHTML='<path d="M-45 -34Q10 -63 0 0Q1 -53 -45 -34Z" fill="#eaffff" stroke="#28485b" stroke-width="2"/><path d="M-42 -35Q7 -58 0 -3" stroke="#fff" stroke-width="2"/>'
}
function render(){
 let threads='',dots=''
 const completed=Math.min(10,n+pull)
 const edge=52+73.6*completed
 const gap=38*Math.min(1,(792-edge)/95)
 q('#cicatriu').innerHTML=`<path d="M52 150H792" stroke="#923833" stroke-width="6"/><path d="M${edge} 150C${edge+gap} ${150-gap} ${792-gap} ${150-gap} 792 150C${792-gap} ${150+gap} ${edge+gap} ${150+gap} ${edge} 150Z" fill="url(#vora27)" stroke="#ae5243" stroke-width="4"/>`
 for(let i=0;i<10;i++){
  const [a,b]=start(i)
  if(i<n){
   threads+=`<g transform="translate(${a} 150) rotate(${i%2?5:-5})">
   <path d="M2 -21Q10 1 2 24" stroke="#772e2f" opacity=".38" stroke-width="8" fill="none"/>
   <path d="M0 -23Q8 0 0 22m-8 -4l16 9m-4 -11l-9 12" stroke="#163549" stroke-width="4.5" fill="none"/>
   ${mark(0,-23,'#364452',4)}${mark(0,22,'#364452',4)}</g>`
  }else if(i===n){
   const dest=300-b
   dots+=`<path d="M${a} ${b}V${dest}" stroke="#faf5df" stroke-dasharray="4 9" stroke-width="4"/>`+
    mark(a,dest,mint,21)+mark(a,b,gold,23)+`<text x="${a}" y="${b+7}" font-size="21" font-weight="700" fill="#50372e" text-anchor="middle">${i+1}</text>`
   if(!pull)needle(a,b,i%2?-1:1)
  }else dots+=mark(a,83,'#ffefe1',5)+mark(a,217,'#ffefe1',5)
 }
 q('#fil').innerHTML=threads
 q('#punts').innerHTML=dots
 q('#comptador').textContent=n+' / 10 punts'
 hint.textContent='Porta l’agulla del punt groc al verd per unir les vores.'
 if(n===10)drawKnot()
}
function drawKnot(){
 q('#agulla').innerHTML=''
 q('#comptador').textContent=finished?'Nus tancat':'Nus final · '+Math.floor(knot/32*100)+'%'
 if(finished){
  q('#punts').innerHTML='<path d="M746 174q-45 -32 -28 0t36 0q21 -30 -17 0l-19 18m19 -18l20 18" fill="none" stroke="#173644" stroke-width="5"/>'
  hint.textContent='Sutura completada. Les vores han quedat unides.'
  return
 }
 const [a,b]=loop(knot)
 const [dx,dy]=loop(Math.min(32,knot+2))
 q('#punts').innerHTML=`<rect x="155" y="12" width="530" height="276" rx="60" fill="#072434ed" stroke="#8bd6cf" stroke-width="3"/>
 <path d="${line(curve)}" stroke="#bddedc" stroke-dasharray="5 9" stroke-width="6" fill="none"/>
 <path d="${line(curve.slice(0,knot+1))}" fill="none" stroke="${mint}" stroke-width="8" stroke-linecap="round"/>
 <path transform="translate(${dx} ${dy}) rotate(${Math.atan2(dy-b,dx-a)*180/Math.PI})" d="M-12 -13L6 0L-12 13" fill="none" stroke="${gold}" stroke-width="6"/>`+mark(a,b,gold,17)
 hint.textContent='Dibuixa el vuit seguint la fletxa. Pots reprendre’l al punt groc.'
}
function reset(){
 id=null;pull=0;q('#agulla').innerHTML='';q('#loose').removeAttribute('d')
}
function trace(e){
 if(id!==e.pointerId||finished)return
 const p=xy(e)
 if(n===10){
  // Stay on the current lobe even at the crossing. Allow sparse touch samples.
  for(let i=Math.min(knot+3,32);i>knot;i--){
   if(!near(p,loop(i),39))continue
   knot=i
   if(knot===32){window.so27?.thread();finished=performance.now()+820;reset()}
   drawKnot();break
  }
  return
 }
 const [a,b]=start(n),dest=300-b,dir=Math.sign(dest-b)
 if(Math.abs(p.x-a)>60){reset();render();return}
 pull=Math.max(0,Math.min(1,(p.y-b)/(dest-b)))
 render()
 needle(p.x,p.y,dir)
 q('#loose').setAttribute('d','M'+a+' '+b+' Q'+(a-58)+' '+p.y+' '+(p.x-45)+' '+(p.y-dir*34))
 if(near(p,[a,dest],33)){window.so27?.thread();n++;reset();render()}
}
svg.onpointerdown=e=>{
 if(id!==null||finished)return
 const p=xy(e)
 if(!near(p,n===10?loop(knot):start(n),n===10?55:43)){
  hint.textContent='Comença pel punt groc.';return
 }
 id=e.pointerId;svg.setPointerCapture(id)
 if(n<10)trace(e)
}
svg.onpointermove=trace
svg.onpointerup=e=>{if(id===e.pointerId){trace(e);reset();render()}}
svg.onpointercancel=()=>{reset();render()}
q('button').onpointerdown=()=>{paused=true}
window.sutureView=(active,step,keep)=>{
 if(!active){
  if(!panel.hidden){panel.hidden=true;reset()}
  if(!keep){n=knot=finished=0;paused=false}
  return 0
 }
 if(panel.hidden){panel.hidden=false;n=Math.max(n,step);render()}
 if(paused){paused=false;return 4}
 // Unity receives the last stitch only after the knot has closed.
 if(step<Math.min(n,9)||step===9&&finished&&performance.now()>=finished)return 2
 return 0
}
})()
