import { useEffect, useState } from "react";
import { Cursor } from "@/components/CustomCursor";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

const EMAIL = "lanhagew@gmail.com";

type Status = "idle" | "sending" | "sent";

const contactMethods = [
  {
    key: "email",
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    copyable: true,
  },
  {
    key: "github",
    icon: Github,
    label: "GitHub",
    value: "github.com/wlanhage",
    href: "https://github.com/wlanhage",
  },
  {
    key: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/william-lanhage",
    href: "https://www.linkedin.com/in/william-lanhage/",
  },
  {
    key: "location",
    icon: MapPin,
    label: "Location",
    value: "Gothenburg, Sweden 🇸🇪",
    href: null,
  },
];

/** Live local time in Gothenburg. */
const useGothenburgTime = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Stockholm",
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const localTime = useGothenburgTime();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please copy it manually.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields before sending.");
      return;
    }

    setStatus("sending");
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);

    setTimeout(() => {
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus("sent");
      toast.success("Opening your email client…");
      setTimeout(() => {
        setStatus("idle");
        setForm({ name: "", email: "", message: "" });
      }, 2500);
    }, 700);
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto overflow-hidden">
      <Cursor />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="inline-flex items-center gap-2 text-secondary text-sm font-medium px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            Available for new opportunities
          </motion.span>
          <h1 className="text-4xl md:text-5xl font-bold text-gradient pb-1">
            Let's build something together
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind, a question, or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Contact methods */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Local time card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">My local time</p>
                <p className="text-2xl font-bold text-gradient tabular-nums">{localTime}</p>
              </div>
              <p className="text-sm text-muted-foreground text-right">
                Gothenburg<br />CET / CEST
              </p>
            </div>

            {contactMethods.map((m, i) => {
              const Inner = (
                <div className="glass-card rounded-2xl p-4 flex items-center gap-4 transition-colors hover:border-primary/50">
                  <span className="shrink-0 grid place-items-center w-11 h-11 rounded-xl bg-primary/10 text-primary">
                    <m.icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{m.label}</p>
                    <p className="truncate font-medium">{m.value}</p>
                  </div>
                  {m.copyable && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        copyEmail();
                      }}
                      aria-label="Copy email address"
                      className="shrink-0 grid place-items-center w-9 h-9 rounded-lg bg-muted hover:bg-primary/20 hover:text-primary transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-secondary" /> : <Copy className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              );

              return (
                <motion.div
                  key={m.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  {m.href ? (
                    <a
                      href={m.href}
                      target={m.href.startsWith("http") ? "_blank" : undefined}
                      rel={m.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block"
                    >
                      {Inner}
                    </a>
                  ) : (
                    Inner
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3 glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            {/* decorative glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/20 blur-3xl" />

            <form className="space-y-6 relative" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors min-h-[160px] resize-y"
                  placeholder="Tell me about your idea…"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== "idle"}
                whileHover={status === "idle" ? { scale: 1.02 } : undefined}
                whileTap={status === "idle" ? { scale: 0.98 } : undefined}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-white transition-colors ${
                  status === "sent" ? "bg-secondary text-secondary-foreground" : "bg-primary hover:bg-primary/90"
                } disabled:cursor-not-allowed`}
              >
                {status === "idle" && (<><Send className="w-4 h-4" /> Send Message</>)}
                {status === "sending" && (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>)}
                {status === "sent" && (<><CheckCircle2 className="w-4 h-4" /> Message ready!</>)}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
