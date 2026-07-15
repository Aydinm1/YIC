function DoorwayFrame() {
  return (
    <div className="doorway-frame" aria-hidden="true">
      <div className="door-line door-line-left" />
      <div className="door-line door-line-right" />
      <div className="door-handle door-handle-left" />
      <div className="door-handle door-handle-right" />
      <div className="threshold-line" />
    </div>
  );
}

export default DoorwayFrame;
