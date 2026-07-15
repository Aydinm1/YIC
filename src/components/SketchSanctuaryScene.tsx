import DoorwayFrame from "./sketch/DoorwayFrame";
import GreeneryAndStair from "./sketch/GreeneryAndStair";
import LibraryWall from "./sketch/LibraryWall";
import ObservatoryArchitecture from "./sketch/ObservatoryArchitecture";
import TurntableStation from "./sketch/TurntableStation";

function SketchSanctuaryScene() {
  return (
    <section className="sketch-sanctuary" aria-label="YIC vertical observatory sketch scene">
      <div className="sketch-stage">
        <ObservatoryArchitecture />
        <LibraryWall />
        <GreeneryAndStair />
        <TurntableStation />
        <DoorwayFrame />
      </div>
    </section>
  );
}

export default SketchSanctuaryScene;
