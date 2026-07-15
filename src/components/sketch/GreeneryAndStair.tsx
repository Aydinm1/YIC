function VineColumn({ side }: { side: "left" | "right" }) {
  return (
    <div className={`vine-column vine-${side}`} aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

function GreeneryAndStair() {
  return (
    <div className="greenery-stair" aria-hidden="true">
      <VineColumn side="left" />
      <VineColumn side="right" />
      <div className="rear-arch" />
      <div className="stair-run">
        {Array.from({ length: 13 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="tree-mass">
        <span className="tree-trunk" />
        <span className="tree-canopy canopy-a" />
        <span className="tree-canopy canopy-b" />
        <span className="tree-canopy canopy-c" />
      </div>
      <div className="right-planter" />
      <div className="small-table" />
    </div>
  );
}

export default GreeneryAndStair;
