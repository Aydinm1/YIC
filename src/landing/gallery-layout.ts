/** One shared frame keeps the work, its identity and its controls composed together. */
export function galleryLayout(width:number,height:number) {
  const header=width<=700?72:84,stageHeight=height-header;
  const top=width<=700?88:112;
  const imageRoom=Math.max(100,stageHeight-top-84-24);
  const cardWidth=Math.min(width*(width<=700?.86:.66),imageRoom/.75);
  const centreY=top+imageRoom*.5;
  return {cardWidth,centreY,captionY:centreY+cardWidth*.375+18};
}
