function ShelfStack({ className }: { className: string }) {
  return (
    <div className={`shelf-stack-sketch ${className}`} aria-hidden="true">
      {Array.from({ length: 9 }, (_, row) => (
        <div className="shelf-row" key={row}>
          {Array.from({ length: 11 }, (_, book) => (
            <span key={book} />
          ))}
        </div>
      ))}
    </div>
  );
}

function LibraryWall() {
  return (
    <div className="library-wall" aria-hidden="true">
      <div className="foreground-column">
        <div className="column-shaft" />
        <div className="column-base" />
        <div className="yic-plaque">
          <span>YIC</span>
          <span>est.</span>
          <span>2016</span>
        </div>
      </div>
      <ShelfStack className="left-shelf-main" />
      <ShelfStack className="left-shelf-far" />
    </div>
  );
}

export default LibraryWall;
