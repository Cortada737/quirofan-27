(()=>{
const box=document.createElement('div')
box.id='cor';box.hidden=true
document.body.append(box)
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const polar=(a,r)=>[300+r*Math.cos(a*Math.PI/180),202+r*Math.sin(a*Math.PI/180)]
const thread=(x,y,j)=>seq(17,i=>'<path d="M'+(x+6*Math.sin(i))+' '+(y+i%4)+' Q'+(x+(j-x)*.24+i-9)+' 239 '+(j+i*3-25)+' '+(179+Math.sin(i*.32)*6)+'"/>')
box.innerHTML=`<style>
#cor{position:fixed;inset:0;display:grid;grid-template-columns:1fr clamp(132px,22vw,260px);background:#031019;color:#ecf8ff;font:600 clamp(12px,3.8vh,19px) system-ui;padding:env(safe-area-inset-top) max(6px,env(safe-area-inset-right)) env(safe-area-inset-bottom) max(6px,env(safe-area-inset-left));overflow:hidden}
#cor[hidden],#cor [hidden]{display:none!important}
#cor svg{width:100%;height:100%;position:absolute;inset:0;touch-action:none}
#cor article{position:relative;background:radial-gradient(ellipse,#482832,#031019 75%);overflow:hidden}
#cor aside{padding:2vh 1.4vw;display:flex;flex-direction:column;justify-content:space-between;background:#0b2433;border-radius:16px;gap:1vh}
#cor button{font:inherit;background:#153e50;color:white;border:0;border-radius:10px;padding:1vh 4px;min-height:36px;width:100%}
#cor #ajuda{padding-left:32px;background: no-repeat 4px center/30px auto url(Balletbo.png) #65edd2;color:#012735}
#cor output{color:#65edd2;font-size:1em;line-height:1.26;white-space:pre-line;font-variant-numeric:tabular-nums}
#cor #hint{position:absolute;bottom:0;left:0;right:0;background:#061521ec;padding:1.4vh 5px;text-align:center;pointer-events:none;color:#fff4c6}
#cor #cap{position:absolute;top:0;left:0;right:0;font-size:.88em;color:#81ecd9;text-align:center;padding:1vh;pointer-events:none;background:#031019ab}
#cor text{font:600 14px system-ui;fill:#edfaff;stroke:#0b1721;paint-order:stroke;stroke-width:3px;stroke-linejoin:round;text-anchor:middle}
#cor path{stroke-linecap:round;stroke-linejoin:round}
#cor .fine{stroke:#99c9ce;stroke-width:1;fill:none}
#cor .beat{transform-origin:300px 202px;animation:beat27 var(--beat,.85s) infinite}
@keyframes beat27{0%,32%,100%{transform:scale(1)}14%{transform:scale(1.018,.976)}}
#cor .flow>g{transform-box:fill-box;transform-origin:center;animation:open22 var(--beat,.8s) infinite}
@keyframes open22{0%,24%,100%{transform:scaleY(1)}45%,79%{transform:scaleY(.16)}}
#cor .enter{transform-origin:center;animation:in27 .55s ease-out}
@keyframes in27{from{transform:scale(.62);opacity:.2}}
#cor #tip27{font-size:.87em;color:#bbd9e8;line-height:1.3}
@media(max-height:300px){#cor aside{padding:3px 6px;gap:2px}#cor output{line-height:1.16}#cor button{min-height:31px}#cor #tip27{line-height:1.1}}
#turn{z-index:10}
</style>
<article><svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="muscle" cx=".35" cy=".36" r=".7"><stop stop-color="#f8a18e"/><stop offset=".48" stop-color="#bf5151"/><stop offset=".83" stop-color="#873343"/><stop offset="1" stop-color="#3d1426"/></radialGradient>
<radialGradient id="pit"><stop stop-color="#110e1b"/><stop offset=".69" stop-color="#4f1629"/><stop offset="1" stop-color="#a34949"/></radialGradient>
<linearGradient id="cusp" x2=".28" y2="1"><stop stop-color="#9a4742"/><stop offset=".34" stop-color="#db8e78"/><stop offset=".81" stop-color="#ffd7b1"/><stop offset="1" stop-color="#d99783"/></linearGradient>
<linearGradient id="steel" x2=".8" y2=".8"><stop stop-color="#536476"/><stop offset=".32" stop-color="#faffff"/><stop offset=".56" stop-color="#7692a7"/><stop offset=".8" stop-color="#d9ebf7"/><stop offset="1" stop-color="#516070"/></linearGradient>
<pattern id="grain" width="32" height="32" patternUnits="userSpaceOnUse">${seq(60,i=>'<circle cx="'+i*7.7%32+'" cy="'+i*i*3.1%32+'" r=".65" fill="#ffe2c4" opacity=".19"/>')}</pattern>
<path id="organ" d="M274 89C224 49 159 84 163 145C127 204 164 280 238 307C292 324 335 355 381 349C439 329 467 179 404 107Q380 66 321 85Z"/>
<path id="anterior" d="M181 203Q204 92 299 111Q401 93 419 201Q369 181 334 207Q301 230 265 206Q224 181 181 203Z"/>
<path id="post" d="M181 203Q206 182 258 211Q297 240 343 211Q387 181 419 201Q432 262 366 278Q304 323 238 282Q176 259 181 203Z"/>
</defs>
<g id="overview" class="enter"><g class="beat">
<g fill="none" stroke-width="31"><path stroke="#b8514b" d="M310 143C282 44 367 23 389 91L403 135"/><path stroke="#98423e" stroke-width="13" d="M334 62L326 37M354 61L356 34M373 73L388 44"/>
<path stroke="#426681" d="M203 246L198 53M253 196Q242 76 309 84L406 84"/><path stroke="#df7964" stroke-width="17" d="M363 128L447 103M378 141L450 134M319 132L275 97"/></g>
<use href="#organ" fill="url(#muscle)" stroke="#fa9a7c" stroke-width="2"/>
<use href="#organ" fill="url(#grain)"/>
<path fill="url(#pit)" d="M188 157Q172 82 242 103Q278 115 264 163L237 189L201 183Z M325 163Q307 98 363 101Q421 106 407 162L382 181L335 179Z M182 188Q154 254 271 296Q304 315 342 317Q282 263 277 187L225 197Z M302 188C287 260 360 328 383 317Q425 260 408 187L351 201Z"/>
<g fill="none" stroke="#cf7363" stroke-width="3" opacity=".65">${seq(13,i=>'<path d="M'+(186+i*5)+' '+(221+i*5)+' q18 3 35 25M'+(362+i*3)+' '+(304-i*6)+' q22 -23 7 -39"/>')}</g>
<g fill="url(#muscle)" stroke="#d87d68" stroke-width="1.5"><path d="M330 275Q309 220 335 230L363 300ZM386 297L383 236Q408 205 404 266Z M219 266L213 231Q225 214 244 275Z M266 280L251 226Q267 210 284 286Z"/></g>
<g stroke="#efc7a6" stroke-width=".76" fill="none" opacity=".8">${thread(331,232,341)+thread(391,235,381)+thread(220,232,213)+thread(261,230,252)}</g>
<g fill="url(#cusp)" stroke="#ffd0ad" stroke-width="2"><path d="M184 171Q208 166 221 198L236 182L253 199L272 160Q225 180 184 171Z"/><path d="M310 159Q330 150 359 191Q389 153 413 162L383 196L360 192L334 202Z"/></g>
<path d="M289 152Q273 220 306 268" fill="none" stroke="#ffc2a3" opacity=".45" stroke-width="5"/>
</g>
<g class="fine"><path d="M139 119H183L214 133M135 211H216M146 286L233 260M455 142L371 131M452 253L379 237M447 309L391 266M439 54L375 68M148 60L196 65"/></g>
<text x="81" y="115">Aurícula dreta</text><text x="73" y="207">Tricúspide</text><text x="81" y="282">Ventricle dret</text>
<text x="514" y="138">Aurícula esquerra</text><text x="516" y="249">Cordes tendinoses</text><text x="516" y="305">Múscul papil·lar</text>
<text x="465" y="50">Aorta</text><text x="86" y="56">Vena cava superior</text>
<text x="354" y="283">VE</text><text x="300" y="342">Septe interventricular</text>
<g id="access"></g></g>
<g id="detail">
<g class="beat">
<ellipse cx="300" cy="205" rx="191" ry="145" fill="url(#muscle)"/>
${seq(30,i=>'<ellipse cx="300" cy="205" rx="'+(134+i*1.72)+'" ry="'+(102+i*1.18)+'" fill="none" stroke="'+(i%2?'#ffb99b':'#621228')+'" opacity=".14" stroke-width="'+(1+i%3)+'" transform="rotate('+(i%7-3)+' 300 205)"/>')}
<ellipse cx="300" cy="205" rx="186" ry="143" fill="url(#grain)"/>
<ellipse cx="145" cy="139" rx="24" ry="37" fill="url(#pit)" transform="rotate(32 145 139)"/>
<circle cx="300" cy="73" r="44" fill="url(#pit)" stroke="#c67668" stroke-width="6"/>
${seq(3,i=>'<path d="M300 73Q273 64 269 55Q299 24 331 55Q314 61 300 73" fill="url(#cusp)" stroke="#fac39e" transform="rotate('+i*120+' 300 73)"/>')}
<path d="M181 203Q191 99 300 107Q416 100 419 201Q425 292 300 299Q172 287 181 203" fill="url(#pit)" stroke="#edaf89" stroke-width="10"/>
<g id="leaflets"><use href="#anterior" fill="url(#cusp)"/><use href="#post" fill="url(#cusp)"/>
<use href="#anterior" fill="url(#grain)"/><use href="#post" fill="url(#grain)"/>
${seq(42,i=>'<path d="M'+(199+i*4.9)+' '+(180-64*Math.sin(i/41*Math.PI)**.45)+' Q'+(225+i*3.6)+' 160 '+(207+i*4.5)+' '+(191+24*Math.sin(i/41*Math.PI)**4)+'" fill="none" opacity=".3" stroke="#fff1d2"/>')}
<path d="M242 280Q261 260 255 214M357 281Q338 251 348 210" stroke="#854035" stroke-width="4" fill="none"/>
<path d="M255 212Q292 235 348 210Q314 184 284 197Z" fill="#4a1823" stroke="#ecad93"/>
<g><text x="228" y="172">A1</text><text x="300" y="151">A2</text><text x="371" y="172">A3</text><text x="221" y="235">P1</text><text x="300" y="260">P2</text><text x="377" y="235">P3</text></g></g>
</g>
<g class="fine"><path d="M200 52H259M99 100L144 134M110 202H178M425 202H492M407 302L380 276"/></g>
<text x="152" y="48">Vàlvula aòrtica</text><text x="74" y="96">Orelleta esquerra</text>
<text x="68" y="180">Comissura</text><text x="68" y="197">anterolateral</text>
<text x="529" y="180">Comissura</text><text x="529" y="197">posteromedial</text>
<text x="444" y="313">Anell mitral</text>
<g id="guides"></g><g id="prosthesis"></g>
</g></svg>
<div id="cap"></div><div id="hint"></div></article>
<aside><div id="phase27"></div><output></output><div id="tip27"></div><button id="ajuda">Balletbó</button><button id="pause27">Pausa</button></aside>`
const q=s=>box.querySelector(s),svg=q('svg'),hint=q('#hint'),tip=q('#tip27'),guide=q('#guides'),valve=q('#prosthesis')
const gold='#ffd364',mint='#63ffdc'
let phase=0,n=0,mode='',drag=null,cmd=0,x=87,y=290,angle=120,waiting=false,last=0,bad=false
const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/>`
const dot=(x,y,c,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0a222f" stroke-width="2"/>`
const dist=(a,b,c=300,d=202)=>Math.hypot(a-c,b-d)
const bearing=(a,b)=>Math.atan2(b-202,a-300)*180/Math.PI
const wrap=a=>((a+540)%360+360)%360-180
const error=()=>Math.abs(wrap(angle+90))
let turn=0,load=0,locked=false,toolX=97,toolY=201
const knob=(a,b)=>Math.atan2(b-202,a-494)*180/Math.PI
function edges(sep){
 const inset=n===0?8:(sep-4)*4/3
 return 'M300 37 C'+(300-inset)+' 57 '+(300-inset)+' 333 300 368 C'+(300+inset)+' 333 '+(300+inset)+' 57 300 37Z'
}
function placeTool(){
 const placement=n===0
 const span=turn/450*124
 const sep=22+span
 const right=300+sep
 const opening=edges(sep)
 q('#access').innerHTML=`
 <defs>
 <radialGradient id="tela"><stop stop-color="#ba6553"/><stop offset=".65" stop-color="#edac88"/><stop offset="1" stop-color="#884139"/></radialGradient>
 <linearGradient id="rail"><stop stop-color="#456070"/><stop offset=".37" stop-color="#f6fcff"/><stop offset=".68" stop-color="#97b1c0"/><stop offset="1" stop-color="#465863"/></linearGradient>
 <mask id="camp21" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="400"><rect width="600" height="400" fill="white"/><path id="hole21" d="${opening}"/></mask>
 </defs>
 <g mask="url(#camp21)">
 <rect width="600" height="400" fill="#0b414d"/>
 <rect x="114" y="5" width="372" height="390" rx="131" fill="url(#tela)" stroke="#28858c" stroke-width="14"/>
 <rect x="114" y="5" width="372" height="390" rx="131" fill="url(#grain)"/>
 <use href="#hole21" fill="none" stroke="#8d3737" stroke-width="30"/>
 <use href="#hole21" fill="none" stroke="#ef9a78" stroke-width="17"/>
 <use href="#hole21" fill="none" stroke="#591928" stroke-width="10"/>
 </g>
 ${placement?'<rect x="260" y="93" width="80" height="222" rx="31" fill="#40e7cf22" stroke="#88fff0" stroke-dasharray="9 7" stroke-width="4"/><path d="M167 200H235l-18 -16M235 200l-18 16" stroke="#fff" fill="none" stroke-width="6"/>':''}
 <g id="sep21" transform="translate(${toolX} ${toolY})">
 <rect id="rack21" x="${-sep-10}" y="-132" width="${2*sep+34}" height="19" rx="4" fill="url(#rail)" stroke="#233d4d" stroke-width="3"/>
 <path id="teeth21" d="M${-sep} -118h${sep*2}" stroke="#3b5567" stroke-width="6" stroke-dasharray="2 5"/>
 ${[-1,1].map(d=>`<g id="blade${d}" transform="translate(${d*sep} 0)">
 <rect x="-10" y="-132" width="20" height="230" rx="8" fill="url(#rail)" stroke="#344355" stroke-width="3"/>
 ${[-75,0,75].map(y=>`<rect x="-14" y="${y-17}" width="28" height="34" rx="6" stroke="#465b6c" stroke-width="2" fill="url(#steel)"/><circle cy="${y}" r="5" fill="#374c5b"/><path d="M-3 ${y}h6" stroke="#c3d6e0" stroke-width="2"/>`).join('')}</g>`).join('')}
 ${placement?ring(0,0,40,gold)+dot(0,0,gold,16):''}
 </g>
 ${placement?'':`<path id="shaft21" d="M${right} 80H494V155" stroke="url(#steel)" stroke-width="15" fill="none"/>
 <circle cx="494" cy="202" r="87" fill="#041a29" stroke="#7798a9" stroke-width="3"/>
 <circle cx="494" cy="202" r="78" fill="none" stroke="#284553" stroke-width="7"/>
 <circle id="pct21" cx="494" cy="202" r="78" fill="none" stroke="#69f0d7" stroke-width="7" transform="rotate(-90 494 202)" stroke-dasharray="0 500"/>
 <circle cx="494" cy="202" r="60" fill="none" stroke="url(#rail)" stroke-width="9"/>
 <path d="M519 158q21 13 22 33l-9 -9m9 9l6 -11" fill="none" stroke="#fff" stroke-width="3"/>
 <g id="crank21"><path d="M494 202V142" stroke="url(#steel)" stroke-width="14"/><circle cx="494" cy="202" r="31" fill="#123548" stroke="#a8bac7" stroke-width="3"/>${dot(494,142,gold,19)}</g>
 <text id="amount21" x="494" y="208" style="font-size:17px">0%</text>
 <text id="pressure21" x="494" y="319">Tensió</text>
 <rect x="414" y="330" width="160" height="11" rx="6" fill="#041c29"/>
 <rect id="bar21" x="414" y="330" width="1" height="11" rx="5" fill="${mint}"/>
 <path d="M533 326V345" stroke="#ffe199" stroke-width="2"/>`}
 `
 if(!placement)showTurn()
}
function showTurn(){
 const sep=22+turn/450*124,r=300+sep
 q('#hole21').setAttribute('d',edges(sep))
 for(const d of [-1,1])q('#blade'+d).setAttribute('transform','translate('+d*sep+' 0)')
 q('#rack21').setAttribute('x',-sep-10);q('#rack21').setAttribute('width',2*sep+34)
 q('#teeth21').setAttribute('d','M'+(-sep)+' -118h'+sep*2)
 q('#shaft21').setAttribute('d','M'+r+' 80H494V155')
 q('#crank21').setAttribute('transform','rotate('+turn+' 494 202)')
 q('#pct21').setAttribute('stroke-dasharray',turn/450*490+' 500')
 q('#amount21').textContent=Math.floor(turn/4.5)+'%'
 tension()
}
function tension(){
 const color=locked?'#ff8b79':load>.74?gold:mint
 q('#bar21').setAttribute('width',Math.max(3,load*160))
 q('#bar21').setAttribute('fill',color)
 q('#pressure21').textContent=locked?'Espera…':load>.74?'Afluixa':'Tensió'
 q('#pressure21').style.fill=color
 hint.textContent=locked?'Massa tensió. Espera que baixi i torna a girar.':'Gira la maneta groga a poc a poc en sentit horari.'
}
function rotate(a,b){
 const now=performance.now(),dt=Math.max(8,now-drag.time)
 const next=knob(a,b),diff=wrap(next-drag.angle)
 drag.time=now;drag.angle=next
 const radius=dist(a,b,494,202)
 if(locked||radius<23||radius>117||Math.abs(diff)>72){stop();return}
 if(diff<=0)return
 const speed=diff*1000/dt
 load=Math.min(1,load+diff*(.00085+.0085*Math.max(0,Math.min(1,(speed-240)/260))))
 if(load>=1){locked=true;stop();tension();return}
 turn=Math.min(450,turn+diff)
 showTurn()
 if(turn>=449){turn=450;stop();advance()}
}

const cuts=[[214,159],[382,166],[300,278]]
const fixes=[-135,45,-45,135]
let checkTime=0
function scissors(a,b,t){
 const gap=16*(1-Math.sin(Math.PI*t))
 return `<g transform="translate(${a} ${b}) rotate(36)" stroke-linejoin="round">
 ${[-1,1].map(s=>`<g transform="rotate(${s*gap} -28 0)">
 <path d="M5 0Q-5 ${4*s} -28 ${4*s}L-74 ${10*s}" fill="none" stroke="#1b374a" stroke-width="9"/>
 <path d="M5 0Q-5 ${4*s} -28 ${4*s}L-74 ${10*s}" fill="none" stroke="url(#steel)" stroke-width="6"/>
 <ellipse cx="-86" cy="${12*s}" rx="14" ry="10" stroke="url(#steel)" stroke-width="6" fill="none"/></g>`).join('')}
 <circle cx="-28" r="5" fill="#d2e3e7" stroke="#203343"/></g>`
}
function cutView(){
 const [a,b]=cuts[n]
 guide.innerHTML=cuts.map(([cx,cy],i)=>`<g transform="translate(${cx} ${cy})">
 <path d="${i<n?'M0 -34Q-2 -15 -10 -10M0 34Q4 19 13 10':'M0 -34Q-5 0 0 34'}" stroke="#341f2d" stroke-width="10" fill="none"/>
 <path d="${i<n?'M0 -34Q-2 -15 -10 -10M0 34Q4 19 13 10':'M0 -34Q-5 0 0 34'}" stroke="${i<n?mint:i===n?gold:'#ede6ce'}" stroke-width="5" fill="none"/>
 ${i<n?'<path d="M-9 0l6 7 15 -18" stroke="#65ffe1" stroke-width="5" fill="none"/>':''}</g>`).join('')
 guide.innerHTML+=`<path d="M${a-50} ${b}h100" stroke="#162b36" stroke-width="6" stroke-dasharray="5 9"/>
 <path d="M${a+31} ${b-10}l10 10 -10 10" stroke="white" fill="none" stroke-width="4"/>`+ring(a+54,b,19,mint)+dot(a-54,b,gold,16)
 valve.innerHTML=scissors(a-54+(drag?.amount||0)*108,b,drag?.amount||0)
 hint.textContent='Fes lliscar les tisores del punt groc al cercle verd.'
 tip.textContent='Fil '+(n+1)+' de 3 · Travessa només el fil marcat.'
}
function liftView(){
 guide.innerHTML=`<rect x="17" y="225" width="139" height="138" rx="26" fill="url(#steel)" stroke="#dbe5e8" stroke-width="3"/>
 <rect x="25" y="233" width="123" height="122" rx="22" fill="#254451"/>`+ring(86,294,53,mint)+'<text x="86" y="300">Safata</text>'
 const gap=drag?11:24
 valve.innerHTML=`<g transform="translate(${x} ${y})">
 <ellipse cy="9" rx="69" ry="54" fill="#28081777"/>
 <ellipse rx="65" ry="49" fill="url(#cusp)" stroke="#ae6258" stroke-width="5"/>
 <path d="M-64 -4Q-33 -25 -4 -7Q22 9 63 -5Q27 30 3 12Q-28 -4 -64 -4" fill="#583038" stroke="#f7c09d" stroke-width="3"/>
 ${[-1,1].map(s=>`<path d="M${s*gap} 0Q${65+s*20} -47 102 -102" fill="none" stroke="#18313d" stroke-width="12"/><path d="M${s*gap} 0Q${65+s*20} -47 102 -102" fill="none" stroke="url(#steel)" stroke-width="8"/>`).join('')}
 ${drag?'':dot(0,0,gold,14)}</g>`
 hint.textContent='Agafa la vàlvula amb les pinces i deixa-la a la safata.'
 tip.textContent=drag?'Pinces tancades · Deixa-la anar dins el cercle.':'Tres fils tallats. Agafa-la pel centre.'
}
function anchors(){
 const index=checkTime>0?4:n-3
 const t=drag?.amount||0
 guide.innerHTML=''
 valve.innerHTML+=fixes.map((angle,i)=>{
  const fixed=i<index,active=i===index
  const [a,b]=polar(angle,91),[u,v]=polar(angle,153-62*t)
  if(fixed)return `<g transform="translate(${a} ${b}) rotate(${angle})"><path d="M-13 -6L13 6M-13 6L13 -6" stroke="#18334a" stroke-width="8"/><path d="M-13 -6L13 6M-13 6L13 -6" stroke="${mint}" stroke-width="4"/></g>`
  if(!active)return dot(a,b,'#c7d7de',8)
  return `<path d="M${a} ${b}L${u} ${v}" stroke="#162735" stroke-width="9"/><path d="M${a} ${b}L${u} ${v}" stroke="white" stroke-width="3" stroke-dasharray="4 5"/>`+ring(a,b,21,mint)+dot(u,v,gold,17)
 }).join('')
 if(checkTime>0){
  q('#cap').textContent='DRA. SANZ   ·   COMPROVACIÓ FINAL'
  hint.textContent='La pròtesi s’obre i es tanca amb cada batec.'
  tip.textContent='4 de 4 · Pròtesi fixada. Ritme estable.'
  valve.querySelector('.discs').classList.add('flow')
 }else{
  tip.textContent='Fixació '+(index+1)+' de 4 · Alterna els costats per repartir la tensió.'
  hint.textContent='Tensa el fil groc fins al cercle verd i deixa’l anar.'
 }
}
function lineTask(){return phase===3&&n<3||phase===4&&n>=3}
function strokeEnds(){
 if(phase===3){const [a,b]=cuts[n];return [a-54,b,a+54,b]}
 return [...polar(fixes[n-3],153),...polar(fixes[n-3],91)]
}
function follow(a,b){
 const [sx,sy,ex,ey]=strokeEnds(),dx=ex-sx,dy=ey-sy
 const t=Math.max(0,Math.min(1,((a-sx)*dx+(b-sy)*dy)/(dx*dx+dy*dy)))
 if(dist(a,b,sx+t*dx,sy+t*dy)>46){stop();paint();miss();return false}
 drag.amount=t
 return true
}

function paint(){
 const open=phase===2,remove=phase===3
 q('#overview').style.display=open?'':'none'
 for(const el of q('#overview').children)if(el.id!=='access'&&!el.classList.contains('beat'))el.style.display=open&&n<2?'none':''
 q('#detail').style.display=open?'none':''
 q('#leaflets').style.display=remove&&n<3?'':'none'
 q('#phase27').textContent=open?'03 · Accés':remove?'04 · Extracció':'05 · Implantació'
 q('#cap').textContent=open?'COR EN SECCIÓ   ·   VE = ventricle esquerre':'MITRAL   ·   Vista des de l’aurícula esquerra'
 q('#ajuda').hidden=phase!==4||n!==0
 q('#ajuda').textContent=waiting?'En camí…':'Balletbó'
 guide.innerHTML=''
 valve.innerHTML=''
 if(open){
  if(n<2){
   q('#cap').textContent=n?'SEPARADOR   ·   OBERTURA CONTROLADA':'SEPARADOR   ·   COL·LOCACIÓ'
   hint.textContent='Arrossega el separador fins a la incisió central.'
   tip.textContent=n?'Fes una volta i quart. Si la tensió puja, atura’t.':'Agafa el punt groc i deixa’l dins el contorn verd.'
   placeTool()
  }else{
   q('#access').innerHTML=ring(361,179,44,gold)+'<text x="517" y="188">Mitral</text><path d="M407 179L488 182" class="fine"/>'
   hint.textContent='Toca la mitral entre l’aurícula i el ventricle esquerres.'
   tip.textContent='Identifica les cavitats i l’aparell subvalvular.'
  }
  return
 }
 if(remove){
  if(n<3)cutView()
  else liftView()
  return
 }
 if(!remove&&!n){
  hint.textContent='Demana la pròtesi mitral a la Balletbó.'
  tip.textContent='La referència superior és la vàlvula aòrtica.'
  return
 }
 const placed=n>=2,aligned=error()<=9
 guide.innerHTML=ring(300,202,88,mint)+dot(300,108,mint,11)
 valve.innerHTML=`<g transform="translate(${x} ${y}) scale(${placed?1:.64}) rotate(${angle})">
 <circle r="83" fill="url(#pit)" stroke="url(#steel)" stroke-width="16"/>
 <circle r="81" fill="none" stroke="#394953" stroke-width="6" stroke-dasharray="2 6"/>
 <g class="discs">
 <g><path d="M-68 -5A68 68 0 0 1 68 -5Z" fill="#304255" stroke="url(#steel)" stroke-width="4"/><path d="M-51 -20L-8 -54" stroke="#97adb5" stroke-width="5"/></g>
 <g><path d="M-68 5A68 68 0 0 0 68 5Z" fill="#304255" stroke="url(#steel)" stroke-width="4"/><path d="M10 55L47 20" stroke="#97adb5" stroke-width="5"/></g>
 </g>
 ${dot(83,0,aligned?mint:gold,12)}</g>`
 if(!placed){
  hint.textContent='Arrossega la pròtesi al centre de l’anell i deixa-la anar.'
  tip.textContent='Centrat · '+Math.round(dist(x,y))+' unitats de joc'
 }else if(n===2){
  hint.textContent='Gira la vora daurada fins a la marca verda. Deixa-la anar.'
  tip.textContent='Desviació '+Math.round(error())+'° · Tolerància del joc ±9°'
 }else anchors()
}
function point(e){let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [p.x,p.y]}
function miss(){
 if(performance.now()-last<380)return
 last=performance.now();cmd=1;hint.textContent='Fora de posició. Rectifica abans de continuar.'
}
function advance(){cmd=2;bad=false}
function stop(){drag=null;bad=false}
svg.onpointerdown=e=>{
 if(drag||cmd||checkTime>0)return
 const [a,b]=point(e)
 svg.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,a,b,angle:bearing(a,b),time:performance.now(),x,y}
 if(phase===2){
  if(n===2){if(dist(a,b,361,179)<60)advance();stop()}
  else if(n===0){
   if(Math.abs(a-toolX)>61||Math.abs(b-toolY)>130)stop()
   else{drag.x=toolX;drag.y=toolY}
  }else{
   const r=dist(a,b,494,202)
   if(locked||r<23||r>106)stop()
   else drag.angle=knob(a,b)
  }
 }else if(lineTask()){
  const [sx,sy]=strokeEnds()
  if(dist(a,b,sx,sy)>40){stop();miss();return}
  drag.amount=0
 }else if(phase===4&&n===0)stop()
 else if(phase===4&&n===2){
  if(dist(a,b)<44||dist(a,b)>128){stop();miss()}
 }else if(dist(a,b,x,y)>73)stop()
 else if(phase===3)paint()
}
svg.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const [a,b]=point(e),da=bearing(a,b),delta=wrap(da-drag.angle)
 if(phase===2){
  if(n===1){rotate(a,b);return}
  toolX=Math.min(536,Math.max(55,drag.x+a-drag.a))
  toolY=Math.min(260,Math.max(158,drag.y+b-drag.b))
  q('#sep21').setAttribute('transform','translate('+toolX+' '+toolY+')')
  return
 }else if(lineTask()){
  if(!follow(a,b))return
 }else if(phase===4&&n===2){
   const prev=error();angle=wrap(angle+delta)
   if(error()>prev+1)bad=true
   if(error()<prev||error()<=9)bad=false
 }else{
  x=Math.max(45,Math.min(550,drag.x+a-drag.a));y=Math.max(60,Math.min(339,drag.y+b-drag.b))
 }
 if(drag)drag.angle=da
 paint()
}
svg.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(phase===2){
  if(n===0){
   if(dist(toolX,toolY)<64){toolX=300;toolY=202;advance()}
   else{toolX=97;toolY=201}
  }
 }
 else if(lineTask()){
  if(!follow(...point(e)))return
  const end=strokeEnds().slice(2)
  if(drag.amount>.68&&dist(...point(e),...end)<36){
   if(phase===4&&n===6)checkTime=2.65
   else advance()
  }else{stop();paint();hint.textContent='Acaba el gest dins el cercle verd.';return}
 }
 else if(phase===3&&n===3){if(dist(x,y,86,294)<52)advance();else{x=300;y=202;miss()}}
 else if(phase===4&&n===1){if(dist(x,y)<24){x=300;y=202;advance()}else miss()}
 else if(phase===4&&n===2){if(error()<=9){angle=-90;advance()}else miss()}
 stop();paint()
}
svg.onpointercancel=()=>{
 stop()
 if(phase===2&&n===0){toolX=97;toolY=201}
 if(phase===3&&n===3){x=300;y=202}
 paint()
}
q('#ajuda').onpointerdown=()=>{if(!waiting){waiting=true;cmd=3;paint()}}
q('#pause27').onpointerdown=()=>{cmd=4;stop()}
for(const type of ['touchstart','touchmove','touchend','touchcancel'])window.addEventListener(type,e=>{if(document.getElementById("sutura")?.contains(e.target)||box.contains(e.target)||document.getElementById("via")?.contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false})
let previousTime=0
window.heartView=(p,step,s,stress,rate,ox,bp,low)=>{
 const stitch=window.sutureView?.(p===5&&s===3,step,p===5&&s!==0); if(p===5){box.hidden=true;stop();mode="";phase=0;cmd=0;return stitch??-1}
 const now=performance.now(),dt=Math.min(.09,(now-previousTime)/1000);previousTime=now
 if(s!==3||p<2||p>4){
  box.hidden=true;stop();cmd=0;mode=''
  if(p<2||p>4||s===0){phase=0;checkTime=0;waiting=false}
  return 0
 }
 const key=p+'-'+step
 if(key!==mode){
  if(phase!==p){
   stop()
   if(p===2){waiting=false;turn=load=0;locked=false;toolX=97;toolY=201}
   if(p===3){x=300;y=202;angle=0}
   if(p===4){x=86;y=291;angle=120;checkTime=0;waiting=false}
   const group=q(p===2?'#overview':'#detail')
   group.classList.remove('enter');group.getBoundingClientRect();group.classList.add('enter')
  }
  phase=p;n=step;mode=key;box.hidden=false;paint()
 }
 if(p===2&&step===1&&load>0){
  load=Math.max(0,load-dt*(locked?.64:drag?.19:.54))
  if(locked&&load<.32)locked=false
  tension()
 }
 if(p===4&&step===6&&checkTime>0){
  checkTime=Math.max(0,checkTime-dt)
  if(!checkTime)advance()
 }
 const out=q('output')
 out.textContent='FC   '+Math.round(rate)+' bpm\nSpO₂   '+Math.round(ox)+' %\nPA   '+Math.round(bp)+'/'+Math.round(low)+'\n'+(stress>45?'Sanz · Alerta':stress>29?'En descens':'Estable')+'\nSanz: '+Math.min(62,Math.floor(stress))+'/62'
 out.style.color=stress>45?'#ff8b79':stress>29?'#ffcf68':mint
 box.style.setProperty('--beat',60/rate+'s')
 const result=cmd||(bad?5:0);cmd=0;return result
}
})()

