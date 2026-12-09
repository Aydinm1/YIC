const clamp=(value:number)=>Math.max(0,Math.min(1,value));

/** A single real heading changes scale, then continues in the gallery's normal flow. */
export function galleryTitleFrame(galleryTop:number,width:number,height:number,titleWidth:number,titleHeight:number,edge:number,reduced=false) {
  const header=width<=700?72:84,padding=width<=700?44:72;
  const travel=reduced||height<=700?0:height*.6;
  const progress=travel?(galleryTop<=header-travel+1?1:clamp((header-galleryTop)/travel)):1;
  if(progress>=1)return {travel,progress:1,scale:1,x:0,y:0,rotation:0};
  const ease=progress*progress*(3-2*progress),startScale=width<=700?2.1:2.4;
  const scale=1+(startScale-1)*(1-ease);
  const startY=(height-header)*.44-titleHeight*startScale/2;
  return {travel,progress,scale,x:((width-titleWidth*startScale)/2-edge)*(1-ease),
    y:(startY+(padding-startY)*ease)-travel*(1-progress)-padding,
    rotation:-7*(1-ease)};
}
