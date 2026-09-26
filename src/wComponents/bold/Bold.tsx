import "./bold.css";

const LINKEDIN = "https://www.linkedin.com/in/william-lanhage/";
const GITHUB = "https://github.com/wlanhage";
const KADDY = "https://golf-trainer-nu.vercel.app";

const External = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Bold = () => (
  <main className="bold">
    <header className="bold__top">
      <img className="bold__avatar" src="/william.jpg" alt="" />
      <span>Fullstack developer</span>
      <span className="bold__place">Gothenburg, Sweden</span>
    </header>

    <h1 className="bold__name">
      William
      <br />
      Lanhage
    </h1>

    <footer className="bold__facts">
      <p>
        <span>About</span>I came to code through communication and design, so I care as much about
        how things feel as how they're built.
      </p>
      <p>
        <span>Now</span>Consultant at Dotnet Mentor. Before that, fullstack developer and client lead
        at Gothia Digital Insight Solutions.
      </p>
      <p>
        <span>Spare time</span>
        <External href={KADDY}>Kaddy ↗</External>, a web app for golfers who want to keep up with
        their friends' game.
      </p>
      <p>
        <span>Elsewhere</span>
        <External href={LINKEDIN}>LinkedIn ↗</External>
        <br />
        <External href={GITHUB}>GitHub ↗</External>
      </p>
    </footer>
  </main>
);

export default Bold;
