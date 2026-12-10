import {PAGE_RHYTHM,wheelReadingProgress,wheelRadius,WHEEL_STEP_DEGREES} from './page-rhythm';
export const POSSIBILITY_THEMES = [
  'Environment', 'Education', 'Health', 'Food', 'Water', 'Energy',
] as const;
/** Visual neighbours continue beyond the finite sequence's first and last stops. */
export const POSSIBILITY_WHEEL_ITEMS=Array.from({length:POSSIBILITY_THEMES.length+6},(_,slot)=>{
  const index=slot-3;
  return {index,theme:POSSIBILITY_THEMES[(index+POSSIBILITY_THEMES.length)%POSSIBILITY_THEMES.length]};
});
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
/** Increasing spatial density, shared by continuous and clock-stop studies. */
export function possibilityPosition(progress:number,count=POSSIBILITY_THEMES.length) {
  const p=clamp(progress),acceleration=1.7;
  const linear=(Math.exp(acceleration*p)-1)/(Math.exp(acceleration)-1)*(count-1);
  const step=Math.floor(linear),fraction=linear-step;
  return step+fraction-.25*Math.sin(fraction*Math.PI*2)/(Math.PI*2);
}
export function possibilityLayout(index:number,position:number,width:number,height:number,label:string) {
  const distance=index-position,angle=Math.max(-90,Math.min(90,distance*WHEEL_STEP_DEGREES))*Math.PI/180,mobile=width<700;
  const radius=wheelRadius(width,height);
  const centerX=width*(mobile?.9:.84)+radius;
  const weight=Math.exp(-distance*distance/1.7);
  const edge=clamp((Math.abs(distance)-2.2)/1.2);
  const edgeOpacity=1-edge*edge*(3-2*edge);
  const longest=Math.max(...label.split(' ').map(word=>word.length));
  const fontSize=Math.min(width*(mobile?.108:.064),96,width*(mobile?.8:.72)/(longest*.56));
  return {x:centerX-radius*Math.cos(angle),y:height*(mobile?.6:.5)+radius*Math.sin(angle),
    scale:.66+.34*weight,rotation:-Math.max(-3.4,Math.min(3.4,distance))*5,opacity:(.2+.8*weight)*edgeOpacity,fontSize};
}

export function measurePossibilityLabels(labels:HTMLElement[],width:number,height:number) {
  labels.forEach((label,index)=>{
    const item=POSSIBILITY_WHEEL_ITEMS[index];
    label.style.fontSize=`${possibilityLayout(item.index,0,width,height,item.theme).fontSize}px`;
  });
}
export function drawPossibilityLabels(labels:HTMLElement[],progress:number,width:number,height:number,reduced=false,lead=0,rhythmic=false) {
  const position=(rhythmic?wheelReadingProgress(progress,POSSIBILITY_THEMES.length-1)*(POSSIBILITY_THEMES.length-1):possibilityPosition(progress))+lead;
  labels.forEach((label,index)=>{
    if(reduced){label.removeAttribute('style');return;}
    const wheelItem=POSSIBILITY_WHEEL_ITEMS[index];
    const item=possibilityLayout(wheelItem.index,position,width,height,wheelItem.theme);
    label.style.transform=`translate3d(${item.x}px,${item.y}px,0) translate(-100%,-50%) rotate(${item.rotation}deg) scale(${item.scale})`;
    label.style.opacity=String(item.opacity);
  });
}
/** Native vertical travel first; the curved left turn follows within the same 85svh handoff. */
export function heroWheelFrame(distance:number,viewportHeight:number,sceneHeight:number,reduced=false,narrow=false,width=1440,rhythmic=false) {
  const handoff=reduced?1:clamp(distance/(viewportHeight*.85));
  const corner=.3,sideways=clamp((handoff-corner)/(1-corner));
  const turn=sideways*sideways*(3-2*sideways);
  const revealProgress=clamp(sideways/.8);
  const revealTurn=rhythmic?revealProgress*revealProgress*(3-2*revealProgress):turn;
  const downTravel=Math.min(Math.max(0,distance),viewportHeight*.85*corner);
  const centerX=width*1.12,centerY=sceneHeight*(narrow?.24:.58);
  const radius=Math.hypot(centerX,Math.max(centerY,sceneHeight-centerY))+2;
  return {
    heroX:reduced?0:-width*(narrow?.32:.4)*turn,
    heroY:reduced?0:-downTravel-sceneHeight*.04*turn,
    heroScale:reduced?1:1+.08*turn,
    heroRotation:reduced?0:-4*turn,
    wheelX:reduced?0:width*.1*(1-turn),
    wheelY:reduced?0:sceneHeight*.06*(1-turn),
    wheelRotation:reduced?0:-5*(1-turn),
    revealX:centerX,revealY:centerY,revealRadius:radius*revealTurn,
    wheelLead:reduced||rhythmic?0:-.85*(1-turn),
    wheelProgress:reduced?0:clamp((distance-viewportHeight*.85)/(viewportHeight*(rhythmic?PAGE_RHYTHM.wheelTravel:.66))),handoff
  };
}

/** The existing incoming day surface pulls the wheel out along its final turn. */
export function wheelDayFrame(dayTop:number,height:number,header:number,themeProgress:number,reduced=false,settled=false) {
  if(reduced||settled)return {progress:1,lift:0,headingOffset:0,carry:0,curve:0};
  const progress=clamp((height*.92-dayTop)/Math.max(1,height*.92-header));
  const eased=progress*progress*(3-2*progress);
  return {progress,lift:-height*.1*eased,headingOffset:height*.04*eased,
    carry:.75*eased*clamp((themeProgress-.85)/.15),
    curve:Math.min(90,height*.12)*(1-eased)};
}
