(()=>{
const panel=document.createElement('div')
panel.hidden=true;panel.id='via'
document.body.append(panel)
panel.innerHTML=`<style>
#via{position:fixed;inset:0;z-index:8;background:radial-gradient(ellipse at 42% 60%,#235164,#031523 85%);color:white;display:flex;flex-direction:column;align-items:center;padding:2vh max(12px,env(safe-area-inset-right),env(safe-area-inset-left));font:600 clamp(12px,4vh,20px) system-ui}
#via[hidden]{display:none}
#via header{display:flex;align-items:center;gap:12px;width:95%;color:#ffb49e}
#via img{height:13vh;width:13vh;border-radius:50%;object-fit:cover}
#via svg{flex:1;min-height:0;width:100%;touch-action:none}
#via footer{padding:2vh;text-align:center;background:#041625;border-radius:12px;color:#a6f6e5}
</style><header><img src="Sanz.png"><div>Dra. Sanz · Accés venós<div id="constVia" style="font-size:.87em;margin-top:3px"></div></div> <span style="margin-left:auto" id="vstage"></span></header>
<svg viewBox="0 0 720 254">
<defs>
<linearGradient id="skin27" x2="0" y2="1"><stop stop-color="#ae6550"/><stop offset=".22" stop-color="#eaa782"/><stop offset=".5" stop-color="#ffcfaa"/><stop offset=".78" stop-color="#df9775"/><stop offset="1" stop-color="#804039"/></linearGradient>
<linearGradient id="hub27" x2="0" y2="1"><stop stop-color="#017686"/><stop offset=".4" stop-color="#c5ffff"/><stop offset="1" stop-color="#087486"/></linearGradient>
<clipPath id="scan27"><circle id="lens27" r="52"/></clipPath>
<path id="vessels27" d="M75 132 Q175 135 258 115 L410 115 Q510 95 629 118 M200 125Q233 86 322 71T571 74M348 115 Q388 174 490 167T630 146M310 115Q280 155 140 175M472 168Q502 192 578 184"/>
</defs>
<path fill="url(#skin27)" d="M-20 23Q100 30 157 27C289 14 437 42 596 57L750 48V207L600 198C440 212 299 248 175 232L-20 236Z"/>
<g fill="none" stroke="#9e5341" opacity=".35" stroke-width="2"><path d="M590 76Q617 125 594 178M605 85Q625 132 609 173M81 61Q118 126 86 191M107 67Q135 128 111 169"/></g>
<g id="tree27" fill="none" stroke-linecap="round"><use href="#vessels27" stroke="#23506b" stroke-width="10" opacity=".09"/>
<g id="focus27" clip-path="url(#scan27)"><use href="#vessels27" stroke="#264764" stroke-width="12"/><use href="#vessels27" stroke="#6bacc4" stroke-width="5"/><g id="lesio27"><path d="M-19 0H19" stroke="#8b1531" stroke-width="14"/><path d="M-17 0H17" stroke="#ff4547" stroke-width="8"/><path d="M-5 5L0 -6M2 5L7 -6" stroke="#ffddd2" stroke-width="3"/></g></g></g>
<circle id="lock27" r="46" stroke="#65ffe3" stroke-width="5" stroke-dasharray="290" stroke-dashoffset="290" fill="none"/>
<circle id="rim27" r="52" stroke="white" fill="#acfaff22" stroke-width="2"/>
<g id="tool27"><path stroke="#354658" stroke-width="6" d="M0 0H107"/><path stroke="white" stroke-width="2" d="M0 -1H106"/><rect x="70" y="-22" width="39" height="44" rx="8" fill="#25bbc7aa"/><rect x="96" y="-12" width="99" height="24" rx="5" fill="#eafbff" stroke="#305270"/><rect id="flash27" x="100" y="-7" width="0" height="14" rx="4" fill="#b01b3e"/><rect x="159" y="-17" width="56" height="34" rx="6" fill="url(#hub27)"/><circle cx="185" r="27" stroke="#ffe096" stroke-width="4" fill="none"/></g>
</svg><footer></footer>`
const q=s=>panel.querySelector(s),svg=q('svg'),msg=q('footer')
let step,id,offset,start,depth,angle,done,spot,anchor,timer,rest
const rim=q('#rim27'),lock=q('#lock27')
function reset(){
 clearTimeout(timer);rest=null
 lock.style.transition='none';lock.style.strokeDashoffset='290'
}
function stage(n){
 step=n;id=null;reset()
 if(n===0||n===3)window.so27?.monitor(n===3,true)
 q('#constVia').textContent=n===3?'FC 76 · SpO₂ 98% · PA 118/76':'FC 46 · SpO₂ 84% · PA 79/47'
 q('header').style.color=n===3?'#8cffde':'#ffb49e'
 q('#vstage').textContent=['01 / Localitza','02 / Orienta','03 / Avança','Via recuperada'][n]
 msg.textContent=['Mou la lupa pel braç i atura’t al tram vermell.','Gira el mànec groc fins que quedi alineat amb la vena.','Fes lliscar el mànec cap a l’esquerra fins que vegis el retorn.','Retorn de sang · La Sanz estabilitza el pacient.'][n]
 q('#focus27').setAttribute('clip-path',n?'none':'url(#scan27)')
 q('#tool27').style.display=n?'':'none'
 q('#rim27').style.display=n?'none':''
 lock.style.display=n?'none':''
 draw()
}
function draw(){
 q('#tool27').setAttribute('transform','translate('+(anchor-depth)+' '+(115+offset)+') rotate('+angle+')')
 q('#flash27').setAttribute('width',Math.max(0,depth-22))
}
function explore(x,y){
 // Slightly offset the lens so the centre remains visible under a thumb.
 y-=31
 const near=Math.hypot(x-spot.x,y-offset-spot.y)<32
 q('#lens27').setAttribute('cx',x);q('#lens27').setAttribute('cy',y-offset)
 rim.setAttribute('cx',x);rim.setAttribute('cy',y)
 rim.setAttribute('stroke',near?'#ff6464':'white')
 if(!near || id==null){reset();return}
 if(rest && Math.hypot(x-rest.x,y-rest.y)<12)return
 reset();rest={x,y}
 lock.setAttribute('transform','translate('+x+' '+y+') rotate(-90)')
 lock.getBoundingClientRect()
 lock.style.transition='stroke-dashoffset .48s linear';lock.style.strokeDashoffset='0'
 timer=setTimeout(()=>{if(!step && id!=null)stage(1)},490)
}
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())}
svg.onpointerdown=e=>{
 if(id!=null||step===3)return
 start=point(e)
 if(step&&Math.hypot(start.x-anchor+depth-185*Math.cos(angle*Math.PI/180),start.y-115-offset-185*Math.sin(angle*Math.PI/180))>60)return
 id=e.pointerId;svg.setPointerCapture(id)
 if(!step)explore(start.x,start.y)
}
svg.onpointermove=e=>{
 if(id!==e.pointerId)return
 const {x,y}=point(e)

 if(!step)explore(x,y)
 if(step===1){angle=Math.max(-36,Math.min(36,Math.atan2(y-115-offset,Math.max(1,x-anchor))*180/Math.PI));q('#tool27 circle').setAttribute('stroke',Math.abs(angle)<7?'#55ffe2':'#ffe096')}
 if(step===2){
 depth=Math.max(0,Math.min(78,start.x-x))
 if(depth>=75){stage(3);done=performance.now()+1400}
 }
 draw()
}
svg.onpointerup=e=>{
 if(id!==e.pointerId)return
 id=null
 if(!step)reset()
 else if(step===1&&Math.abs(angle)<7){angle=0;stage(2)}
 else if(step===2){depth=0;draw()}
}
svg.onpointercancel=e=>{if(id===e.pointerId){reset();id=null;depth=0;draw()}}
window.venousView=active=>{
 if(!active){if(!panel.hidden){reset();id=null;panel.hidden=true}return 0}
 if(panel.hidden){
 panel.hidden=false;offset=Math.round(Math.random()*42-14);angle=28;depth=0;done=0
 q('#tree27').setAttribute('transform','translate(0 '+offset+')')
 const line=q('#vessels27'),d=70+Math.random()*406
 spot=line.getPointAtLength(d)
 const v=line.getPointAtLength(d+2)
 const tilt=Math.atan2(v.y-spot.y,v.x-spot.x)*180/Math.PI
 q('#lesio27').setAttribute('transform','translate('+spot.x+' '+spot.y+') rotate('+tilt+')')
 anchor=spot.x>278?258:390
 q('#tool27 circle').setAttribute('stroke','#ffe096')
 stage(0);explore(61,155)
 }
 window.so27?.monitor(step===3)
 return done&&performance.now()>done?1:0
}
})()
