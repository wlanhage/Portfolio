import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Briefcase, Info, Mail } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/projects', label: 'Projects', icon: Briefcase },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const isLinkActive = (to: string, pathname: string) =>
  to === '/' ? pathname === '/' : pathname.startsWith(to);

const MainNavbar = () => {
  const { pathname } = useLocation();

  return (
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        aria-label="Main navigation"
        className="glass-card rounded-full px-2 py-1.5 shadow-lg"
      >
        <ul className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => {
            const active = isLinkActive(to, pathname);
            return (
              <li key={to} className="relative">
                <NavLink
                  to={to}
                  end={to === '/'}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  title={label}
                  className={`relative flex items-center justify-center rounded-full px-4 py-2 transition-colors ${
                    active ? 'text-primary-foreground' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className="relative z-10 w-5 h-5" />
                </NavLink>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </div>
  );
};

export default MainNavbar;
