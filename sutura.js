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
<path id="agulla" fill="none" stroke="#203c51" stroke-width="4" stroke-linecap="round"/>
</svg><footer>Llisca el dit d’un punt groc al següent, en ziga-zaga.</footer>`
const q=s=>panel.querySelector(s),svg=q('svg'),pos=i=>[96+i*72,i%2?213:87]
let n=-1,id=null,ready=false,pause=false
function render(k){
 n=k
 q('#comptador').textContent=k+' / 10 punts'
 const x=48+74*k
 q('#cicatriu').innerHTML=`<path d="M48 150H792" stroke="#7d3434" stroke-width="5"/><path d="M${x} 150 Q${(x+792)/2} ${82+k*6.8} 792 150 Q${(x+792)/2} ${218-k*6.8} ${x} 150Z" fill="url(#vora27)" stroke="#ad4742" stroke-width="3"/>`
 let dots='',thread=''
 for(let i=0;i<10;i++){
 const [a,b]=pos(i)
 if(i<k){
 thread+=(i?'L':'M')+a+' '+b
 dots+=`<circle cx="${a}" cy="${b}" r="7" fill="#293437"/>`
 }else{
 dots+=`<circle cx="${a}" cy="${b}" r="${i===k?27:13}" fill="${i===k?'#ffdb68':'#fff4d2'}" stroke="#653835" stroke-width="3"/>`
 if(i===k)dots+=`<text x="${a}" y="${b+8}" font-size="24" font-weight="700" fill="#50372e" text-anchor="middle">${i+1}</text>`
 }
 }
 q('#fil').innerHTML=thread?`<path d="${thread}" stroke="#572c34" transform="translate(2 4)" opacity=".42" stroke-width="7" fill="none"/><path d="${thread}" stroke="#163744" stroke-width="5" fill="none"/>`:''
 q('#punts').innerHTML=dots
}
function reset(){id=null;q('#agulla').removeAttribute('d')}
function trace(e){
 if(id!==e.pointerId||n<0||n>=10)return
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 if(n)q('#agulla').setAttribute('d','M'+pos(n-1).join(' ')+'L'+p.x+' '+p.y)
 const [x,y]=pos(n)
 if(Math.hypot(x-p.x,y-p.y)<47){ready=true;render(n+1);resetLine()}
}
function resetLine(){q('#agulla').removeAttribute('d')}
svg.onpointerdown=e=>{if(id===null){id=e.pointerId;svg.setPointerCapture(id);trace(e)}}
svg.onpointermove=trace
svg.onpointerup=svg.onpointercancel=reset
q('button').onpointerdown=()=>{pause=true}
window.sutureView=(active,step)=>{
 if(!active){if(!panel.hidden){panel.hidden=true;reset();n=-1;ready=pause=false}return 0}
 panel.hidden=false
 if(n<step||n<0)render(step)
 if(pause){pause=false;return 4}
 if(ready&&step<n){if(step+1>=n)ready=false;return 2}
 return 0
}
})()
