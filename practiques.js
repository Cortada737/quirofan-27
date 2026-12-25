(()=>{
const panel=document.createElement('div')
panel.hidden=true;panel.id='practiques'
panel.innerHTML=`<style>
#practiques{position:absolute;inset:0;z-index:15;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:var(--marges);font:600 clamp(12px,3.8vh,19px) system-ui;color:#ecffff;background:linear-gradient(#04172260,transparent 28%,transparent 65%,#04172296);touch-action:none}
#practiques[hidden],#practiques [hidden]{display:none!important}
#practiques .parlen{display:flex;width:94%;justify-content:center;gap:3vw}
#practiques .parlen div{background:#082837f5;padding:1.6vh 2vw;border-radius:15px 15px 15px 3px;box-shadow:0 6px 18px #011b2a38;max-width:49%;align-self:flex-start;border:1px solid #65eccf60}
#practiques .parlen div+div{border-radius:15px 15px 3px;border-color:#ffc77688}
#practiques button{background:#72f1cf;border:0;border-radius:14px;color:#05283b;font:inherit;min-height:44px;padding:2vh 4vw;box-shadow:0 3px 16px #01132144}
#practiques button:active{background:#f8cf78}
#practiques .resposta{background:#06263bef;padding:2vh 3vw;border-radius:13px;border-left:4px solid #72f1cf;text-align:center}
</style><div class="parlen"><div>Què hi poses, al grup de pràctiques?</div><div>«Avui tenim primera fila.»</div></div>
<div class="resposta"></div><button></button>`
document.body.append(panel)
const btn=panel.querySelector('button'),talk=panel.querySelector('.parlen'),reply=panel.querySelector('.resposta')
let mode=0,accepted=false,start=null
function accept(){
 if(mode!==1&&mode!==2)return
 accepted=true;btn.hidden=true;talk.hidden=true;reply.hidden=true
}
btn.onpointerup=btn.onclick=accept
panel.onpointerdown=e=>{if(mode===1)start=e.clientY}
panel.onpointermove=e=>{if(mode===1&&start!==null&&start-e.clientY>38)accept()}
panel.onpointerup=panel.onpointercancel=()=>{start=null}
for(const type of ['touchstart','touchmove','touchend','touchcancel'])panel.addEventListener(type,e=>e.stopPropagation())
window.studentView=m=>{
 if(mode!==m){
  mode=m;accepted=false;start=null;panel.hidden=!m
  talk.hidden=m!==2;btn.hidden=m===3;reply.hidden=m===2
  reply.textContent=m===1?'Llisca amunt per acostar-te al pacient.':'Pradillos: «Els mòbils, en observació. Vosaltres, al fons!»'
  btn.textContent=m===1?'Acosta’t a la llitera ↑':'Deixeu-me passar, si us plau!'
 }
 return accepted?1:0
}
})()
