import { Cursor } from "@/components/CustomCursor";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Paintbrush,
  BookOpenCheck,
  GraduationCap,
  Rocket,
  Github,
  Briefcase,
  Server,
} from "lucide-react";
import CountUp from "@/wComponents/CountUp";

const stats = [
  { label: "Years of universal study", value: "5", icon: GraduationCap },
  { label: "Years of developing", value: "2+", icon: Rocket },
  { label: "Open source projects", value: "10+", icon: Github },
];

const timeline = [
  {
    period: "Bachelor's degree",
    title: "Information Technology — Communication & Design",
    icon: GraduationCap,
    body: "Courses in HTML, CSS and JS sparked my interest. An internship at Sigma Technology let me spend time with developers and made me realise the dev courses were the most exciting — which led me to apply for the web developer program at Yrgo.",
  },
  {
    period: "Web Developer program",
    title: "Yrgo, Gothenburg",
    icon: Code,
    body: "Started with the fundamentals — HTML, CSS, JS & PHP — plus design and UX/UI. The focus then moved to frameworks like React, WordPress and Laravel, alongside databases with SQL, design patterns and CMS systems like Sanity. Front-end leaning, but with classes in C# and Node.js too.",
  },
  {
    period: "Internship · 6 months",
    title: "Gothia Digital Solutions, Gothenburg",
    icon: Briefcase,
    body: "Mainly front-end work with room to explore the backend. Tech stack of Angular and C# on Microsoft Azure with SQL-based databases. I also work in Azure DevOps for version control, boards and CI/CD pipelines to streamline development and deployment.",
  },
];

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code className="w-5 h-5" />,
    skills: ["React", "Next.js", "Angular", "Tailwind CSS", "Bootstrap", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend Development",
    icon: <Server className="w-5 h-5" />,
    skills: ["PHP", "Node.js", "C#", "WordPress", "Laravel"],
  },
  {
    title: "Databases & Tools",
    icon: <Database className="w-5 h-5" />,
    skills: ["SQL", "Supabase", "Sanity", "Git", "GitHub", "Vercel", "Cypress"],
  },
  {
    title: "Design Tools",
    icon: <Paintbrush className="w-5 h-5" />,
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign"],
  },
  {
    title: "Competencies",
    icon: <BookOpenCheck className="w-5 h-5" />,
    skills: ["Web Accessibility", "UX/UI Design", "Responsive Design", "SEO", "Agile methods", "Scrum", "Azure DevOps"],
  },
];

const About = () => {
  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <Cursor />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-16"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-primary text-sm font-medium px-4 py-1 rounded-full bg-primary/10">
            About Me
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gradient pb-1">William Lanhage</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Turning coffee and curiosity into clean, accessible interfaces. 🧑‍💻
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 80, damping: 14 }}
              whileHover={{ y: -6 }}
              className="glass-card p-8 rounded-2xl text-center group"
            >
              <stat.icon className="w-7 h-7 mx-auto mb-3 text-primary transition-transform duration-300 group-hover:scale-125" />
              <h3 className="text-5xl font-bold text-gradient">
                <CountUp value={stat.value} />
              </h3>
              <p className="text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Journey timeline + Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <div className="space-y-8">
            <h2 className="text-2xl font-semibold">My Journey</h2>
            <div className="relative pl-10">
              {/* vertical line */}
              <span className="absolute left-[14px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-secondary/60" />
              <div className="space-y-10">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="relative"
                  >
                    {/* node */}
                    <span className="absolute -left-10 top-0 flex items-center justify-center w-7 h-7 rounded-full bg-background border-2 border-primary glow-primary">
                      <item.icon className="w-3.5 h-3.5 text-primary" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {item.period}
                    </p>
                    <h3 className="font-semibold mt-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{item.body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-8">
            <h2 className="text-2xl font-semibold">Skills &amp; Expertise</h2>
            <div className="space-y-8">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: categoryIndex * 0.05 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary">
                    {category.icon}
                    <h3 className="font-semibold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (categoryIndex * 0.05) + (skillIndex * 0.04) }}
                        whileHover={{ y: -4, scale: 1.06 }}
                        className="glass-card px-4 py-2 rounded-full text-sm cursor-default hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
