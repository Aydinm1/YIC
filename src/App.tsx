function App() {
  return (
    <main aria-labelledby="page-title">
      <header>
        <span className="wordmark">YIC<span aria-hidden="true">.</span></span>
        <span className="event-label">Create. Build. Share.</span>
      </header>
      <section className="intro">
        <p className="eyebrow">The YIC hub</p>
        <h1 id="page-title">A place for what you build.</h1>
        <p>Project submissions, judging, and a home for the work created at YIC.</p>
      </section>
      <section aria-labelledby="workspaces-title">
        <h2 id="workspaces-title">What’s coming</h2>
        <div className="workspaces">
          <article>
            <span className="number" aria-hidden="true">01</span>
            <h3>For teams</h3>
            <p>Submit your project, share your app and slides, and update your work until the deadline.</p>
            <span className="status">Submissions are not open here yet</span>
          </article>
          <article>
            <span className="number" aria-hidden="true">02</span>
            <h3>For judges</h3>
            <p>Explore assigned projects, score against the rubric, and share feedback with teams.</p>
            <span className="status">Judge access coming soon</span>
          </article>
          <article>
            <span className="number" aria-hidden="true">03</span>
            <h3>For everyone</h3>
            <p>Discover what teams made, launch their apps, and explore their presentations.</p>
            <span className="status">Project gallery coming soon</span>
          </article>
        </div>
      </section>
      <footer>YIC · Ideas into projects.</footer>
    </main>
  );
}

export default App;
