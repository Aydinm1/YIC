function Balcony({ level }: { level: "upper" | "middle" | "lower" }) {
  return (
    <div className={`balcony balcony-${level}`} aria-hidden="true">
      <div className="balcony-rail" />
      <div className="balcony-band" />
      <div className="balcony-posts">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}

function ArchBand({ level }: { level: "upper" | "middle" | "lower" }) {
  return (
    <div className={`arch-band arch-band-${level}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <span className="arch-opening" key={index} />
      ))}
    </div>
  );
}

function ObservatoryArchitecture() {
  return (
    <div className="observatory-architecture" aria-hidden="true">
      <div className="dome">
        <span className="dome-ring" />
        {Array.from({ length: 9 }, (_, index) => (
          <span className={`dome-rib dome-rib-${index}`} key={index} />
        ))}
      </div>
      <ArchBand level="upper" />
      <Balcony level="upper" />
      <ArchBand level="middle" />
      <Balcony level="middle" />
      <ArchBand level="lower" />
      <Balcony level="lower" />
      <div className="hanging-lamp lamp-top" />
      <div className="hanging-lamp lamp-mid-left" />
      <div className="hanging-lamp lamp-mid-right" />
      <div className="center-banner">
        <span>YIC</span>
      </div>
      <div className="floor-medallion" />
    </div>
  );
}

export default ObservatoryArchitecture;
