import BuildFrameScene from "./components/BuildFrameScene";

function App() {
  return (
    <main className="film-shell" aria-labelledby="page-title">
      <h1 id="page-title" className="sr-only">
        YIC sanctuary world prototype
      </h1>
      <BuildFrameScene />
    </main>
  );
}

export default App;
