import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { Mail, Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import Cursor from '@/components/CustomCursor';
import CountUp from '@/wComponents/CountUp';
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Colour along the orange (primary) -> lime (secondary) gradient.
const gradColor = (t: number) =>
  `hsl(${lerp(24, 78, t)} ${lerp(91, 100, t)}% ${lerp(60, 50, t)}%)`;

const letterContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
};
const letterChild = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 140, damping: 16 } },
};

/** A headline word that reveals letter by letter from behind a mask. */
const AnimatedWord = ({
  text,
  gradient = false,
  className = "",
}: {
  text: string;
  gradient?: boolean;
  className?: string;
}) => (
  <motion.span
    className={`flex ${className}`}
    variants={letterContainer}
    initial="hidden"
    animate="visible"
    aria-label={text}
  >
    {text.split("").map((char, i) => (
      <span key={i} className="overflow-hidden inline-block leading-[1.1]" aria-hidden="true">
        <motion.span
          className="inline-block"
          variants={letterChild}
          style={gradient ? { color: gradColor(text.length > 1 ? i / (text.length - 1) : 0) } : undefined}
        >
          {char}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

/** Cycles through a list of words with a small slide/fade. */
const RoleRotator = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="font-semibold text-primary whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Profile card — 3D tilt + cursor spotlight                          */
/* ------------------------------------------------------------------ */

const ProfileCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 12);
    rotateX.set((0.5 - py) * 12);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.45), transparent 45%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.1 }}
      className="w-full lg:w-96 shrink-0"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-3xl p-6 bg-white overflow-hidden glow-primary"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{ backgroundImage: `url('/liquid-cheese.svg')`, backgroundSize: 'cover' }}
        />
        {/* moving glare */}
        <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />

        <div className="relative" style={{ transform: "translateZ(40px)" }}>
          <div className="rounded-2xl overflow-hidden mb-4 ring-2 ring-orange-500/60">
            <div className="aspect-square">
              <img
                src="/byline.jpg"
                alt="Portrait of William Lanhage"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-black mb-2">WILLIAM LANHAGE</h2>
          <p className="text-gray-600 mb-6">
            Aspiring web developer, excited about growing in the field of software development.
            Always keeping track of the latest trends and hottest topics in the industry.
          </p>

          <div className="flex gap-3">
            {[
              { href: "https://www.linkedin.com/in/william-lanhage/", icon: Linkedin, label: "LinkedIn", external: true },
              { href: "https://github.com/wlanhage", icon: Github, label: "GitHub", external: true },
              { href: "mailto:lanhagew@gmail.com", icon: Mail, label: "Email", external: false },
            ].map(({ href, icon: Icon, label, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="grid place-items-center w-11 h-11 rounded-xl bg-gray-900/5 text-gray-700 hover:bg-orange-500 hover:text-white hover:scale-110 transition-all duration-200"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Info card — cursor spotlight                                       */
/* ------------------------------------------------------------------ */

const SpotlightCard = ({
  children,
  className = "",
  spotlight = "rgba(255,255,255,0.25)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlight?: string;
}) => {
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const bg = useMotionTemplate`radial-gradient(circle at ${mx}% ${my}%, ${spotlight}, transparent 60%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <div onMouseMove={onMove} className={`relative overflow-hidden ${className}`}>
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Drifting background orbs                                            */
/* ------------------------------------------------------------------ */

const FloatingOrbs = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <motion.div
      className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl"
      animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-secondary/10 blur-3xl"
      animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

/* ------------------------------------------------------------------ */

const stats = [
  { value: "5", label: ["YEARS OF", "STUDIES"] },
  { value: "10+", label: ["OPEN SOURCE", "GITHUB PROJECTS"] },
  { value: "6+", label: ["MONTHS DEVELOPER", "INTERN EXPERIENCE"] },
];

const Index = () => {
  return (
    <div className="w-full">
      <Cursor />
      <FloatingOrbs />

      <div className="max-w-[1300px] mx-auto p-6">
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Profile */}
          <ProfileCard />

          {/* Right content */}
          <div className="flex-1 w-full flex flex-col justify-between gap-10">
            <div>
              {/* availability pill */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 mb-6 text-secondary text-sm font-medium px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
                </span>
                <MapPin className="w-3.5 h-3.5" />
                Gothenburg · Open to work
              </motion.div>

              {/* headline */}
              <div className="relative inline-block">
                <AnimatedWord text="WEB" className="text-6xl sm:text-7xl font-extrabold text-white" />
                <motion.span
                  className="absolute -bottom-1 left-0 h-4 bg-orange-500/25 -z-0"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
                />
              </div>
              <AnimatedWord
                text="DEVELOPER"
                gradient
                className="text-6xl sm:text-7xl font-extrabold mb-4"
              />

              {/* rotating roles */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-gray-400 mb-6 text-lg"
              >
                Currently building with{" "}
                <RoleRotator words={["React", "TypeScript", "Tailwind", "Angular", "Node.js"]} />
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="text-gray-400 mb-10 max-w-2xl leading-relaxed"
              >
                Junior web developer with a passion for web technologies and a keen eye for design.
                With a bachelor's degree in communication/design and graduating as a web developer in
                May 2025. I have experience in both building websites and being part of the full
                process — from an idea to a finished product.
              </motion.p>

              {/* stats */}
              <div className="flex flex-wrap gap-8 sm:gap-12">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label.join(" ")}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.12 }}
                    whileHover={{ y: -6 }}
                    className="cursor-default"
                  >
                    <h3 className="text-5xl font-bold text-gradient mb-1">
                      <CountUp value={stat.value} />
                    </h3>
                    <p className="text-gray-500 text-xs leading-tight">
                      {stat.label[0]}<br />{stat.label[1]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Info cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, type: "spring", stiffness: 70, damping: 14 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <Link to="/projects" className="group">
                <SpotlightCard
                  spotlight="rgba(255,255,255,0.35)"
                  className="bg-orange-500 p-6 rounded-2xl cursor-pointer h-full"
                >
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{ backgroundImage: `url('/wavey-fingerprint.svg')`, backgroundSize: 'cover' }}
                  />
                  <div className="relative flex flex-col h-full justify-between min-h-[160px]">
                    <p className="text-white/90 text-sm font-bold tracking-wide">CURRENT OCCUPATION</p>
                    <div>
                      <h2 className="text-white text-4xl font-extrabold mb-1">INTERN</h2>
                      <div className="flex items-center justify-between">
                        <p className="text-white/90 text-sm font-bold">GOTHIA DIGITAL SOLUTIONS</p>
                        <ArrowUpRight className="w-6 h-6 text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>

              <SpotlightCard
                spotlight="rgba(255,255,255,0.35)"
                className="bg-lime-400 p-6 rounded-2xl h-full"
              >
                <div
                  className="absolute inset-0 opacity-40"
                  style={{ backgroundImage: `url('/large-triangles.svg')`, backgroundSize: 'cover' }}
                />
                <div className="relative flex flex-col h-full justify-between min-h-[160px]">
                  <p className="text-black/80 text-sm font-bold tracking-wide">CURRENTLY WORKING ON</p>
                  <div>
                    <h2 className="text-black text-4xl font-extrabold mb-1">A PORTFOLIO</h2>
                    <p className="text-black/80 text-sm font-bold">REACT · TS · TAILWIND</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
