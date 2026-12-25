(()=>{
// Year of the sitting and version 0 question number. Preserve Spanish wording and option order.
const questions=[
 {
  year:2015,id:57,key:3,
  source:'https://mirial.es/images/examen-mir/Examen%20MIR%202014/Examen%20MIR%202014.pdf#page=11',
  stem:'¿Cuál es la etiología más frecuente de la estenosis aórtica en el adulto?',
  options:['Reumática.','Congénita.','Degenerativa o calcificada.','Post endocarditis.','Isquémica.'],
  hint:'L’edat és la clau. Què passa amb la mobilitat dels vels de la vàlvula al llarg dels anys?',
  why:'En adults grans, el calci s’acumula als vels aòrtics, els torna rígids i en limita l’obertura. Una vàlvula bicúspide congènita sol donar estenosi a una edat més jove.'
 },
 {
  year:2008,id:36,key:4,
  source:'https://simeg.org/mir/Exa-Respuestas/Cuaderno-2007-08.pdf#page=6',
  stem:'¿Cuál es el tumor benigno cardiaco más frecuente en adultos?:',
  options:['Rabdomioma.','Lipoma.','Fibroma.','Mixoma.','Hemangioma.'],
  hint:'Imagina una massa mòbil unida al septe interauricular que pot obstruir la mitral quan el pacient canvia de postura.',
  why:'El mixoma és el tumor cardíac primari benigne més freqüent en adults. Sovint neix al septe de l’aurícula esquerra, prop de la fossa oval. En infants, en canvi, predomina el rabdomioma.'
 },
 {
  year:2010,id:48,key:3,
  source:'https://desgloses.com/examenes/mir_2009.pdf#page=8',
  stem:'¿Cuál de las siguientes entidades produce una miocardiopatía restrictiva?:',
  options:['Alcoholismo.','Tratamiento antineoplásico con adriamicina.','Amiloidosis.','Feocromocitoma.','Ataxia de Friedreich.'],
  hint:'Pensa en una paret ventricular gruixuda a l’eco amb voltatges baixos a l’ECG. Què es pot dipositar entre els miòcits?',
  why:'Els dipòsits extracel·lulars d’amiloide fan rígid el miocardi i dificulten l’ompliment diastòlic. L’alcohol i l’adriamicina s’associen més aviat a una miocardiopatia dilatada.'
 },
 {
  year:2002,id:43,key:4,
  source:'https://studylib.net/doc/29019931/cardiologia-ordenadas-por-temas--hasta-2025-',
  stem:'¿Cuál de los siguientes fármacos NO ha demostrado disminuir la mortalidad en la insuficiencia cardiaca?',
  options:['Espironolactona.','Metoprolol.','Enalapril.','Digoxina.','Carvedilol.'],
  hint:'Quin d’aquests fàrmacs inhibeix la bomba de sodi i potassi i augmenta la força de contracció?',
  why:'A l’assaig DIG, la digoxina va reduir els ingressos per empitjorament de la insuficiència cardíaca, però la mortalitat global va ser similar a la del grup placebo.'
 },
 {
  year:2008,id:33,key:5,
  source:'https://desgloses.com/examenes/mir_2007.pdf#page=6',
  stem:'¿En cuál de estas posibles causas desencadenantes de Insuficiencia Cardiaca NO existe incremento del gasto cardiaco?:',
  options:['Tirotoxicosis.','Embarazo.','Anemia.','Fiebre.','Taquiarritmia.'],
  hint:'Si la diàstole s’escurça molt, com canvia el volum de sang expulsat en cada batec?',
  why:'En una taquiarítmia ràpida, el ventricle té poc temps per omplir-se. El volum sistòlic pot caure prou per reduir la despesa cardíaca. Les altres quatre situacions poden augmentar-la.'
 }
]
const panel=document.createElement('div')
panel.id='mir'
panel.hidden=true
panel.setAttribute('role','dialog')
panel.setAttribute('aria-modal','true')
panel.setAttribute('aria-label','Cardiologia MIR')
panel.innerHTML=`<style>
#mir{position:absolute;inset:0;z-index:20;background:radial-gradient(ellipse at 2% 110%,#0a4951,transparent 65%),#06192c;color:#f5fbff;padding:var(--marges);font:500 clamp(14px,4.2dvh,21px)/1.32 system-ui;display:grid;place-items:center;overflow:hidden}
#mir[hidden],#mir [hidden]{display:none!important}
#mir,#mir *{touch-action:pan-y}
#mir .room{width:min(100%,1150px);height:min(100%,660px);min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);gap:clamp(6px,2dvh,20px);padding:clamp(4px,1.8dvh,20px) clamp(6px,2vw,32px)}
#mir header,#mir .status,#mir .progress,#mir .label,#mir button{display:flex;align-items:center}
#mir header{gap:1em;padding-bottom:clamp(4px,1.6dvh,14px);border-bottom:1px solid #90cbd638;justify-content:space-between;font-size:.95em}
#mir .label{gap:.55em;font-weight:760}
#mir .label svg{width:2.1em;color:#69f2ce}
#mir .status{gap:.7em;color:#c0e0ea;font-variant-numeric:tabular-nums}
#mir .progress{gap:.28em}
#mir .progress i{height:.38em;width:clamp(12px,2.4vw,36px);border-radius:1em;background:#2c4a60}
#mir .progress .current{background:white}
#mir .progress .hit{background:#62f2b1}
#mir .progress .miss{background:#ff958a}
#mir .cols{display:grid;grid-template-columns:1.04fr 1fr;grid-template-rows:minmax(0,1fr);gap:3vw;min-height:0}
#mir .copy{display:flex;flex-direction:column;min-height:0;gap:6px;justify-content:space-between}
#mir .content,#mir .answers{overflow-y:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:thin;scrollbar-color:#498a91 transparent}
#mir .content{padding:.15em .4em .25em 0;outline:0}
#mir .ref{font-weight:740;font-size:.85em;color:#8ce4df;letter-spacing:.045em}
#mir h2{color:#fff;font-size:clamp(16px,min(2.6vw,5.1dvh),31px);line-height:1.23;margin:.42em 0 0;font-weight:680;letter-spacing:-.012em}
#mir button{font:inherit;text-align:left;gap:.65em;cursor:pointer;border-radius:12px;padding:.4em .8em;border:1px solid #35566a;background:#103047;color:inherit;min-height:40px;-webkit-tap-highlight-color:transparent}
#mir button:focus-visible{outline:2px solid white;outline-offset:-3px}
#mir button:active:not(:disabled){background:#20546a}
#mir .answers{display:grid;grid-auto-rows:minmax(min-content,1fr);gap:clamp(4px,1.6dvh,12px);align-content:stretch}
#mir .answers button{font-weight:590;line-height:1.15}
#mir .number{display:grid;place-items:center;width:1.75em;height:1.75em;flex:none;border-radius:50%;background:#20455b;color:#c2f0f3;font-weight:700;font-size:.9em}
#mir .answers button:disabled{opacity:1;cursor:default;-webkit-text-fill-color:currentColor}
#mir .answers .correct{border-color:#65f5ac;background:#0a473c;color:#97ffc6}
#mir .answers .incorrect{border-color:#ff8c84;background:#502637;color:#ffc1ba}
#mir .correct .number{background:#62f2b1;color:#002b24}
#mir .incorrect .number{background:#ff958a;color:#40151f}
#mir .mark{margin-left:auto;font-size:1.26em;font-weight:900}
#mir .hint{color:#ffdc95;border-color:#ffc86b85;background:#48391e66;font-weight:660;align-self:flex-start}
#mir .hint svg{height:1.18em;width:1.18em}
#mir .clue{color:#ffe2ae;margin:.65em 0 0;padding-left:.75em;border-left:3px solid #f8c269;line-height:1.3}
#mir .result{font-size:1.22em;font-weight:790;color:#7affbb}
#mir .result.miss{color:#ffa59a}
#mir .solution{font-size:1.04em;font-weight:720;color:#91ffc2;margin-top:.32em}
#mir .reason{margin:.5em 0 0;color:#e3f2f7}
#mir .next{font-weight:750;background:#69f2ce;color:#042737;border-color:transparent;justify-content:center}
#mir .next:active:not(:disabled){background:#acfbe9}
@media(max-height:330px){#mir .room{padding-block:3px;gap:5px}#mir header{padding-bottom:4px}#mir .answers{gap:4px}#mir button{padding:.25em .6em;min-height:34px;border-radius:9px}#mir .number{width:1.55em;height:1.55em}}
@media(max-width:620px){#mir .cols{gap:2vw}#mir .room{padding-inline:6px}#mir .label svg{display:none}#mir .status{gap:.4em}#mir .answers button{padding-inline:.5em;gap:.4em}}
</style>
<div class="room">
<header>
 <div class="label"><svg viewBox="0 0 42 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><path d="M0 12h10l4-6 6 14 5-18 5 10h12"/></svg>Cardiologia · MIR</div>
 <div class="status"><span class="position"></span><div class="progress" aria-hidden="true"></div><b class="score"></b></div>
</header>
<div class="cols">
 <div class="copy">
  <div class="content" tabindex="-1" aria-live="polite">
   <div class="question"><div class="ref"></div><h2 lang="es"></h2><p class="clue" id="mir-clue" hidden></p></div>
   <div class="feedback" hidden><div class="result"></div><div class="solution"></div><p class="reason"></p></div>
  </div>
  <button class="hint" aria-expanded="false" aria-controls="mir-clue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 17c0-4-4-4-4-9a7 7 0 0114 0c0 5-4 5-4 9zM10 21h4"/></svg><span>Pista</span></button>
  <button class="next" hidden></button>
 </div>
 <div class="answers" lang="es"></div>
</div></div>`
document.body.append(panel)
const el=s=>panel.querySelector(s)
const hint=el('.hint'),next=el('.next'),answers=el('.answers'),copy=el('.content')
let index=0,results=[],done=true
function progress(){
 const hits=results.filter(Boolean).length
 el('.position').textContent=(index+1)+' / '+questions.length
 el('.score').textContent=hits+(hits===1?' encert':' encerts')
 el('.progress').innerHTML=questions.map((_,i)=>'<i class="'+(i<results.length?(results[i]?'hit':'miss'):i===index?'current':'')+'"></i>').join('')
}
function show(){
 const q=questions[index]
 el('.ref').textContent='MIR '+q.year+' · Pregunta '+q.id
 el('h2').textContent=q.stem
 el('.clue').textContent=q.hint
 el('.clue').hidden=true
 el('.feedback').hidden=next.hidden=true
 el('.question').hidden=hint.hidden=false
 hint.setAttribute('aria-expanded','false')
 el('.hint span').textContent='Pista'
 answers.replaceChildren()
 q.options.forEach((text,i)=>{
  const button=document.createElement('button')
  button.innerHTML='<span class="number">'+(i+1)+'</span><span>'+text+'</span><span class="mark"></span>'
  button.onclick=()=>answer(i+1)
  answers.append(button)
 })
 progress()
 copy.scrollTop=answers.scrollTop=0
 copy.focus({preventScroll:true})
}
function answer(n){
 if(done||results.length!==index)return
 const q=questions[index],ok=q.key===n
 results.push(ok)
 progress()
 Array.from(answers.children).forEach((button,i)=>{
  button.disabled=true
  if(i+1!==n && i+1!==q.key)return
  const right=i+1===q.key
  button.className=right?'correct':'incorrect'
  button.querySelector('.mark').textContent=right?'✓':'×'
 })
 el('.question').hidden=hint.hidden=true
 el('.feedback').hidden=next.hidden=false
 el('.result').className=ok?'result':'result miss'
 window.cue27?.(ok?'correct':'wrong')
 el('.result').textContent=ok?'✓ Correcte, Pradillos!':'✕ Resposta incorrecta'
 el('.solution').textContent='Opció '+q.key+' · '+q.options[q.key-1]
 el('.reason').textContent=q.why
 next.textContent=index===questions.length-1?'Veure la foto de l’equip':'Següent pregunta'
 copy.scrollTop=0
 copy.focus({preventScroll:true})
}
hint.onclick=()=>{
 const clue=el('.clue')
 clue.hidden=!clue.hidden
 hint.setAttribute('aria-expanded',String(!clue.hidden))
 el('.hint span').textContent=clue.hidden?'Pista':'Amaga la pista'
 copy.scrollTop=clue.hidden?0:copy.scrollHeight
}
next.onclick=()=>{
 if(done||results.length!==index+1)return
 if(index+1<questions.length){index++;show();return}
 done=true
 panel.hidden=true
 document.getElementById('game').focus({preventScroll:true})
}
for(const type of ['touchstart','touchmove','touchend','touchcancel','pointerdown','pointerup','keydown','keyup'])
 panel.addEventListener(type,e=>e.stopPropagation())
window.cardiologyQuiz=start=>{
 if(start){
  index=0;results=[];done=false
  panel.hidden=false
  show()
 }
 return done?1:0
}
})()
