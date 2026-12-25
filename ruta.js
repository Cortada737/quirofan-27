(()=>{
const badge=document.createElement('div')
badge.id='route27';badge.hidden=true
badge.innerHTML=`<style>
#route27{--tone:#ffda76;position:absolute;pointer-events:none;z-index:4;display:flex;align-items:center;gap:.5em;white-space:nowrap;transform:translate(-50%,-50%);border:1.5px solid var(--tone);padding:.43em .83em;background:#031b2cf2;border-radius:22px;color:white;font:650 clamp(11px,3.55vh,18px) system-ui;box-shadow:0 3px 14px #0005}
#route27[hidden]{display:none}
#route27 b{color:var(--tone);font-variant-numeric:tabular-nums}
#route27 i{display:block;position:absolute;left:50%;top:50%;height:.89em;width:.89em;border:solid var(--tone);border-width:0 .28em .28em 0;transform:translate(-50%,1.38em) rotate(45deg);filter:drop-shadow(0 1px 3px #001c2e)}
#route27[data-dir="left"] i{left:-1em;transform:translate(-50%,-50%) rotate(135deg)}
#route27[data-dir="right"] i{left:calc(100% + 1em);transform:translate(-50%,-50%) rotate(-45deg)}
#route27[data-dir="up"] i{transform:translate(-50%,-2.16em) rotate(225deg)}
#route27[data-visit="3"]{--tone:#ff9985}
#route27[data-ready="1"]{--tone:#63f8cf}
</style><span></span><b></b><i></i>`
document.body.append(badge)
const title=badge.querySelector('span'),value=badge.querySelector('b')
const names=['','Monitor','Llitera','Braç del pacient','Monitor','Pacient']
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
window.waypoint27=(v,x,y,z,d,r)=>{
 if(!v){if(!badge.hidden)badge.hidden=true;return}
 badge.hidden=false
 const [l,b,right,t]=window.hospitalInsets
 const W=document.body.clientWidth,H=document.body.clientHeight
 const left=l*W,w=(1-l-right)*W,top=t*H,h=(1-t-b)*H
 const off=z<=0||x<l||x>1-right
 const side=(x<.5)!==(z<=0)?'left':'right'
 const direction=off?side:y<t+.14?'up':'down'
 const distance=r?'✓':d.toFixed(1).replace('.',',')+' m'
 if(title.textContent!==names[v])title.textContent=names[v]
 if(value.textContent!==distance)value.textContent=distance
 if(badge.dataset.visit!==String(v))badge.dataset.visit=v
 if(badge.dataset.ready!==String(r))badge.dataset.ready=r
 if(badge.dataset.dir!==direction)badge.dataset.dir=direction
 const inset=badge.offsetWidth/2+Math.max(22,.066*h)
 badge.style.left=clamp(off?(side==='left'?0:W):x*W,left+inset,left+w-inset)+'px'
 badge.style.top=clamp(off?top+.31*h:y*H-.135*h,top+.276*h,top+.53*h)+'px'
}
})()
