/** Shared response for the active page; archived studies keep their original timing. */
export const PAGE_RHYTHM={
  heroTravel:.85,
  wheelTravel:1.25,
  typePaceReference:.86,
  typeTravel:2.1,
  typeSweepStart:.20,
  typeSweepEnd:.93,
  acceleration:1.35,
  stopWeight:.18,
  wheelAcceleration:2.2,
  typeTurnStart:.02,
  typeArrivalLead:.65,
  typeTurnEnd:.74,
} as const;

export const clampProgress=(n:number)=>Math.max(0,Math.min(1,n));
export function rhythmProgress(progress:number,steps=5,acceleration:number=PAGE_RHYTHM.acceleration) {
  const p=clampProgress(progress),a=acceleration;
  const position=(Math.exp(a*p)-1)/(Math.exp(a)-1)*steps;
  const fraction=position-Math.floor(position);
  return (position-PAGE_RHYTHM.stopWeight*Math.sin(fraction*Math.PI*2)/(Math.PI*2))/steps;
}

/** More reading room at the opening stops; later possibilities gather speed. */
export const wheelReadingProgress=(progress:number,steps=5)=>rhythmProgress(progress,steps,PAGE_RHYTHM.wheelAcceleration);

export const WHEEL_STEP_DEGREES=23;
export function wheelRadius(width:number,sceneHeight:number) {
  return Math.max(width*(width<700?.6:.42),sceneHeight*.46);
}
/** Type sweep pace stays calibrated to the original wheel arc, independent of its reading time. */
export function explorationGain(width:number,height:number,steps=5) {
  const header=width<=700?72:84;
  return wheelRadius(width,height-header)*(WHEEL_STEP_DEGREES*Math.PI/180)*steps/(height*PAGE_RHYTHM.typePaceReference);
}

/** Keep the interlude proportional to the four days, including tall portrait screens. */
export function galleryTravelBudget(height:number,programHeight:number,reduced=false) {
  return reduced||height<=600?0:Math.min(height*PAGE_RHYTHM.typeTravel,Math.max(height*1.1,programHeight*1.05));
}
