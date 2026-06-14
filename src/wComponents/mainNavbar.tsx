import { useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Home, Briefcase, Info, Mail } from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/projects", label: "Projects", icon: Briefcase },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Mail },
];

const isLinkActive = (to: string, pathname: string) =>
  to === "/" ? pathname === "/" : pathname.startsWith(to);

const DockItem = ({
  to,
  label,
  Icon,
  active,
  mouseX,
}: {
  to: string;
  label: string;
  Icon: typeof Home;
  active: boolean;
  mouseX: MotionValue<number>;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Distance from the pointer to this item's centre.
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-120, 0, 120], [44, 76, 44]);
  const iconSync = useTransform(distance, [-120, 0, 120], [20, 30, 20]);
  const size = useSpring(sizeSync, { stiffness: 350, damping: 22, mass: 0.1 });
  const iconSize = useSpring(iconSync, { stiffness: 350, damping: 22, mass: 0.1 });

  return (
    <NavLink
      to={to}
      end={to === "/"}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className="relative flex flex-col items-center justify-end group"
    >
      {/* tooltip */}
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-card px-2 py-1 text-xs font-medium text-foreground opacity-0 -translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 border border-border">
        {label}
      </span>

      <motion.div
        ref={ref}
        style={{ width: size, height: size }}
        className={`grid place-items-center rounded-2xl transition-colors ${
          active ? "bg-primary text-primary-foreground" : "text-white/70 hover:text-white"
        }`}
      >
        <motion.span style={{ width: iconSize, height: iconSize }} className="grid place-items-center">
          <Icon className="w-full h-full" />
        </motion.span>
      </motion.div>

      {/* active dot */}
      <span
        className={`mt-1 h-1 w-1 rounded-full transition-colors ${active ? "bg-primary" : "bg-transparent"}`}
      />
    </NavLink>
  );
};

const MainNavbar = () => {
  const { pathname } = useLocation();
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Main navigation"
        className="glass-card flex items-end gap-3 rounded-3xl px-4 pb-2 pt-3 shadow-lg"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <DockItem
            key={to}
            to={to}
            label={label}
            Icon={Icon}
            active={isLinkActive(to, pathname)}
            mouseX={mouseX}
          />
        ))}
      </motion.nav>
    </div>
  );
};

export default MainNavbar;
