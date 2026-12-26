// Keep the drawing area full bleed. Only controls need safe-area padding.
window.marc27=()=>{
 const root=document.documentElement,v=window.visualViewport
 const w=innerWidth||root.clientWidth,h=innerHeight||root.clientHeight
 if(!w||!h)return
 // Some browsers report the old visual viewport for several frames after a turn.
 const usable=v && v.width>0 && v.height>0 && (v.width>v.height)===(w>h) && Math.abs(v.scale-1)<.02
 const width=Math.round(usable?v.width:w),height=Math.round(usable?v.height:h)
 const pads=getComputedStyle(document.getElementById('insets'))
 const left=Math.max(8,parseFloat(pads.paddingLeft)||0)
 const right=Math.max(8,parseFloat(pads.paddingRight)||0)
 const top=Math.max(4,parseFloat(pads.paddingTop)||0)
 const bottom=Math.max(8,parseFloat(pads.paddingBottom)||0)
 for(const [key,value] of Object.entries({width,height,left,right,top,bottom}))
  root.style.setProperty('--'+key,value+'px')
 root.style.setProperty('--marges',[top,right,bottom,left].map(n=>n+'px').join(' '))
 window.hospitalInsets=[left/width,bottom/height,right/width,top/height]
 return {width,height}
}
;(()=>{
 const root=document.documentElement,btn=document.createElement('button')
 const request=root.requestFullscreen||root.webkitRequestFullscreen
 const allowed=request && (document.fullscreenEnabled||document.webkitFullscreenEnabled)
 if(!allowed)return
 btn.hidden=true;btn.id='max27';btn.type='button'
 document.getElementById('controls27').append(btn)
 let menu=false
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement
 function update(){
  btn.hidden=!menu
  btn.textContent=full()?'Redueix':'⛶  Pantalla completa'
  window.marc27()
 }
 window.menu27=on=>{if(menu!==on){menu=on;update()}}
 btn.onclick=async()=>{
  try{
   if(full())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
   else await request.call(root,{navigationUI:'hide'})
  }catch{btn.hidden=true}
 }
 for(const evt of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(evt,update)
})()
