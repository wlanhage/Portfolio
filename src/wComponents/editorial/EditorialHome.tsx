import { useEffect, useRef, useState } from "react";
import "./editorial.css";

/* ------------------------------------------------------------------ */
/* Data — selected work (max 4). `images` length drives the layout:   */
/*   3 images → square + (2x tall, 1x);  4 images → square + 3×1x      */
/* Swap the placeholder labels for real image URLs when available.     */
/* ------------------------------------------------------------------ */

type Project = {
  num: string;
  title: string;
  tags: string;
  head: string;
  body: string;
  tech: string[];
  links: { label: string; href: string }[];
  /** image URLs; when empty, placeholder boxes are shown */
  images: { src?: string; label: string }[];
};

const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Portfolio",
    tags: "React · Vite · 2026",
    head: "Personal portfolio — '26",
    body: "A black-and-white editorial portfolio built around bold typography and generous space. Designed and developed end to end — type system, layout, interactions and the custom cursor you're using right now.",
    tech: ["React", "Vite", "TypeScript", "Tailwind", "Motion"],
    links: [
      { label: "Live", href: "#" },
      { label: "Code", href: "#" },
    ],
    images: [{ label: "IMG / 01" }, { label: "02" }, { label: "03" }, { label: "04" }],
  },
  {
    num: "02",
    title: "Dashboard",
    tags: "Angular · C# · 2025",
    head: "Internal dashboard — '25",
    body: "A data dashboard for an internal tool: real-time metrics, filtering and role-based views. Front-end in Angular talking to a C# API on Azure with a SQL backend, shipped through Azure DevOps pipelines.",
    tech: ["Angular", "C#", "Azure", "SQL", "DevOps"],
    links: [
      { label: "Case study", href: "#" },
      { label: "Live", href: "#" },
    ],
    images: [{ label: "IMG / 01" }, { label: "02" }, { label: "03" }],
  },
  {
    num: "03",
    title: "Studio Site",
    tags: "Design · Motion · 2025",
    head: "Studio website — '25",
    body: "A marketing site for a small studio, leaning on motion and editorial layout. Built to feel calm but alive — scroll-driven reveals, a typographic hero and a lightweight CMS so the team can ship updates themselves.",
    tech: ["Next.js", "GSAP", "Sanity", "Figma"],
    links: [
      { label: "Live", href: "#" },
      { label: "Code", href: "#" },
    ],
    images: [{ label: "IMG / 01" }, { label: "02" }, { label: "03" }, { label: "04" }],
  },
  {
    num: "04",
    title: "Experiment",
    tags: "WebGL · Three.js · 2024",
    head: "WebGL experiment — '24",
    body: "A weekend experiment with shaders and 3D type — distortion on scroll, mouse-reactive geometry and a lot of trial and error. Mostly an excuse to get comfortable with Three.js and GLSL.",
    tech: ["Three.js", "GLSL", "WebGL"],
    links: [
      { label: "Demo", href: "#" },
      { label: "Code", href: "#" },
    ],
    images: [{ label: "IMG / 01" }, { label: "02" }, { label: "03" }],
  },
];

/* ------------------------------------------------------------------ */
/* Media block — square + adaptive column                             */
/* ------------------------------------------------------------------ */

const Media = ({ images }: { images: Project["images"] }) => {
  const [square, ...rest] = images;
  const isThree = images.length === 3; // 3 total → first column img is 2x tall

  const renderPh = (img: { src?: string; label: string }, extra: string, key: number) => (
    <div className={`ph ${extra}`} key={key}>
      {img.src ? <img src={img.src} alt="" loading="lazy" /> : img.label}
    </div>
  );

  return (
    <div className="panel-media">
      {square && (
        <div className="sq ph">
          {square.src ? <img src={square.src} alt="" loading="lazy" /> : square.label}
        </div>
      )}
      <div className="col">
        {rest.map((img, i) =>
          renderPh(img, isThree && i === 0 ? "im tall" : "im", i)
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Custom cursor                                                      */
/* ------------------------------------------------------------------ */

const useEditorialCursor = (rootRef: React.RefObject<HTMLDivElement>) => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const root = rootRef.current;
    if (!cursor || !root) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      raf = requestAnimationFrame(loop);
    };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-hover]")) cursor.classList.add("grow");
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-hover]")) cursor.classList.remove("grow");
    };

    window.addEventListener("mousemove", onMove);
    root.addEventListener("mouseover", onOver);
    root.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseover", onOver);
      root.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, [rootRef]);

  return cursorRef;
};

