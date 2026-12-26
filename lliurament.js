(()=>{
const card=document.createElement('div')
card.hidden=true
card.id='lliurament'
card.innerHTML=`<style>
#lliurament{position:absolute;z-index:6;max-width:calc(100% - var(--left) - var(--right) - 16px);left:calc(var(--left) + 8px);bottom:calc(var(--bottom) + 6px);background:#051f30ed;border:1px solid #78f3da60;border-radius:20px;display:flex;align-items:center;padding:1.6vh 2vw 1.6vh 1.6vh;gap:1.5vh;pointer-events:none;box-shadow:0 6px 26px #01132144;font-size:clamp(12px,4vh,20px)}
#lliurament[hidden]{display:none}
#lliurament img{flex:none;height:calc(var(--height)*.13);width:calc(var(--height)*.13);border-radius:50%;object-fit:cover;border:2px solid #69e5ce}
#lliurament b{font-size:.87em;color:#71f2d3}
#lliurament span{display:block;margin-top:3px}
#lliurament.alarma{border-color:#ff8c79}
#lliurament.alarma b{color:#ffb19a}
#lliurament.alarma::before{content:"↓  FC 46    ·    SpO₂ 84%    ·    PA 79/47";position:absolute;bottom:calc(100% + 1vh);left:0;padding:1.6vh 1.8vw;background:#661929f5;border-radius:12px;white-space:nowrap;color:#fff4ef;font-weight:700;font-variant-numeric:tabular-nums}
</style><img alt=""><div><b></b><span></span></div>`
document.body.append(card)
window.deliveryCaption=k=>{
 card.hidden=!k
 card.classList.toggle('alarma',k===3)
 if(!k)return
 if(k===3)window.so27?.alert()
 card.querySelector('img').src=k===3?'Sanz.png':'Balletbo.png'
 card.querySelector('b').textContent=k===3?'Dra. Sanz':'Dra. Balletbó'
 card.querySelector('span').textContent=['','Et passo el bisturí.','Aquí tens la pròtesi mitral mecànica.','Cauen les constants! Porto el catèter.'][k]
}
})()
