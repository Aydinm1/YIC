import logo from "./assets/yic-logo.png";

const days = [
  { date: "DEC 20", day: "01", title: "Arrive & connect", text: "Settle in and get to know everyone. We’ll share a meal, talk about what we want from the week, and get into our first conversations about AI." },
  { date: "DEC 21", day: "02", title: "Learn & explore", text: "Meet your team, try out new tools, and start researching a problem together. Workshops will help you work out what to build and who it could help." },
  { date: "DEC 22", day: "03", title: "Build & test", text: "Most of the day is yours to work on your project. Get help from mentors, hear from people working in tech, and practice presenting what you’ve made." },
  { date: "DEC 23", day: "04", title: "Share & celebrate", text: "Present your project to the judges, see what the other teams made, and celebrate everyone’s work before heading home." },
];
const workspaces = [
  { id: "teams", number: "01", title: "Team submissions", text: "Add your project and presentation here.", status: "Access coming soon", detail: "You’ll be able to add your project details, link, and slides here once submissions open." },
  { id: "judges", number: "02", title: "Judge workspace", text: "Find your assigned projects and leave feedback.", status: "Access coming soon", detail: "This is where judges will review projects, take notes, and submit scores and feedback." },
  { id: "projects", number: "03", title: "Project gallery", text: "See what the teams at YIC made.", status: "Access coming soon", detail: "After the event, you’ll be able to browse the projects and open each team’s demo and presentation." },
];
function Arrow() { return <span aria-hidden="true">↗</span>; }

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#" className="brand" aria-label="YIC home"><img src={logo} alt="" width="42" height="42" /><span>YIC</span></a>
        <nav aria-label="Main navigation"><a href="#explore">What to expect</a><a href="#program">Program</a><a className="nav-hub" href="#hub">Event hub <Arrow /></a></nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-topline"><span>Youth Innovation Challenge</span><span>Bay Area <span aria-hidden="true">/</span> Dec 20–23, 2026</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow"><span className="signal" aria-hidden="true" /> For high school students</p>
              <h1 id="page-title">What happens<br />when we put<br />our ideas <span>together?</span></h1>
              <p className="hero-description">Spend four days in the Bay Area with other Ismaili high school students. Get to know each other, learn to use AI tools, and work on a project you’ll present together.</p>
              <a className="button button-yellow" href="#hub">Go to the event hub <Arrow /></a>
            </div>
            <div className="challenge-map" aria-label="Our approach: understand, build, test, and share">
              <div className="map-heading"><span>What we’ll work on</span><span aria-hidden="true">[ YIC / 2026 ]</span></div>
              {[['Understand', 'Get to know the problem.'], ['Build', 'Try an idea with your team.'], ['Test', 'Find out what works.'], ['Share', 'Tell us what you learned.']].map(([verb, caption], index) => <div className="map-step" key={verb}><span className="map-index">0{index + 1}</span><div><span className="map-verb">{verb}</span><span className="map-caption">{caption}</span></div><span className="map-plus" aria-hidden="true">+</span></div>)}
              <div className="map-bottom"><span>With help from mentors along the way</span><span aria-hidden="true">↗</span></div>
            </div>
          </div>
          <div className="hero-bottom"><span>Social impact</span><span>Applied AI</span><span>Youth leadership</span><span className="hero-bottom-note">Bay Area · December 2026</span></div>
        </section>
        <section className="section hub-section" id="hub" aria-labelledby="hub-title">
          <div className="section-heading"><div><p className="eyebrow">For participants, judges & visitors</p><h2 id="hub-title">The event hub</h2></div></div>
          <div className="workspace-list">{workspaces.map((workspace) => <details className="workspace" key={workspace.id} id={workspace.id}>
            <summary><span className="workspace-number">{workspace.number}</span><span className="workspace-title"><strong>{workspace.title}</strong><span>{workspace.text}</span></span><span className="workspace-status">{workspace.status}</span><span className="expand" aria-hidden="true">+</span></summary>
            <div className="workspace-detail"><p>{workspace.detail}</p></div>
          </details>)}</div>
        </section>
        <section className="theme-section" id="explore" aria-labelledby="explore-title">
          <div className="theme-label"><span className="eyebrow">Problems worth exploring</span><span aria-hidden="true">↙</span></div>
          <div className="theme-content">
            <h2 id="explore-title">Start with something<br /><span>you care about.</span></h2>
            <p className="theme-question">What makes it harder for people to get the care, education, or support they need? Where could technology help?</p>
            <ul className="issue-areas"><li>Education</li><li>Health & wellbeing</li><li>The environment</li><li>Economic opportunity</li><li>Access to services</li><li>Community support</li></ul>
          </div>
        </section>
        <section className="section" id="program" aria-labelledby="program-title">
          <div className="section-heading"><div><p className="eyebrow">December 20–23 · Bay Area</p><h2 id="program-title">The four days</h2></div><p>Time to learn, work on a project,<br />and get to know each other.</p></div>
          <div className="program-grid">{days.map((day) => <article className="program-day" key={day.day}><div className="day-meta"><span>DAY {day.day}</span><time dateTime={`2026-12-${19 + Number(day.day)}`}>{day.date}</time></div><h3>{day.title}</h3><p>{day.text}</p></article>)}</div>
        </section>
        <section className="learning-section" aria-labelledby="learning-title">
          <div><p className="eyebrow">Learning at YIC</p><h2 id="learning-title">You don’t have to<br />figure it out alone.</h2></div>
          <div className="learning-copy">
            <p>Inspired by the work of AKDN, YIC is a place to try ideas with other people. Facilitators and mentors will be around to help your team when you get stuck.</p>
            <p>There’s time for games, house conversations, and hanging out, too. Getting to know each other is part of being here.</p>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="footer-top"><a className="brand" href="#" aria-label="Back to top">YIC</a><p>See you in December.</p><a className="text-link" href="#hub">Back to the hub ↑</a></div><div className="footer-bottom"><span>Youth Innovation Challenge</span><span>Bay Area · December 20–23, 2026</span></div></footer>
    </>
  );
}
export default App;
