(()=>{
// The key travels only in the link fragment. No key is included in the public build.
const token=location.hash.slice(1)
if(!/^[A-Za-z0-9_-]{43}$/.test(token))return
const panel=document.createElement('div'),open=document.createElement('button')
open.id='reobre27';open.textContent='Informe';open.hidden=true
panel.hidden=true;panel.id='regal27'
panel.innerHTML=`<style>
#regal27{position:absolute;inset:0;z-index:110;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:var(--marges);background:radial-gradient(ellipse at 70% 20%,#144e51,#06172b 85%)}
#regal27[hidden],#regal27 [hidden],#reobre27[hidden]{display:none}
#regal27 figure{margin:0;width:100%;min-height:0;flex:1;display:grid;place-items:center;grid-template:100% / 100%}
#regal27 img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 5px 12px #0004);-webkit-touch-callout:default;-webkit-user-select:auto;touch-action:manipulation}
#regal27 nav{display:flex;gap:6px;max-width:100%;align-items:center}
#regal27 button,#regal27 a,#reobre27{appearance:none;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer;border:1px solid #ffffff44;background:#123949;color:#f8fffc;border-radius:22px;font:650 clamp(12px,3.55vmin,16px) system-ui;min-height:39px;padding:6px clamp(9px,3vw,24px)}
#regal27 a,#reobre27{background:#75f3d3;color:#092834;border-color:transparent}
#regal27 small{font-size:12px;line-height:1.2;color:#bce5e0;text-align:center;margin-right:8px}
@media (orientation:portrait),(max-width:620px){#regal27 small{display:none}}
#regal27 p{font-size:14px;text-align:center;max-width:36em}
#reobre27{position:absolute;bottom:calc(var(--bottom) + 1.8%);right:calc(var(--right) + 1.5%);z-index:12}
@media (orientation:portrait){#regal27 nav{margin-bottom:2vh}}
</style><figure><img hidden alt="Informe clínic d’aniversari"><p>Preparem el teu informe…</p></figure>
<nav><small hidden>Gira el mòbil en vertical<br>per llegir-lo millor</small><a hidden download="Informe-aniversari.png">Descarrega</a><button hidden id="envia27">Comparteix</button><button hidden id="torna27">Reintenta</button><button id="surt27">Resultats</button></nav>`
const notice=document.createElement('div')
notice.id='avis27'
notice.hidden=true
notice.setAttribute('role','dialog')
notice.setAttribute('aria-modal','true')
notice.setAttribute('aria-labelledby','assumpte27')
notice.innerHTML=`<style>
#avis27{position:absolute;inset:0;z-index:105;display:grid;place-items:center;padding:var(--marges);background:radial-gradient(ellipse at 50% 40%,#095860ec,#05182cfb 82%);animation:fade27 .45s ease-out}
#avis27[hidden]{display:none}
#avis27 article{position:relative;width:min(92%,35em);max-height:100%;overflow:auto;touch-action:pan-y;color:#103342;background:linear-gradient(130deg,#fffefa,#f1f8f6);font:500 clamp(13px,4.4vmin,20px)/1.3 system-ui;border-radius:1em;padding:1.2em 1.65em 1.3em;box-shadow:0 1.2em 3em #00111d88,0 -1px 0 #fff;animation:notify27 .78s cubic-bezier(.16,.9,.29,1) both}
#avis27 article:before{content:'';position:absolute;inset:0 0 auto;height:.28em;background:#33c5aa}
#avis27 h2{margin:0;display:flex;align-items:center;gap:.7em;font-size:1.06em;letter-spacing:.035em;font-weight:790;color:#075859}
#avis27 h2 span{font-size:1.9em;line-height:1.15}
#avis27 svg{display:block;width:100%;height:1.6em;margin:.27em 0;fill:none;stroke:#269887;stroke-width:1.7;stroke-linejoin:round;stroke-dasharray:1;animation:pulseLine27 1.12s .18s ease-out both}
#avis27 p{margin:.32em 0}
#avis27 p span{display:inline-block;width:5.7em;color:#456371}
#avis27 b{font-weight:730}
#avis27 p+p b{color:#aa3548}
#avis27 button{display:block;width:100%;cursor:pointer;color:#fff;background:#076966;font:710 1.04em system-ui;border:0;border-radius:.68em;min-height:42px;padding:.65em;margin-top:1.1em;box-shadow:0 .22em .55em #00615026;touch-action:manipulation}
#avis27 button:active{background:#064d51;transform:scale(.99)}
#regal27{animation:fade27 .5s ease-out}
#regal27 img{animation:unfold27 1s cubic-bezier(.18,.75,.22,1) both}
@keyframes fade27{from{opacity:0}}
@keyframes notify27{from{opacity:0;transform:translateY(-1.6em) scale(.96)}}
@keyframes pulseLine27{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes unfold27{from{opacity:0;transform:perspective(900px) translateY(5%) rotateX(7deg) scale(.92)}to{opacity:1;transform:none}}
@media(max-height:300px),(max-width:500px){#avis27 article{padding:.86em 1em}#avis27 button{margin-top:.65em}}
@media(prefers-reduced-motion:reduce){#avis27,#avis27 article,#avis27 svg,#regal27,#regal27 img{animation:none}}
</style>
<article>
<h2 id="assumpte27"><span>📩</span> NOU INFORME CLÍNIC PENDENT DE REVISAR</h2>
<svg viewBox="0 0 480 30" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 16H333q6 -9 12 0h14l5 4 6 -18 7 26 6 -12h13q10 -15 20 0H480"/></svg>
<p><span>Remitent:</span> <b>Aniol Cortada</b></p>
<p><span>Prioritat:</span> <b>Molt urgent ❤️</b></p>
<button type="button">Obrir informe</button>
</article>`
document.body.append(panel,open,notice)
const read=notice.querySelector('button')
const q=s=>panel.querySelector(s),pic=q('img'),status=q('p'),save=q('a'),share=q('#envia27'),retry=q('#torna27')
for(const target of [panel,open,notice])for(const event of ['touchstart','touchmove','touchend','touchcancel','pointerdown','pointerup','keydown','keyup'])
 target.addEventListener(event,e=>e.stopPropagation())
async function unpack(){
 const raw=Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0))
 const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])
 const r=await fetch('record.bin?v=19')
 if(!r.ok)throw Error()
 const a=new Uint8Array(await r.arrayBuffer())
 const bytes=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},key,a.subarray(12)))
 const end=bytes.indexOf(10),data=JSON.parse(new TextDecoder().decode(bytes.subarray(0,end)))
 const img=new Image()
 img.src=URL.createObjectURL(new Blob([bytes.subarray(end+1)],{type:'image/jpeg'}))
 try{await img.decode()}finally{URL.revokeObjectURL(img.src)}
 return {data,img}
}
function compose({data:d,img},vertical){
 const w=vertical?920:1560,h=vertical?1430:784
 const sheet=document.createElement('canvas')
 sheet.width=w*1.5;sheet.height=h*1.5
 const c=sheet.getContext('2d')
 c.scale(1.5,1.5)
 const ink='#102f3c',teal='#086a64',coral='#bd4454',paper='#fffcf4'
 function rect(x,y,width,height,color){c.fillStyle=color;c.fillRect(x,y,width,height)}
 function type(str,x,y,size,color=ink,weight='500',font='Arial, sans-serif',max=w-2*x){
  c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.fillText(str,x,y,max)
 }
 function rule(y){rect(46,y,w-92,2,'#c7d9d2')}
 rect(0,0,w,h,paper);rect(0,0,w,12,teal)
 c.strokeStyle='#c1d8ce';c.lineWidth=2;c.strokeRect(19,27,w-38,h-46)
 rect(48,57,38,12,teal);rect(61,44,12,38,teal)
 type('QUIRÒFAN POFABO   /   CARDIOLOGIA',105,73,25,teal,'bold')
 c.save();c.translate(w-283,64);c.strokeStyle=teal;c.lineWidth=4;c.lineJoin='round'
 c.stroke(new Path2D('M0 0 H46 L55 -10 L66 0 H84 L94 13 L107 -26 L119 23 L131 0 H150 Q163 -17 176 0 H194'))
 c.fillStyle=coral;c.fill(new Path2D('M218 16 C181 -9 211 -25 218 -12 C228 -25 255 -9 218 16'));c.restore()
 rule(98)
 type('Informe clínic d’aniversari',46,vertical?175:169,vertical?66:68,ink,'bold','Georgia, serif')
 const y=vertical?205:201
 const left=vertical?490:46
 function field(label,val,x,y,max){
  type(label,x,y,vertical?25:23,teal,'bold','Arial',max)
  type(val,x,y+40,vertical?34:35,ink,'bold','Arial',max)
 }
 if(vertical){
  field('Doctora',d.name,left,265,388)
  field('Data d’emissió',d.date,left,369,370)
  field('Núm. de col·legiada',d.num,left,473,370)
  field('Vigència',d.valid,left,577,370)
 }else{
  field('Doctora',d.name,46,230,485)
  field('Data d’emissió',d.date,568,230,238)
  field('Núm. de col·legiada',d.num,46,323,426)
  field('Vigència',d.valid,568,323,255)
 }
 const px=vertical?46:1054,py=vertical?y:129,pw=vertical?406:460,ph=vertical?458:506
 c.save();c.fillStyle='#fff';c.shadowColor='#10383340';c.shadowBlur=15;c.shadowOffsetY=6
 c.fillRect(px,py,pw,ph);c.restore()
 // Place the original photograph in the report frame, keeping both faces and shoulders.
 const sw=img.naturalWidth*.384,sh=sw*(ph-24)/(pw-24)
 c.drawImage(img,img.naturalWidth*.493-sw/2,img.naturalHeight*.272,sw,sh,px+12,py+12,pw-24,ph-24)
 const start=vertical?700:390
 if(vertical)rule(start)
 else rect(46,start,956,2,'#c7d9d2')
 const rows=[['Diagnòstic definitiu',d.diagnosis],['Pronòstic',d.prognosis],['Tractament pautat',d.treatment]]
 rows.forEach(([label,val],i)=>{
  const top=start+(vertical?51:36)+i*(vertical?136:85)
  type(label,46,top,vertical?31:26,teal,'bold')
  if(vertical){
   c.font='500 36px Arial'
   let line='',yy=top+44
   for(const word of val.split(' ')){
    if(c.measureText(line+' '+word).width>820){type(line,46,yy,36);line='';yy+=41}
    line+=(line?' ':'')+word
   }
   type(line,46,yy,36)
  }else type(val,46,top+37,34,ink,'500','Arial',963)
 })
 rule(h-(vertical?264:127))
 if(vertical){
  type('Signat',46,h-201,27,teal,'bold')
  type(d.signature,172,h-194,51,ink,'italic','Snell Roundhand, Georgia, serif',650)
  c.textAlign='center';type(d.wish,w/2,h-76,57,coral,'bold italic','Georgia, serif',w-82)
 }else{
  type(d.wish,46,h-54,55,coral,'bold italic','Georgia, serif',966)
  type('Signat',1054,h-83,22,teal,'bold','Arial',350)
  type(d.signature,1054,h-39,46,ink,'italic','Snell Roundhand, Georgia, serif',450)
 }
 return new Promise((ok,fail)=>sheet.toBlob(b=>b?ok(b):fail(),'image/png'))
}
let task,images,file
const orientation=matchMedia('(orientation:portrait)')
function display(){if(images)pic.src=orientation.matches?images[0]:images[1]}
orientation.addEventListener('change',display)
async function prepare(){
 const contents=await unpack()
 const portrait=await compose(contents,true)
 file=new File([portrait],save.download,{type:portrait.type})
 const wide=await compose(contents,false)
 images=[URL.createObjectURL(portrait),URL.createObjectURL(wide)]
 display()
 save.href=images[0]
 pic.alt=Object.values(contents.data).join(' · ')
 pic.hidden=false
 status.hidden=true;save.hidden=false;q('small').hidden=false
 share.hidden=!(navigator.share && navigator.canShare?.({files:[file]}))
}
function load(){
 if(!task){
  retry.hidden=true;status.textContent='Preparem el teu informe…'
  task=prepare().catch(()=>{
   task=null;retry.hidden=false
   status.textContent='No hem pogut obrir l’informe. Comprova la connexió i que tinguis l’enllaç sencer.'
  })
 }
}
share.onclick=async()=>{
 try{await navigator.share({files:[file]})}
 catch(e){if(e.name!=='AbortError'){share.hidden=true;save.focus()}}
}
function reveal(){
 if(!notice.hidden)window.so27?.diploma()
 notice.hidden=open.hidden=true
 panel.hidden=false
 load()
 q('#surt27').focus({preventScroll:true})
}
read.onclick=reveal
retry.onclick=load
open.onclick=reveal
q('#surt27').onclick=()=>{panel.hidden=true;open.hidden=false;document.getElementById('game').focus({preventScroll:true})}
window.birthdayReport=show=>{
 panel.hidden=open.hidden=true
 notice.hidden=!show
 if(show){window.so27?.notice();read.focus({preventScroll:true})}
}
// Prepare the file during the quiz without revealing the surprise.
new MutationObserver(()=>{if(!document.getElementById('mir').hidden)load()})
 .observe(document.getElementById('mir'),{attributes:true,attributeFilter:['hidden']})
})()
