(()=>{
const box=document.createElement('div')
box.id='cor';box.hidden=true
document.body.append(box)
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const polar=(a,r)=>[300+r*Math.cos(a*Math.PI/180),202+r*Math.sin(a*Math.PI/180)]
// Small bundles fan out to the free edge of each valve.
const thread=(x,y,j)=>seq(9,i=>{
 const end=j+3.1*(i-4)
 return '<path d="M'+(x+2*Math.sin(i))+' '+(y+i%3)+' Q'+(.54*x+.46*end+3*Math.sin(i))+' 211 '+end+' '+(188+Math.cos(i*.8)*4)+'"/>'
})
// Layered contours keep the smaller branches legible without SVG blur filters.
function vessel(d,width,venous=false){
 const shades=venous?['#252038','#394769','#6589a0','#b6d5dc']:['#4e1727','#942f3a','#d66054','#ffb18a']
 return '<g fill="none">'+[1.23,1,.69,.19].map((k,i)=>
  '<path d="'+d+'" stroke="'+shades[i]+'" stroke-width="'+width*k+'" opacity="'+[.43,1,1,.71][i]+'" transform="translate('+width*[.06,0,-.055,-.15][i]+' '+width*[.11,0,-.085,-.23][i]+')"/>').join('')+'</g>'
}
const vessels=[
 ['M307 125C304 92 299 55 345 54C384 53 393 81 396 119',31],
 ['M335 55Q333 40 325 31M352 53L354 29M370 61Q378 45 390 38',12],
 ['M209 129Q197 94 197 48',28,true],
 ['M258 163C244 105 273 78 312 85Q345 90 407 78',22,true],
 ['M382 127L450 103M389 143L454 135',15],
 ['M220 130L159 108',13],
]
const coronaries=[
 ['M287 108Q273 138 227 149T169 191Q161 219 188 249',5.5],
 ['M236 147Q218 156 206 148T176 146M171 187Q164 169 176 157M174 228Q171 250 210 272',2.4],
 ['M286 113C264 148 280 169 286 197C290 222 286 249 308 275S335 317 359 331',5.3],
 ['M284 131Q269 156 279 182C295 224 279 244 301 276S334 327 357 335',3.3,true],
 ['M285 184Q277 201 262 209M292 245Q281 258 270 261M313 282Q321 281 332 300M324 303Q314 306 303 303M337 318L355 319',1.8],
 ['M319 105Q361 77 400 119C421 143 420 166 429 190S428 252 411 288Q395 314 388 326',5.1],
 ['M326 101Q369 72 405 115T434 187C446 229 427 266 423 276',3.5,true],
 ['M414 143Q429 158 432 178M427 200Q416 211 418 225M415 277Q403 278 395 302M413 287Q414 299 404 307M392 322L372 337',2.35],
 ['M196 263Q228 302 284 309Q309 313 335 331',3.3,true],
 ['M231 289Q238 299 263 309M271 307L287 318M198 265L194 255',1.6]
]
const mitralRim=[
 ['M127 185C116 258 161 292 211 315C253 334 308 343 364 328S443 288 466 255',5.4],
 ['M125 204Q125 255 167 285Q252 351 367 333T472 242',3.1,true],
 ['M179 299Q188 300 192 286M220 320Q200 306 211 298M278 335Q263 324 263 310M373 325Q397 307 394 292M425 296Q423 279 442 264',2.15],
 ['M177 129Q217 82 256 84M352 81Q440 90 466 183',4,true],
 ['M183 131Q227 85 249 90M352 87Q419 93 451 166M420 120L437 125M225 96L240 97',2.45]
]
const network=paths=>paths.map(args=>vessel(...args)).join('')
box.innerHTML=`<style>
#cor{position:fixed;inset:0;display:grid;grid-template-columns:1fr clamp(132px,22vw,260px);background:#031019;color:#ecf8ff;font:600 clamp(12px,3.8vh,19px) system-ui;padding:env(safe-area-inset-top) max(6px,env(safe-area-inset-right)) env(safe-area-inset-bottom) max(6px,env(safe-area-inset-left));overflow:hidden}
#cor[hidden],#cor [hidden]{display:none!important}
#cor svg{width:100%;height:100%;position:absolute;inset:0;touch-action:none}
#cor article{position:relative;background:radial-gradient(ellipse,#482832,#031019 75%);overflow:hidden}
#cor aside{padding:2vh 1.4vw;display:flex;flex-direction:column;justify-content:space-between;background:#0b2433;border-radius:16px;gap:1vh}
#cor button{font:inherit;background:#153e50;color:white;border:0;border-radius:10px;padding:1vh 4px;min-height:36px;width:100%}
#cor #clue28{color:#ffdc95;border:1px solid #ffc86b85;background:#48391e66}
#cor #clue28[aria-expanded=true]{background:#ffdc95;color:#382c1e}
#cor #hint[data-answer=retry]{color:#ffbfab}
#cor #hint[data-answer=ok]{color:#74ffcb}
#cor #overview.found #leftValve28{stroke:#74ffcb;stroke-width:4}
#cor #ajuda{padding-left:32px;background: no-repeat 4px center/30px auto url(Balletbo.png) #65edd2;color:#012735}
#cor output{color:#65edd2;font-size:1em;line-height:1.26;white-space:pre-line;font-variant-numeric:tabular-nums}
#cor #hint{position:absolute;bottom:0;left:0;right:0;background:#061521ec;padding:1.4vh 5px;text-align:center;pointer-events:none;color:#fff4c6}
#cor #cap{position:absolute;top:0;left:0;right:0;font-size:.88em;color:#81ecd9;text-align:center;padding:1vh;pointer-events:none;background:#031019ab}
#cor text{font:600 14px system-ui;fill:#edfaff;stroke:#0b1721;paint-order:stroke;stroke-width:3px;stroke-linejoin:round;text-anchor:middle}
#cor path{stroke-linecap:round;stroke-linejoin:round}
#cor .fine{stroke:#99c9ce;stroke-width:1;fill:none}
#cor .beat,#cor .roots{will-change:transform}
#cor .flow>g{transform-box:fill-box;transform-origin:center}
#cor .enter{transform-origin:center;animation:in27 .55s ease-out}
@keyframes in27{from{transform:scale(.62);opacity:.2}}
#cor #tip27{font-size:.87em;color:#bbd9e8;line-height:1.3}
@media(max-height:300px){#cor aside{padding:3px 6px;gap:2px}#cor output{line-height:1.16}#cor button{min-height:31px}#cor #tip27{line-height:1.1}}
#turn{z-index:10}
</style>
<article><svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="muscle" cx=".35" cy=".29" r=".75" fx=".31" fy=".18">
 <stop stop-color="#f8b89e"/><stop offset=".23" stop-color="#e68470"/><stop offset=".51" stop-color="#b74449"/><stop offset=".83" stop-color="#7e293a"/><stop offset=".96" stop-color="#451b30"/><stop offset="1" stop-color="#2a1526"/>
</radialGradient>
<radialGradient id="pit" cx=".51" cy=".4" r=".61"><stop stop-color="#200e20"/><stop offset=".48" stop-color="#451627"/><stop offset=".76" stop-color="#742436"/><stop offset=".92" stop-color="#b35450"/><stop offset="1" stop-color="#e5977b"/></radialGradient>
<radialGradient id="cusp" cx=".47" cy=".48" r=".57"><stop stop-color="#ffdfb6"/><stop offset=".36" stop-color="#efb598"/><stop offset=".69" stop-color="#cb7e69"/><stop offset=".95" stop-color="#8f4241"/><stop offset="1" stop-color="#5a2131"/></radialGradient>
<radialGradient id="lamp28" cx=".43" cy=".38" r=".61">
 <stop stop-color="#fff5da" stop-opacity=".17"/><stop offset=".54" stop-color="#dfefff" stop-opacity=".04"/>
 <stop offset=".79" stop-color="#05142a" stop-opacity=".12"/><stop offset="1" stop-color="#020e18" stop-opacity=".68"/>
</radialGradient>
<radialGradient id="drape28" cx=".46" cy=".42" r=".63">
 <stop stop-color="#479e9d"/><stop offset=".57" stop-color="#1b6976"/><stop offset="1" stop-color="#083141"/>
</radialGradient>
<pattern id="weave28" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
 <path d="M0 1H6M1 0V6" fill="none" stroke="#abd3ce" stroke-width=".7" opacity=".14"/>
 <path d="M0 4H6M4 0V6" fill="none" stroke="#001928" stroke-width=".9" opacity=".17"/>
</pattern>
<linearGradient id="blade28" x2="1" y2=".1">
 <stop stop-color="#273c4d"/><stop offset=".17" stop-color="#81a6b3"/><stop offset=".25" stop-color="#effaff"/>
 <stop offset=".44" stop-color="#95abba"/><stop offset=".68" stop-color="#526777"/><stop offset=".9" stop-color="#c1dfe9"/><stop offset="1" stop-color="#425766"/>
</linearGradient>
<radialGradient id="thorax"><stop stop-color="#0b0914"/><stop offset=".64" stop-color="#21101d"/><stop offset=".79" stop-color="#4f2636"/><stop offset=".87" stop-color="#301925"/><stop offset="1" stop-color="#080f1c"/></radialGradient>
<radialGradient id="shadow27"><stop stop-color="#08030e"/><stop offset=".72" stop-color="#0d0512" stop-opacity=".87"/><stop offset="1" stop-color="#0d0512" stop-opacity="0"/></radialGradient>
<linearGradient id="depth27" x2="0" y2="1"><stop stop-color="#ffe2c8" stop-opacity=".45"/><stop offset=".4" stop-color="#f7c7ae" stop-opacity="0"/><stop offset=".8" stop-color="#320e22" stop-opacity=".26"/><stop offset="1" stop-color="#210c21" stop-opacity=".63"/></linearGradient>
<linearGradient id="papillary" x2="1" y2=".22"><stop stop-color="#672338"/><stop offset=".32" stop-color="#cd6c61"/><stop offset=".43" stop-color="#efa98b"/><stop offset=".7" stop-color="#a3494a"/><stop offset="1" stop-color="#621d30"/></linearGradient>
<linearGradient id="steel" x2=".8" y2=".8"><stop stop-color="#536476"/><stop offset=".32" stop-color="#faffff"/><stop offset=".56" stop-color="#7692a7"/><stop offset=".8" stop-color="#d9ebf7"/><stop offset="1" stop-color="#516070"/></linearGradient>
<pattern id="grain" width="32" height="32" patternUnits="userSpaceOnUse">${seq(60,i=>'<circle cx="'+i*7.7%32+'" cy="'+i*i*3.1%32+'" r=".65" fill="#ffe2c4" opacity=".19"/>')}</pattern>
<path id="organ" d="M277 100C238 49 155 79 160 147C137 206 163 271 231 302C270 320 297 318 336 341C373 363 397 354 420 313C446 265 457 196 424 149C418 98 367 70 320 94Q301 106 277 100Z"/>
<path id="anterior" d="M181 203Q204 92 299 111Q401 93 419 201Q369 181 334 207Q301 230 265 206Q224 181 181 203Z"/>
<path id="post" d="M181 203Q206 182 258 211Q297 240 343 211Q387 181 419 201Q432 262 366 278Q304 323 238 282Q176 259 181 203Z"/>
<clipPath id="wall27"><use href="#organ"/></clipPath>
<clipPath id="ring27"><path d="M111 210C104 114 193 57 275 66Q310 79 356 65C452 77 518 160 478 254C446 333 340 369 227 340C142 316 115 264 111 210Z"/></clipPath>
<pattern id="fibres27" width="57" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)">
 ${seq(14,i=>'<path d="M0 '+i*3+'q13 '+(i%5-3)+' 28 0t29 0" fill="none" stroke="'+(i%3?'#ffc9a7':'#421327')+'" stroke-width="'+(.45+i%3*.38)+'" opacity=".14"/>')}
</pattern>
</defs>
<!-- Quiet intercostal shadows behind the pericardium. -->
<g aria-hidden="true">
 <ellipse cx="300" cy="205" rx="298" ry="237" fill="url(#thorax)"/>
 ${[-1,1].map(side=>'<g transform="translate(300 0) scale('+side+' 1)" fill="none" opacity=".4">'+seq(6,i=>'<path d="M148 '+(49+i*51)+' q56 -10 102 30" stroke="#99605d" stroke-width="16" opacity=".4"/><path d="M150 '+(45+i*51)+' q56 -10 102 30" stroke="#ebbf9f" stroke-width="3" opacity=".29"/>')+'</g>').join('')}
 <ellipse cx="300" cy="216" rx="238" ry="190" fill="url(#shadow27)"/>
</g>
<rect width="600" height="400" fill="url(#lamp28)"/>
<g id="overview" class="enter">
<g class="roots">${network(vessels)}</g>
<g class="beat">
<use href="#organ" fill="#100815" opacity=".57" transform="translate(5 10)"/>
<use href="#organ" fill="url(#muscle)" stroke="#d07c6d" stroke-width="1.5"/>
<g clip-path="url(#wall27)">
 <use href="#organ" fill="url(#fibres27)"/>
 <use href="#organ" fill="url(#grain)" opacity=".55"/>
 <path d="M168 151Q157 81 231 80M335 92Q388 76 412 130" fill="none" stroke="#ffe0bd" stroke-width="4" opacity=".45"/>
 ${network(coronaries)}
 <use href="#organ" fill="url(#depth27)" opacity=".52"/>
</g>
<path fill="url(#pit)" d="M188 157Q172 82 242 103Q278 115 264 163L237 189L201 183Z M325 163Q307 98 363 101Q421 106 407 162L382 181L335 179Z M182 188Q154 254 271 296Q304 315 342 317Q282 263 277 187L225 197Z M308 188C299 246 357 320 379 313Q411 261 405 187L351 201Z"/>
<g fill="none" stroke="#cf7363" stroke-width="3" opacity=".65">${seq(13,i=>'<path d="M'+(186+i*5)+' '+(221+i*5)+' q18 3 35 25M'+(362+i*3)+' '+(304-i*6)+' q22 -23 7 -39"/>')}</g>
<g fill="url(#papillary)" stroke="#d87d68" stroke-width="1.5"><path d="M330 275Q309 220 335 230L363 300ZM386 297L383 236Q408 205 404 266Z M219 266L213 231Q225 214 244 275Z M266 280L251 226Q267 210 284 286Z"/></g>
<g stroke="#ffe3c3" stroke-width="1.06" fill="none" opacity=".8">${thread(331,232,341)+thread(391,235,381)+thread(220,232,213)+thread(261,230,252)}</g>
<path d="M186 176Q219 224 269 169M316 167Q362 237 410 166" stroke="#230e1d" stroke-width="10" opacity=".5" fill="none"/>
<g fill="url(#cusp)" stroke="#ffd0ad" stroke-width="2"><path d="M184 171Q208 166 221 198L236 182L253 199L272 160Q225 180 184 171Z"/><path id="leftValve28" d="M310 159Q330 150 359 191Q389 153 413 162L383 196L360 192L334 202Z"/></g>
<g fill="none" stroke="#fff2cd" stroke-width="2.4" opacity=".65">
 <path d="M194 176Q208 176 219 190M248 188L262 170M319 162Q333 165 345 180M375 181Q389 168 402 166"/>
 <path d="M190 144C186 112 209 95 234 103M329 136Q329 107 358 103M161 196Q152 239 202 268M429 253Q418 298 402 312" opacity=".52"/>
</g>
<path d="M294 163C280 219 307 282 354 313" fill="none" stroke="#ffc2a3" opacity=".32" stroke-width="5"/>
</g>
<g id="labels28" display="none">
<g class="fine"><path d="M139 119H183L214 133M135 211H176L218 190M146 286L233 260M455 142L371 131M452 253L379 237M447 309L391 266M302 329L314 279M439 54L375 68M148 60L196 65"/></g>
<text x="81" y="115">Aurícula dreta</text><text x="73" y="207">Tricúspide</text><text x="81" y="282">Ventricle dret</text>
<text x="514" y="138">Aurícula esquerra</text><text x="516" y="249">Cordes tendinoses</text><text x="516" y="305">Múscul papil·lar</text>
<text x="465" y="50">Aorta</text><text x="86" y="56">Vena cava superior</text>
<text x="354" y="283">VE</text><text x="300" y="343">Septe interventricular</text>
</g>
<g id="access"></g></g>
<g id="detail">
<g class="beat">
<g clip-path="url(#ring27)">
 <rect x="95" y="52" width="410" height="310" fill="url(#muscle)"/>
 <rect x="95" y="52" width="410" height="310" fill="url(#fibres27)"/>
 ${seq(25,i=>'<path d="M'+(167-i*2.7)+' 179C'+(128-i*1.15)+' 317 360 '+(366+i*2.8)+' '+(426+i*3.1)+' 223" fill="none" stroke="'+(i%2?'#ffcdaf':'#41142a')+'" stroke-width="'+(1+i%4)+'" opacity=".16" transform="rotate('+(i%5-2)+' 300 205)"/>')}
 ${network(mitralRim)}
 <rect x="95" y="52" width="410" height="310" fill="url(#grain)" opacity=".52"/>
 <rect x="95" y="52" width="410" height="310" fill="url(#depth27)" opacity=".67"/>
 <ellipse cx="305" cy="212" rx="156" ry="120" fill="url(#shadow27)"/>
</g>
<ellipse cx="145" cy="139" rx="24" ry="37" fill="url(#pit)" transform="rotate(32 145 139)"/>
<circle cx="300" cy="73" r="44" fill="url(#pit)" stroke="#c67668" stroke-width="6"/>
${seq(3,i=>'<path d="M300 73Q273 64 269 55Q299 24 331 55Q314 61 300 73" fill="url(#cusp)" stroke="#fac39e" transform="rotate('+i*120+' 300 73)"/>')}
<path d="M181 203Q191 99 300 107Q416 100 419 201Q425 292 300 299Q172 287 181 203" fill="url(#pit)" stroke="#edaf89" stroke-width="10"/>
<path d="M186 211C195 304 378 341 418 224" fill="none" stroke="#f7b39a" stroke-width="3" opacity=".53"/>
<g id="leaflets"><use href="#anterior" fill="url(#cusp)"/><use href="#post" fill="url(#cusp)"/>
<use href="#anterior" fill="url(#grain)"/><use href="#post" fill="url(#grain)"/>
${seq(42,i=>'<path d="M'+(199+i*4.9)+' '+(180-64*Math.sin(i/41*Math.PI)**.45)+' Q'+(225+i*3.6)+' 160 '+(207+i*4.5)+' '+(191+24*Math.sin(i/41*Math.PI)**4)+'" fill="none" opacity=".19" stroke="#fff1d2"/>')}
<use href="#post" fill="url(#depth27)"/>
<path d="M181 203Q216 182 263 207T340 207Q384 181 419 201" fill="none" stroke="#602333" stroke-width="3"/>
<path d="M187 198Q219 181 263 204T340 204Q384 179 414 198" fill="none" stroke="#ffe7bc" stroke-width="2"/>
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
<div id="cap"></div><div id="hint" role="status"></div></article>
<aside><div id="phase27"></div><output></output><div id="tip27"></div><button id="clue28" hidden aria-expanded="false" aria-controls="labels28 tip27">Pista</button><button id="ajuda">Balletbó</button><button id="pause27">Pausa</button></aside>`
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
 <radialGradient id="tela" cx=".45" cy=".37" r=".64"><stop stop-color="#f8c7a2"/><stop offset=".53" stop-color="#e4a481"/><stop offset=".84" stop-color="#af6456"/><stop offset="1" stop-color="#643439"/></radialGradient>
 <linearGradient id="rail"><stop stop-color="#456070"/><stop offset=".37" stop-color="#f6fcff"/><stop offset=".68" stop-color="#97b1c0"/><stop offset="1" stop-color="#465863"/></linearGradient>
 <mask id="camp21" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="400"><rect width="600" height="400" fill="white"/><path id="hole21" d="${opening}"/></mask>
 </defs>
 <g mask="url(#camp21)">
 <rect width="600" height="400" fill="url(#drape28)"/>
 ${[-1,1].map(side=>`<g transform="translate(300 0) scale(${side} 1)">
  <path d="M-310 2L-110 87Q-182 77 -310 42ZM-306 255Q-244 238 -151 175L-306 289ZM-310 383L-165 290Q-224 341 -262 410Z" fill="#041e34" opacity=".27"/>
  <path d="M-310 42Q-206 68 -145 81L-305 68ZM-310 298Q-256 269 -196 210L-306 330Z" fill="#a2e8de" opacity=".1"/>
 </g>`).join('')}
 <rect width="600" height="400" fill="url(#weave28)"/>
 <rect x="103" y="-6" width="394" height="412" rx="143" fill="none" stroke="#0a3444" stroke-width="7" opacity=".78"/>
 <rect x="103" y="-6" width="394" height="412" rx="143" fill="none" stroke="#80c9c3" stroke-width="1.5" stroke-dasharray="4 4"/>

 <rect x="114" y="5" width="372" height="390" rx="131" fill="url(#tela)" stroke="#28858c" stroke-width="14"/>
 <rect x="114" y="5" width="372" height="390" rx="131" fill="url(#grain)"/>
 <rect width="600" height="400" fill="url(#lamp28)"/>
 <use href="#hole21" fill="none" stroke="#77323b" stroke-width="43" opacity=".17"/>
 <use href="#hole21" fill="none" stroke="#8d3737" stroke-width="28" opacity=".72"/>
 <use href="#hole21" fill="none" stroke="#ef9a78" stroke-width="17"/>
 <use href="#hole21" fill="none" stroke="#591928" stroke-width="10"/>
 </g>
 ${placement?'<rect x="260" y="93" width="80" height="222" rx="31" fill="#40e7cf22" stroke="#88fff0" stroke-dasharray="9 7" stroke-width="4"/><path d="M167 200H235l-18 -16M235 200l-18 16" stroke="#fff" fill="none" stroke-width="6"/>':''}
 <g id="sep21" transform="translate(${toolX} ${toolY})">
 <use href="#rack21" transform="translate(4 7)" opacity=".34" style="filter:brightness(.15)"/>
 <rect id="rack21" x="${-sep-10}" y="-132" width="${2*sep+34}" height="19" rx="4" fill="url(#steel)" stroke="#233d4d" stroke-width="3"/>
 <path id="teeth21" d="M${-sep} -118h${sep*2}" stroke="#3b5567" stroke-width="6" stroke-dasharray="2 5"/>
 ${[-1,1].map(d=>`<g id="blade${d}" transform="translate(${d*sep} 0)">
 <rect x="-12" y="-128" width="30" height="236" rx="10" fill="#180c1b" opacity=".28"/>
 <rect x="-10" y="-132" width="20" height="230" rx="8" fill="url(#blade28)" stroke="#344355" stroke-width="2"/>
 <path d="M-6 -125V90" stroke="#faffff" opacity=".72"/>
 <rect x="-13" y="-132" width="26" height="20" rx="4" fill="url(#steel)" stroke="#273745" stroke-width="2"/>
 <path d="M-7 -122H7" stroke="#314552" stroke-width="3"/>
 ${[-75,0,75].map(y=>`<g transform="translate(0 ${y})">
  <g transform="scale(${d} 1)">
   <path d="M-4 -14L-25 -10Q-31 -8 -31 0T-25 12L-4 17Z" fill="#1c1323" opacity=".5" transform="translate(0 5)"/>
   <path d="M-4 -16L-25 -13Q-30 -12 -30 0T-25 13L-4 16Z" fill="url(#blade28)" stroke="#243e52" stroke-width="1.5"/>
   <path d="M-26 -9Q-29 0 -26 9" fill="none" stroke="#e8ffff" stroke-width="2"/>
  </g>
  <rect x="-14" y="-17" width="28" height="34" rx="6" stroke="#465b6c" stroke-width="2" fill="url(#steel)"/>
  <circle r="8" fill="#243745"/><circle r="6.5" fill="url(#blade28)"/>
  <path d="M-4 2L4 -2" stroke="#233945" stroke-width="2.5"/>
 </g>`).join('')}</g>`).join('')}
 ${placement?ring(0,0,40,gold)+dot(0,0,gold,16):''}
 </g>
 ${placement?'':`<path id="shaft21" d="M${right} 80H494V155" stroke="url(#steel)" stroke-width="15" fill="none"/>
 <circle cx="498" cy="209" r="91" fill="#02111d" opacity=".56"/>
 <circle cx="494" cy="202" r="91" fill="url(#blade28)"/>
 <circle cx="494" cy="202" r="87" fill="#041a29" stroke="#7798a9" stroke-width="3"/>
 <circle cx="494" cy="202" r="78" fill="none" stroke="#284553" stroke-width="7"/>
 <circle cx="494" cy="202" r="69" fill="none" stroke="#84b3be" stroke-width="4" stroke-dasharray="1 9.84"/>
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
 if(Math.floor(turn/30)!==Math.floor((turn+diff)/30))window.so27?.ratchet()
 turn=Math.min(450,turn+diff)
 showTurn()
 if(turn>=449){turn=450;stop();advance()}
}

const cuts=[[214,159],[382,166],[300,278]]
let mark=0,checking=0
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
function lineTask(){return phase===3&&n<3}
function strokeEnds(){
 const [a,b]=cuts[n]
 return [a-54,b,a+54,b]
}
function follow(a,b){
 const [sx,sy,ex,ey]=strokeEnds(),dx=ex-sx,dy=ey-sy
 const t=Math.max(0,Math.min(1,((a-sx)*dx+(b-sy)*dy)/(dx*dx+dy*dy)))
 if(dist(a,b,sx+t*dx,sy+t*dy)>46){stop();paint();miss();return false}
 drag.amount=t
 return true
}

const clue=q('#clue28'),overview=q('#overview')
let assisted=false,confirmed=0
function identify(){
 q('#labels28').setAttribute('display',assisted?'inline':'none')
 clue.setAttribute('aria-expanded',String(assisted))
 clue.textContent=assisted?'Amaga la pista':'Pista'
 q('#cap').textContent=assisted?'COR EN SECCIÓ   ·   VE = ventricle esquerre':'COR EN SECCIÓ'
 tip.textContent=assisted?'Comunica l’aurícula esquerra amb el ventricle esquerre.':'Sanz · On operem, Pradillos?'
 hint.dataset.answer=confirmed?'ok':''
 hint.textContent=confirmed?'✓ Mitral identificada, Pradillos!':'Toca la vàlvula mitral.'
 overview.classList.toggle('found',confirmed>0)
}
function toggleClue(){
 if(phase!==2||n!==2||confirmed||cmd)return
 assisted=!assisted
 identify()
}
clue.onpointerdown=toggleClue
clue.onclick=e=>{if(e.detail===0)toggleClue()}

function chooseValve(e){
 // Hit-test in the contracting heart's coordinates, with finger padding.
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(section.getScreenCTM().inverse())
 const near=(cx,cy,rx,ry)=>Math.hypot((pt.x-cx)/rx,(pt.y-cy)/ry)<=1
 if(near(361,180,63,38)){
  confirmed=.62
  identify()
  return
 }
 // No stress command for an anatomy retry.
 hint.dataset.answer='retry'
 hint.textContent=near(228,180,54,34)?'És la tricúspide. Torna-ho a provar.':'Aquí no és. Torna a buscar la mitral.'
}

function paint(){
 const open=phase===2,remove=phase===3
 overview.style.display=open?'':'none'
 clue.hidden=!(open&&n===2)
 if(clue.hidden){
  assisted=false;confirmed=0
  overview.classList.remove('found')
  q('#labels28').setAttribute('display','none')
  hint.dataset.answer=''
 }
 q('#detail').style.display=open?'none':''
 q('#leaflets').style.display=remove&&n<3?'':'none'
 q('#phase27').textContent=open?'03 · Accés':remove?'04 · Extracció':'05 · Implantació'
 if(!open)q('#cap').textContent='MITRAL   ·   Vista des de l’aurícula esquerra'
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
   q('#access').replaceChildren()
   identify()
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
 }else if(checking>0){
  guide.innerHTML=ring(300,202,99,mint)
  q('#cap').textContent='DRA. SANZ   ·   COMPROVACIÓ FINAL'
  hint.textContent='La pròtesi s’obre i es tanca amb cada batec.'
  tip.textContent='Pròtesi fixada. Ritme estable.'
  valve.querySelector('.discs').classList.add('flow')
 }else{
  guide.innerHTML+=`<circle cx="300" cy="202" r="100" fill="none" stroke="${mint}" stroke-width="7" stroke-dasharray="${mark*628} 640" transform="rotate(-90 300 202)"/>`
  valve.innerHTML+='<text x="300" y="207">FIXA</text>'
  hint.textContent='Mantén premut el centre fins que es tanqui el cercle.'
  tip.textContent='Pròtesi centrada i orientada · '+Math.round(mark*100)+'%'
 }
}
function point(e){let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [p.x,p.y]}
function miss(){
 if(performance.now()-last<380)return
 last=performance.now();cmd=1;hint.textContent='Fora de posició. Rectifica abans de continuar.'
}
function advance(){cmd=2;bad=false}
function stop(){drag=null;bad=false}
svg.onpointerdown=e=>{
 if(drag||cmd||checking>0||confirmed>0)return
 const [a,b]=point(e)
 svg.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,a,b,angle:bearing(a,b),time:performance.now(),x,y}
 if(phase===2){
  if(n===2){stop();chooseValve(e)}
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
 }else if(phase===4&&n>=3){
  if(dist(a,b)>69)stop()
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
 }else if(phase===4&&n>=3){
  if(dist(a,b)>78)stop()
  return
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
   if(dist(toolX,toolY)<64){toolX=300;toolY=202;window.so27?.place();advance()}
   else{toolX=97;toolY=201}
  }
 }
 else if(lineTask()){
  if(!follow(...point(e)))return
  const end=strokeEnds().slice(2)
  if(drag.amount>.68&&dist(...point(e),...end)<36){
   window.so27?.snip();advance()
  }else{stop();paint();hint.textContent='Acaba el gest dins el cercle verd.';return}
 }
 else if(phase===3&&n===3){if(dist(x,y,86,294)<52)advance();else{x=300;y=202;miss()}}
 else if(phase===4&&n===1){if(dist(x,y)<24){x=300;y=202;window.so27?.place();advance()}else miss()}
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
for(const type of ['touchstart','touchmove','touchend','touchcancel'])window.addEventListener(type,e=>{if(document.getElementById("sutura")?.contains(e.target)||box.contains(e.target)||document.getElementById("via")?.contains(e.target)){e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}},{capture:true,passive:false})
// Integrate phase so changes in the monitor rate never restart a contraction.
let previousTime=0,cycle=0
const roots=q('.roots'),section=q('#overview .beat'),closeup=q('#detail .beat')
function pulse(dt,rate){
 const before=cycle
 cycle=(cycle+dt*(rate>0?rate:72)/60)%1
 const crossed=t=>before<=t&&cycle>t || (cycle<before&&(t>=before||t<cycle))
 if((phase!==2||n>=2)&&crossed(.075))window.so27?.pulse(rate)
 const ramp=(a,b)=>{
  const t=Math.max(0,Math.min(1,(cycle-a)/(b-a)))
  return t*t*(3-2*t)
 }
 const systole=ramp(.09,.34)-ramp(.38,.72)
 const atria=ramp(0,.08)-ramp(.09,.26)
 const recoil=ramp(.62,.77)-ramp(.77,1)
 const twist=systole-.14*recoil
 if(phase===2){
  roots.setAttribute('transform','translate(0 '+(2.4*atria+1.6*systole)+')')
  section.setAttribute('transform','translate(300 148) rotate('+(-1.3*twist)+') scale('+(1-.032*twist+.008*atria)+' '+(1-.053*twist-.009*atria)+') translate(-300 -148)')
 }else{
  closeup.setAttribute('transform','translate(300 202) rotate('+(-.58*twist)+') scale('+(1-.015*twist)+' '+(1-.024*twist+.006*atria)+') translate(-300 -202)')
  if(checking>0){
   if(crossed(.11))window.so27?.valve(true)
   if(crossed(.52))window.so27?.valve(false)
   const closed=ramp(.03,.11)-ramp(.42,.52)
   for(const disc of valve.querySelectorAll('.flow>g'))disc.style.transform='scaleY('+(.16+.84*closed)+')'
  }
 }
}

window.heartView=(p,step,s,stress,rate,ox,bp,low)=>{
 const stitch=window.sutureView?.(p===5&&s===3,step,p===5&&s!==0); if(p===5){box.hidden=true;stop();mode="";phase=0;cmd=0;return stitch??-1}
 const now=performance.now(),dt=Math.min(.09,(now-previousTime)/1000);previousTime=now
 if(s!==3||p<2||p>4){
  box.hidden=true;stop();cmd=0;mode=''
  if(p<2||p>4||s===0){phase=0;mark=checking=0;waiting=false}
  return 0
 }
 const key=p+'-'+step
 if(key!==mode){
  if(phase!==p){
   stop()
   if(p===2){assisted=false;confirmed=0;waiting=false;turn=load=0;locked=false;toolX=97;toolY=201}
   if(p===3){x=300;y=202;angle=0}
   if(p===4){x=86;y=291;angle=120;mark=checking=0;waiting=false}
   const group=q(p===2?'#overview':'#detail')
   group.classList.remove('enter');group.getBoundingClientRect();group.classList.add('enter')
  }
  phase=p;n=step;mode=key;box.hidden=false;paint()
 }
 if(p===2&&step===2&&confirmed>0){
  confirmed=Math.max(0,confirmed-dt)
  if(!confirmed)advance()
 }
 if(p===2&&step===1&&load>0){
  load=Math.max(0,load-dt*(locked?.64:drag?.19:.54))
  if(locked&&load<.32)locked=false
  tension()
 }
 if(p===4&&step===6&&checking>0){
  checking=Math.max(0,checking-dt)
  if(!checking)advance()
 }else if(p===4&&step>=3&&drag){
  mark=Math.min(1,mark+dt*.56)
  if(mark>=(step-2)/4){
   if(step===6){stop();checking=2.65}
   else advance()
  }
  paint()
 }
 const out=q('output')
 out.textContent='FC   '+Math.round(rate)+' bpm\nSpO₂   '+Math.round(ox)+' %\nPA   '+Math.round(bp)+'/'+Math.round(low)+'\n'+(stress>45?'Sanz · Alerta':stress>29?'En descens':'Estable')
 // Once Sanz has intervened, the risk counter stays at zero and is no longer relevant.
 if(stress>0)out.textContent+='\nSanz: '+Math.min(62,Math.floor(stress))+'/62'
 out.style.color=stress>45?'#ff8b79':stress>29?'#ffcf68':mint
 pulse(dt,rate)
 const result=cmd||(bad?5:0);cmd=0;return result
}
})()

