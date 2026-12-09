const clamp=(value:number)=>Math.max(0,Math.min(1,value));

/** The outgoing page moves; the incoming gallery remains in ordinary document flow. */
export function pitchPageTurn(galleryTop:number,width:number,height:number,pitchHeight:number,reduced=false) {
  const header=width<=700?72:84;
  const enabled=!reduced&&pitchHeight<=height-header-16;
  const progress=enabled?(galleryTop>=header+pitchHeight-1?0:galleryTop<=header+1?1:clamp((header+pitchHeight-galleryTop)/Math.max(1,pitchHeight))):0;
  const eased=progress*progress*(3-2*progress);
  return {progress,x:-width*1.18*eased,y:-pitchHeight*.24*eased,
    rotateY:-6*eased,rotateZ:-5*eased,hidden:enabled&&progress>=1};
}

