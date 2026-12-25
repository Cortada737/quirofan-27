// Match the WebGL canvas and the HTML overlays to the same visible rectangle.
window.marc27=()=>{
 const root=document.documentElement,v=window.visualViewport
 const x=Math.max(0,Math.round(v?.offsetLeft||0)),y=Math.max(0,Math.round(v?.offsetTop||0))
 const width=Math.floor(Math.min(root.clientWidth||innerWidth,innerWidth,v?.width||Infinity))
 const height=Math.floor(Math.min(root.clientHeight||innerHeight,innerHeight,v?.height||Infinity))
 if(width<=0||height<=0)return
 const pads=getComputedStyle(document.getElementById('insets'))
 // Keep a small touch gutter even in browsers that report zero insets.
 const left=Math.max(8,parseFloat(pads.paddingLeft)||0)
 const right=Math.max(8,parseFloat(pads.paddingRight)||0)
 const top=Math.max(4,parseFloat(pads.paddingTop)||0)
 const bottom=Math.max(8,parseFloat(pads.paddingBottom)||0)
 const px={width,height,x,y,left,right,top,bottom}
 for(const [key,value] of Object.entries(px))root.style.setProperty('--'+key,value+'px')
 root.style.setProperty('--marges',[top,right,bottom,left].map(n=>n+'px').join(' '))
 window.hospitalInsets=[left/width,bottom/height,right/width,top/height]
 return {width,height}
}
