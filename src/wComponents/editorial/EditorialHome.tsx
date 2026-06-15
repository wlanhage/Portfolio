import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { sanityClient, urlFor } from "../../../client";
import "./editorial.css";

/* ------------------------------------------------------------------ */
/* Sanity → editorial mapping                                          */
/* ------------------------------------------------------------------ */

type SanityProject = {
  _id: string;
  title?: string;
  description?: string;
  technologies?: string[];
  time?: string;
  live_url?: string;
  github_url?: string;
  image?: unknown;
  gallery?: unknown[];
};

type WorkImage = { src?: string; label: string };

type Work = {
  id: string;
  num: string;
  title: string;
  tags: string;
  head: string;
  body: string;
  tech: string[];
  links: { label: string; href: string }[];
  images: WorkImage[];
};

const truncate = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max).trimEnd()}…`;

const mapProject = (p: SanityProject, i: number): Work => {
  const tech = p.technologies ?? [];
  const tags = [tech.slice(0, 2).join(" · "), p.time].filter(Boolean).join(" · ");
  const links = [
    p.live_url && { label: "Live", href: p.live_url },
    p.github_url && { label: "Code", href: p.github_url },
  ].filter(Boolean) as { label: string; href: string }[];

  // Prefer the gallery (up to 4); fall back to the single legacy image.
  const sources =
    p.gallery && p.gallery.length > 0 ? p.gallery : p.image ? [p.image] : [];
  const images: WorkImage[] = sources.slice(0, 4).map((img, idx) => ({
    src: urlFor(img).width(900).url(),
    label: String(idx + 1).padStart(2, "0"),
  }));
  if (images.length === 0) images.push({ label: "—" });

  return {
    id: p._id,
    num: String(i + 1).padStart(2, "0"),
    title: p.title ?? "Untitled",
    tags: tags || "Project",
    head: [p.title, p.time].filter(Boolean).join(" — "),
    body: truncate(p.description ?? "", 280),
    tech,
    links,
    images,
  };
};

/* ------------------------------------------------------------------ */
/* Media block — square + adaptive column                             */
/*   1 img → square only;  2 → square + 1;                            */
/*   3 → square + (2x tall, 1x);  4+ → square + 3×1x                  */
/* ------------------------------------------------------------------ */

const Media = ({ images }: { images: WorkImage[] }) => {
  const imgs = images.slice(0, 4);
  const [square, ...rest] = imgs;
  const isThree = imgs.length === 3;

  const cell = (img: WorkImage, cls: string, key: number | string) => (
    <div className={`ph ${cls}`} key={key}>
      {img.src ? <img src={img.src} alt="" loading="lazy" /> : img.label}
    </div>
  );

  return (
    <div className={`panel-media ${rest.length === 0 ? "single" : ""}`}>
      {square && cell(square, "sq", "sq")}
      {rest.length > 0 && (
        <div className="col">
          {rest.map((img, i) => cell(img, isThree && i === 0 ? "im tall" : "im", i))}
        </div>
      )}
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

  const { data, isLoading } = useQuery({
    queryKey: ["editorial-projects"],
    queryFn: async (): Promise<SanityProject[]> => {
      const query =
        '*[_type == "project"] | order(_createdAt desc)[0...4]{_id,title,description,technologies,time,live_url,github_url,image,gallery}';
      return sanityClient.fetch(query);
    },
  });

  const works: Work[] = (data ?? []).map(mapProject);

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

        {isLoading && <p className="mono">Loading work…</p>}
        {!isLoading && works.length === 0 && (
          <p className="mono">No projects to show just yet — check back soon.</p>
        )}

        <div className="work-list">
          {works.map((p, i) => {
            const isOpen = open === i;
            return (
              <div className={`work-row ${isOpen ? "open" : ""}`} key={p.id}>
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
                              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" data-hover>
                                {l.label}
                              </a>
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
