import CentralLight from "./CentralLight";
import CentralRotunda from "./CentralRotunda";
import CommonsAlcove from "./CommonsAlcove";
import DeepCorridor from "./DeepCorridor";
import DomeSkylight from "./DomeSkylight";
import ForegroundBookshelf from "./ForegroundBookshelf";
import ForegroundThreshold from "./ForegroundThreshold";
import ObservatoryShell from "./ObservatoryShell";

function ObservatoryCommons() {
  return (
    <section className="observatory-stage" aria-label="Circular observatory commons composition study">
      <div className="scene-caption">
        <span>YIC</span>
        <span>composition study 01</span>
      </div>

      <div className="scene-camera">
        <ObservatoryShell />
        <DomeSkylight />
        <CentralLight />
        <DeepCorridor position="center" />
        <DeepCorridor position="left" />
        <DeepCorridor position="right" />
        <CommonsAlcove side="left" variant="books" label="books alcove" />
        <CommonsAlcove side="right" variant="pottery" label="pottery alcove" />
        <CentralRotunda />
        <ForegroundBookshelf />
        <ForegroundThreshold />
      </div>
    </section>
  );
}

export default ObservatoryCommons;
