(()=>{
// Year of the sitting and version 0 question number. Preserve Spanish wording and option order.
// Enllaços als quaderns i als solucionaris, fora del flux de joc.
// Mostrem l’any de la prova. OpenMIR indexa la convocatòria de l’any anterior.
const exam=y=>'https://apruebamir.com/descargas/examen-mir-'+y+'-cuadernillo.pdf'
const template=y=>'https://openmir.es/examen-mir-'+(y-1)+'.html'
const archive='https://simeg.org/mir/Exa-Respuestas/'
const mir15='https://mirial.es/images/examen-mir/Examen%20MIR%202014/Examen%20MIR%202014.pdf'
const bank=[
 {
  year:2015,id:57,key:3,
  source:mir15+'#page=11',answers:template(2015),
  stem:'¿Cuál es la etiología más frecuente de la estenosis aórtica en el adulto?',
  options:['Reumática.','Congénita.','Degenerativa o calcificada.','Post endocarditis.','Isquémica.'],
  hint:'L’edat és la clau. Què passa amb la mobilitat dels vels de la vàlvula al llarg dels anys?',
  why:'En adults grans, el calci s’acumula als vels aòrtics, els torna rígids i en limita l’obertura. Una vàlvula bicúspide congènita sol donar estenosi a una edat més jove.'
 },
 {
  year:2008,id:36,key:4,
  source:archive+'Cuaderno-2007-08.pdf#page=6',answers:archive+'Respuestas-2007-08.pdf',
  stem:'¿Cuál es el tumor benigno cardiaco más frecuente en adultos?:',
  options:['Rabdomioma.','Lipoma.','Fibroma.','Mixoma.','Hemangioma.'],
  hint:'Imagina una massa mòbil unida al septe interauricular que pot obstruir la mitral quan el pacient canvia de postura.',
  why:'El mixoma és el tumor cardíac primari benigne més freqüent en adults. Sovint neix al septe de l’aurícula esquerra, prop de la fossa oval. En infants, en canvi, predomina el rabdomioma.'
 },
 {
  year:2010,id:48,key:3,
  source:archive+'Cuaderno-2009-10.pdf#page=8',answers:archive+'Respuestas-2009-10.pdf',
  stem:'¿Cuál de las siguientes entidades produce una miocardiopatía restrictiva?:',
  options:['Alcoholismo.','Tratamiento antineoplásico con adriamicina.','Amiloidosis.','Feocromocitoma.','Ataxia de Friedreich.'],
  hint:'Pensa en una paret ventricular gruixuda a l’eco amb voltatges baixos a l’ECG. Què es pot dipositar entre els miòcits?',
  why:'Els dipòsits extracel·lulars d’amiloide fan rígid el miocardi i dificulten l’ompliment diastòlic. L’alcohol i l’adriamicina s’associen més aviat a una miocardiopatia dilatada.'
 },
 {
  year:2002,id:43,key:4,
  source:'https://es.scribd.com/document/806598764/Examen-Mir-2001',
  answers:'https://es.scribd.com/document/397141160/Preguntas-MIR-cardio-pdf', // CTO, p. 13, RC 4
  stem:'¿Cuál de los siguientes fármacos NO ha demostrado disminuir la mortalidad en la insuficiencia cardíaca?:',
  options:['Espironolactona.','Metoprolol.','Enalapril.','Digoxina.','Carvedilol.'],
  hint:'Quin d’aquests fàrmacs inhibeix la bomba de sodi i potassi i augmenta la força de contracció?',
  why:'A l’assaig DIG, la digoxina va reduir els ingressos per empitjorament de la insuficiència cardíaca, però la mortalitat global va ser similar a la del grup placebo.'
 },
 {
  year:2008,id:33,key:5,
  source:archive+'Cuaderno-2007-08.pdf#page=6',answers:archive+'Respuestas-2007-08.pdf',
  stem:'¿En cuál de estas posibles causas desencadenantes de Insuficiencia Cardiaca NO existe incremento del gasto cardiaco?:',
  options:['Tirotoxicosis.','Embarazo.','Anemia.','Fiebre.','Taquiarritmia.'],
  hint:'Si la diàstole s’escurça molt, com canvia el volum de sang expulsat en cada batec?',
  why:'En una taquiarítmia ràpida, el ventricle té poc temps per omplir-se. El volum sistòlic pot caure prou per reduir la despesa cardíaca. Les altres quatre situacions poden augmentar-la.'
 },
 {
  year:2015,id:51,key:3,
  source:mir15+'#page=10',answers:template(2015),
  stem:'Un paciente acude al Hospital por un infarto de miocardio con elevacion del segmento ST. A su llegada está hipotenso, presenta crepitantes y se ausculta un soplo sistólico 3/6. ¿Cuál es su sospecha diagnóstica?',
  options:['Shock cardiogénico.', 'Ruptura de pared libre de ventrículo izquierdo.', 'Insuficiencia mitral aguda por rotura de músculo papilar.', 'Taponamiento cardiaco.', 'Trombosis de tronco común.'],
  hint:'Què pot fallar a l’aparell subvalvular després d’un infart?',
  why:'La ruptura d’un múscul papil·lar impedeix que els vels mitrals coaptin. La regurgitació sobtada eleva la pressió auricular esquerra i pot causar edema pulmonar i hipotensió.'
 },
 {
  year:2015,id:169,key:4,
  source:mir15+'#page=29',answers:template(2015),
  stem:'¿Cuál de las siguientes cardiopatías congénitas NO se considera como cardiopatía que produce sobrecarga de volumen?:',
  options:['Comunicación interauricular.', 'Comunicación interventricular.', 'Defectos del tabique aurículo-ventricular.', 'Coartación de la aorta.', 'Conducto arterioso persistente.'],
  hint:'Busca una obstrucció que augmenti la resistència a l’ejecció ventricular.',
  why:'La coartació estreny l’aorta i augmenta la pressió que ha de generar el ventricle esquerre. Els altres defectes poden provocar curtcircuits amb sobrecàrrega de volum.'
 },
 {
  year:2022,id:123,key:1,
  source:exam(2022)+'#page=20',answers:template(2022),
  stem:'¿Cuál de las siguientes afirmaciones es FALSA con relación al síndrome del QT largo?:',
  options:['Los betabloqueantes están contraindicados en el QT largo congénito.', 'Los antidepresivos tricíclicos pueden dar lugar a un QT largo adquirido.', 'Predispone a la taquicardia ventricular polimórfica.', 'Su fisiopatología se basa en una alteración de los canales iónicos responsables del potencial de acción transmembrana de la célula miocárdica.'],
  hint:'Com influeix l’activació adrenèrgica en el risc d’arrítmies?',
  why:'Els betablocadors redueixen el risc d’arrítmies en moltes formes de QT llarg congènit. L’afirmació que estan contraindicats és falsa.'
 },
 {
  year:2022,id:124,key:2,
  source:exam(2022)+'#page=20',answers:template(2022),
  stem:'Mujer de 82 años con fibrilación auricular crónica de 10 años de evolución y función sistólica biventricular conservada que presenta episodios de bloqueo aurículo-ventricular completo sintomáticos, por lo que se decide implantar un sistema de estimulación cardiaco definitivo. ¿Cuál de los siguientes está indicado?:',
  options:['Marcapasos DDD (bicameral).', 'Marcapasos VVI (unicameral ventricular).', 'Marcapasos AAI (unicameral auricular).', 'Terapia de resincronización ventricular (TRC).'],
  hint:'Si l’aurícula fibril·la de manera permanent, quin senyal es podria sincronitzar amb el ventricle?',
  why:'En la fibril·lació auricular permanent no hi ha una activació auricular organitzada per seguir. El VVI detecta l’activitat ventricular i estimula el ventricle quan cal.'
 },
 {
  year:2022,id:125,key:4,
  source:exam(2022)+'#page=20',answers:template(2022),
  stem:'Varón de 23 años diagnosticado de síndrome de Wolff-Parkinson-White que acude a urgencias por palpitaciones. El ECG muestra una taquicardia irregular de QRS ancho, con una frecuencia cardiaca de 205 lpm, compatible con fibrilación auricular preexcitada. ¿Cuál de los siguientes fármacos considera adecuado administrar para detener la taquicardia?:',
  options:['Verapamilo.', 'Digoxina.', 'Adenosina.', 'Procainamida.'],
  hint:'Què pot passar si frenes només el node AV i la via accessòria continua conduint?',
  why:'En la fibril·lació auricular preexcitada estable, la procaïnamida frena la conducció per la via accessòria. Els bloquejadors del node AV poden afavorir una resposta ventricular perillosa.'
 },
 {
  year:2023,id:55,key:3,
  source:exam(2023)+'#page=10',answers:template(2023),
  stem:'¿Cuál es el mecanismo por el que la ivabradina, actuando en las células del nodo sinoauricular, produce una disminución de la frecuencia cardíaca?:',
  options:['Potencia la repolarización al activar corrientes de salida de potasio.', 'Modula los receptores beta-1 adrenérgicos.', 'Bloquea la corriente de marcapaso If.', 'Activa los receptores muscarínicos M2.'],
  hint:'Pensa en el corrent que inicia la despolarització diastòlica espontània.',
  why:'La ivabradina inhibeix el corrent If del node sinusal. Això redueix el pendent de la fase 4 i allarga el temps fins al següent potencial d’acció.'
 },
 {
  year:2023,id:119,key:2,
  source:exam(2023)+'#page=19',answers:template(2023),
  stem:'¿Cuál de los siguientes criterios se considera de alto riesgo en la estratificación de un síncope?:',
  options:['Síncope producido al rotar la cabeza o presionar el seno carotídeo.', 'Síncope durante el esfuerzo o en decúbito supino.', 'Síncope después de una visión, sonido u olor desagradable.', 'Bloqueo aurículoventricular de segundo grado Mobitz I.'],
  hint:'En quin context seria menys probable una causa reflexa o ortostàtica?',
  why:'Perdre el coneixement durant l’esforç o estant estirat fa sospitar una causa cardíaca, com ara una arrítmia o una obstrucció a l’ejecció.'
 },
 {
  year:2023,id:120,key:2,
  source:exam(2023)+'#page=19',answers:template(2023),
  stem:'Señale cuál de las siguientes taquicardias NO se explica por un mecanismo de reentrada:',
  options:['Flutter o aleteo auricular.', 'Taquicardia ventricular polimórfica tipo torsade de pointes.', 'Taquicardia aurículo-ventricular recíproca en el síndrome de Wolff-Parkinson-White.', 'Taquicardias asociadas a defectos del tabique interauricular.'],
  hint:'Quina arrítmia s’associa a una repolarització prolongada i a postdespolaritzacions precoces?',
  why:'En la torsade de pointes associada a QT llarg, les postdespolaritzacions precoces poden desencadenar l’arrítmia. És el mecanisme d’inici que la pregunta contraposa a la reentrada.'
 },
 {
  year:2024,id:112,key:3,
  source:exam(2024)+'#page=18',answers:template(2024),
  stem:'Todas las situaciones que se enumeran a continuación se refieren a pacientes con alto riesgo de desarrollar endocarditis infecciosa y por ello con indicación de profilaxis antibiótica ante procedimientos invasivos, EXCEPTO UNA. Señale cual:',
  options:['Pacientes portadores de válvula aórtica protésica transcatéter.', 'Pacientes con cardiopatía congénita cianótica no tratada.', 'Pacientes con válvula aórtica bicúspide.', 'Pacientes que han sufrido endocarditis infecciosa previa.'],
  hint:'Distingeix una vàlvula nativa amb dos vels d’una pròtesi i d’una endocarditis prèvia.',
  why:'La vàlvula aòrtica bicúspide aïllada comporta un risc intermedi. Per si sola no indica profilaxi antibiòtica rutinària abans dels procediments dentals de risc.'
 },
 {
  year:2024,id:116,key:1,
  source:exam(2024)+'#page=19',answers:template(2024),
  stem:'En relación con el prolapso de la válvula mitral, señale la respuesta correcta:',
  options:['La degeneración mixomatosa valvular también puede afectar a las válvulas tricúspide y aórtica.', 'Es más frecuente en hombres.', 'Tiene un curso benigno y raramente origina insuficiencia valvular mitral.', 'El soplo cardiaco que puede originar característicamente disminuye de intensidad con la maniobra de Valsalva.'],
  hint:'La degeneració del teixit valvular sempre queda limitada a una sola vàlvula?',
  why:'La degeneració mixomatosa pot afectar també la tricúspide i l’aòrtica. En el prolapse mitral, la maniobra de Valsalva sol avançar el clic i allargar el buf.'
 },
 {
  year:2024,id:120,key:3,
  source:exam(2024)+'#page=20',answers:template(2024),
  stem:'Hombre de 70 años sometido hace 5 días a cirugía de revascularización coronaria que acude a urgencias por un síncope tras el que persiste sensación de mareo. En la exploración destaca tensión arterial 70/40 mmHg, ruidos cardiacos disminuidos y distensión venosa yugular con fenómeno de alternancia eléctrica en el electrocardiograma. ¿Cuál de los siguientes diagnósticos es más probable?:',
  options:['Síndrome coronario agudo.', 'Pericarditis.', 'Taponamiento cardiaco.', 'Endocarditis.'],
  hint:'Quin procés després d’una cirurgia pot dificultar l’ompliment de totes les cavitats?',
  why:'La hipotensió, els tons apagats i la distensió jugular formen la tríada de Beck. L’alternança elèctrica reforça la sospita de vessament pericàrdic amb tamponament.'
 },
 {
  year:2025,id:97,key:4,
  source:exam(2025)+'#page=17',answers:template(2025),
  stem:'¿Cuál de los siguientes hallazgos NO esperaría encontrar en una mujer de 28 años con una comunicación interauricular evolucionada?:',
  options:['Soplo mesosistólico.', 'Aumento de la silueta cardíaca en la radiografía de tórax.', 'Bloqueo de rama derecha en el electrocardiograma.', 'Hipertrofia del ventrículo izquierdo.'],
  hint:'Segueix el flux de sang a través del defecte i identifica les cavitats que reben més volum.',
  why:'En una comunicació interauricular amb flux d’esquerra a dreta, augmenta el volum de l’aurícula i el ventricle drets. La hipertròfia ventricular esquerra no és característica.'
 },
 {
  year:2025,id:99,key:1,
  source:exam(2025)+'#page=18',answers:template(2025),
  stem:'Hombre de 65 años, hipertenso desde hace 12 años, que acude por primera vez a la consulta de su médico de familia para una revisión rutinaria. La exploración física es normal y el electrocardiograma muestra ritmo sinusal a 68 lpm, con bloqueo de la rama izquierda del haz de His y duración del QRS de 150 ms. ¿Cuál de las siguientes situaciones implica este hallazgo?:',
  options:['Asincronía ventricular.', 'Miocardiopatía dilatada.', 'Disociación aurículo-ventricular.', 'Isquemia miocárdica aguda.'],
  hint:'Què indica l’amplada del QRS sobre el temps d’activació dels dos ventricles?',
  why:'El bloqueig de branca esquerra retarda l’activació de part del ventricle esquerre. Les parets es poden contreure en moments diferents encara que el ritme sigui sinusal.'
 },
 {
  year:2025,id:101,key:2,
  source:exam(2025)+'#page=18',answers:template(2025),
  stem:'¿Cuál de las siguientes complicaciones es más frecuente en el reemplazo valvular aórtico transcatéter (TAVI) respecto del reemplazo valvular quirúrgico?:',
  options:['Atelectasia pulmonar.', 'Bloqueo aurículo-ventricular completo.', 'Derrame pericárdico.', 'Hemorragia grave.'],
  hint:'Quina estructura elèctrica passa molt a prop de l’anell aòrtic?',
  why:'La pròtesi transcatèter pot comprimir el sistema de conducció prop del septe membranós. Això pot provocar un bloqueig auriculoventricular complet.'
 },
 {
  year:2026,id:123,key:2,
  source:exam(2026)+'#page=23',answers:template(2026),
  stem:'¿Cuál de estos signos o síntomas NO sugiere taponamiento en presencia de derrame pericárdico severo sin otra patología?:',
  options:['Hipotensión arterial refractaria a fluidoterapia intensiva.', 'Variación de velocidades de llenado mitral y tricúspide menor del 25% con la inspiración.', 'Colapso de aurícula derecha y ventrículo derecho en diástole.', 'Situación de parada cardiorrespiratoria con actividad eléctrica sin pulso.'],
  hint:'Amb una pressió pericàrdica elevada, com varia l’ompliment dels dos ventricles en respirar?',
  why:'El tamponament accentua la interdependència ventricular. En respiració espontània, la velocitat mitral sol disminuir més d’un 25 % amb la inspiració i la tricúspide augmenta marcadament.'
 }
]
const roundSize=5
let deck=[],questions=[]
function drawRound(){
 if(!deck.length){
  // Finish all 20 before recycling. Even at the boundary, avoid the last five.
  const shuffle=list=>{
   for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
   }
   return list
  }
  const unseen=shuffle(bank.filter(q=>!questions.includes(q)))
  deck=unseen.splice(0,roundSize).concat(shuffle([...unseen,...questions]))
 }
 questions=deck.splice(0,roundSize)
 index=0;results=[];done=false
 panel.hidden=false
 show()
}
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
#mir .room{width:min(100%,1150px);height:min(100%,660px);min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);grid-template-columns:minmax(0,1fr);gap:clamp(6px,2dvh,20px);padding:clamp(4px,1.8dvh,20px) clamp(6px,2vw,32px)}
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
#mir .cols{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:3vw;min-height:0}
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
#mir .actions{display:flex;gap:6px;flex-shrink:0}
#mir .actions button{flex:1;justify-content:center;text-align:center;line-height:1.12;padding:.5em .35em}
#mir .again{color:#b0f8e9;border-color:#52888f}
#mir .answers button{overflow-wrap:anywhere}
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
  <div class="actions" hidden><button class="again" hidden>Repetir qüestionari</button><button class="next"></button></div>
 </div>
 <div class="answers" lang="es"></div>
</div></div>`
document.body.append(panel)
const el=s=>panel.querySelector(s)
const actions=el('.actions'),again=el('.again')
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
 el('.feedback').hidden=actions.hidden=true
 el('.question').hidden=hint.hidden=false
 hint.setAttribute('aria-expanded','false')
 el('.hint span').textContent='Pista'
 answers.replaceChildren()
 q.options.forEach((text,i)=>{
  const button=document.createElement('button')
  button.innerHTML='<span class="number">'+(i+1)+'</span><span></span><span class="mark"></span>'
  button.children[1].textContent=text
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
 el('.feedback').hidden=actions.hidden=false
 el('.result').className=ok?'result':'result miss'
 el('.result').textContent=ok?'✓ Correcte, Pradillos!':'✕ Resposta incorrecta'
 el('.solution').textContent='Opció '+q.key+' · '+q.options[q.key-1]
 el('.reason').textContent=q.why
 again.hidden=index!==questions.length-1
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
again.onclick=()=>{
 if(!done&&results.length===roundSize)drawRound()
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
 if(start&&done){window.so27?.quiz();drawRound()}
 return done?1:0
}
})()
