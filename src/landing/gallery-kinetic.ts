import {PAGE_RHYTHM,rhythmProgress,explorationGain} from './page-rhythm';
export const GALLERY_TYPE_ROWS=9;
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const smooth=(n:number)=>{const p=clamp(n);return p*p*(3-2*p);};

/** One scroll-driven scene. Layout remains stationary; only its visual layers move. */
export function galleryKineticFrame(trackTop:number,width:number,height:number,reduced=false,travelBudget?:number) {
  const header=width<=700?72:84;
  const travel=reduced||height<=600?0:(travelBudget??height*PAGE_RHYTHM.typeTravel);
  const progress=travel?(trackTop<=header-travel+3?1:clamp((header-trackTop)/travel)):1;
  // Start rotating during arrival, before the type stage reaches its sticky position.
  const turnStart=travel*PAGE_RHYTHM.typeTurnStart-height*PAGE_RHYTHM.typeArrivalLead;
  const turnEnd=travel*PAGE_RHYTHM.typeTurnEnd;
  const turn=travel?smooth((header-trackTop-turnStart)/(turnEnd-turnStart)):1,wind=smooth(progress/.28);
  const scale=.72+1.05*turn;
  const sweepLength=PAGE_RHYTHM.typeSweepEnd-PAGE_RHYTHM.typeSweepStart;
  const distance=travel*sweepLength*explorationGain(width,height);
  return {travel,progress,rotation:-90*(1-turn),scale,
    hidden:progress>=1,
    rows:Array.from({length:GALLERY_TYPE_ROWS},(_,i)=>{
      const exit=clamp((progress-PAGE_RHYTHM.typeSweepStart-i*.008)/sweepLength);
      // Pixel travel is independent of the number or width of the repeated words.
      const travelX=(height*.06*wind-distance*rhythmProgress(exit))/1.77;
      return {x:travelX,travelX,offsetPercent:i%2?-8:0,opacity:.22+.78*wind};
    })};
}