/* ------------------------------------------------------------------ */

const EMAIL = "lanhagew@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/william-lanhage/";
const GITHUB = "https://github.com/wlanhage";

const EditorialHome = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useEditorialCursor(rootRef);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="editorial" ref={rootRef}>
      <div className="cursor" ref={cursorRef} />

      {/* HEADER */}
      <header className="ed-header">
        <div className="brand">WL — Folio ©'26</div>
        <nav>
          <a href="#about" data-hover>About</a>
          <a href="#work" data-hover>Work</a>
          <a href="#contact" data-hover>Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="eyebrow mono">
          <span>Issue 01 / Gothenburg, SE</span>
          <span>Available — '26</span>
        </div>

        <div className="display">
          William<br />
          Lan<span className="light">hage</span>
        </div>

        <div className="hero-meta">
          <p className="lead">
            <b>Web developer</b> with a design background — building clean,
            considered interfaces in the front-end and exploring the stack from
            C#/Angular to whatever the work needs.
          </p>
          <div className="scroll-hint"><span className="dot" /> Scroll to enter</div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="track">
          <span>Front-end</span><span className="outline">Design</span>
          <span>Interaction</span><span className="outline">Motion</span>
          <span>Front-end</span><span className="outline">Design</span>
          <span>Interaction</span><span className="outline">Motion</span>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="sec-head">
          <span className="idx">(01)</span>
          <h2>About</h2>
        </div>
        <div className="about-grid">
          <p className="big">
            I'm a junior web developer who came to code through{" "}
            <em>communication and design</em> — which means I care as much about
            how a thing <em>feels</em> as how it's built.
          </p>
          <div className="about-side">
            <p>
              Courses in HTML, CSS and JS sparked the interest. An internship at
              Sigma Technology put me next to developers and made the path obvious
              — leading to the web developer program at Yrgo.
            </p>
            <p>
              Mostly front-end work with room to explore the backend: Angular and
              C# on Microsoft Azure with SQL databases, version-controlled and
              shipped through Azure DevOps.
            </p>
            <div className="specs">
              <div className="row"><span>Focus</span><span>Front-end / UI</span></div>
              <div className="row"><span>Stack</span><span>Angular · C# · Azure</span></div>
              <div className="row"><span>Based in</span><span>Gothenburg, SE</span></div>
              <div className="row"><span>Status</span><span>Open to work</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="sec-head">
          <span className="idx">(02)</span>
          <h2>Selected Work</h2>
        </div>
        <div className="work-list">
          {PROJECTS.map((p, i) => {
            const isOpen = open === i;
            return (
              <div className={`work-row ${isOpen ? "open" : ""}`} key={p.num}>
                <button
                  className="work-head"
                  data-hover
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="num">{p.num}</span>
                  <span className="title">{p.title}</span>
                  <span className="tags">{p.tags}</span>
                  <span className="sign">+</span>
                </button>
                <div className="work-panel">
                  <div className="work-panel-inner">
                    <div className="panel-grid">
                      <Media images={p.images} />
                      <div className="panel-text">
                        <div className="pt-head">{p.head}</div>
                        <p className="pt-body">{p.body}</p>
                        <div className="pt-meta">
                          <div className="pt-tags">
                            {p.tech.map((t) => <span key={t}>{t}</span>)}
                          </div>
                          <div className="pt-links">
                            {p.links.map((l) => (
                              <a key={l.label} href={l.href} data-hover>{l.label}</a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="sec-head">
          <span className="idx">(03)</span>
          <h2>Let's talk</h2>
        </div>
        <div className="huge">
          <a href={`mailto:${EMAIL}`} data-hover>Say hi ↗</a>
        </div>
        <div className="contact-foot">
          <span className="mono">© William Lanhage — 2026</span>
          <div className="links">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" data-hover>LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" data-hover>GitHub</a>
            <a href={`mailto:${EMAIL}`} data-hover>Email</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EditorialHome;
