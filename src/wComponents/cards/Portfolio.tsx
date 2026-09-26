import Card from "./Card";
import { stagger } from "./stagger";
import "./cards.css";

const LINKEDIN = { handle: "in/william-lanhage", url: "https://www.linkedin.com/in/william-lanhage/" };
const GITHUB = { handle: "@wlanhage", url: "https://github.com/wlanhage" };

const PROJECT = {
  name: "Kaddy",
  icon: "/kaddy.png",
  description: "A web app for golfers who want to keep up with their friends' game.",
  stack: "React Native · Fastify · Prisma",
  liveUrl: "https://golf-trainer-nu.vercel.app",
  codeUrl: "https://github.com/wlanhage/GolfTrainer",
};

const External = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Portfolio = () => (
  <main className="page">
    <h1 className="sr-only">William Lanhage</h1>

    <div className="cards">
      <Card
        label="About"
        title="William Lanhage"
        corner="top-left"
        order={0}
        expandable
        icon={<img className="card__avatar" src="/william.jpg" alt="William Lanhage" />}
        details={[
          <strong>Hi, I'm William.</strong>,
          "I came to code through communication and design, so I care as much about how things feel as how they're built.",
        ]}
      />
      <Card
        label="Career"
        corner="top-right"
        order={1}
        expandable
        details={[
          <span className="card__caption">Today</span>,
          <span>
            Consultant at <span className="chip">Dotnet Mentor</span>, working across several client
            projects.
          </span>,
          <span className="card__caption">Previously</span>,
          <span>
            Fullstack developer and client lead at{" "}
            <span className="chip">Gothia Digital Insight Solutions</span>.
          </span>,
        ]}
      />
      <Card
        label="Links"
        corner="bottom-left"
        order={2}
        details={[
          <a className="card__handle" href={LINKEDIN.url} target="_blank" rel="noreferrer">
            <span className="card__caption">LinkedIn</span>
            {LINKEDIN.handle} ↗
          </a>,
          <a className="card__handle" href={GITHUB.url} target="_blank" rel="noreferrer">
            <span className="card__caption">GitHub</span>
            {GITHUB.handle} ↗
          </a>,
        ]}
      />
      <Card
        label="Side project"
        corner="bottom-right"
        order={3}
        expandable
        icon={<img className="card__app-icon" src={PROJECT.icon} alt="" />}
        title={
          <>
            <span className="card__caption">Current spare-time project</span>
            {PROJECT.name}
          </>
        }
        details={[
          <strong>{PROJECT.name}</strong>,
          PROJECT.description,
          <span className="card__caption">{PROJECT.stack}</span>,
          <span className="card__actions">
            <External href={PROJECT.liveUrl}>Live ↗</External>
            <External href={PROJECT.codeUrl}>Code ↗</External>
          </span>,
        ]}
      />
    </div>

    <footer className="outro" style={stagger(4)}>
      <span>Gothenburg, Sweden</span>
    </footer>
  </main>
);

export default Portfolio;
