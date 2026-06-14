import { NavLink } from 'react-router-dom';
import { Home, Briefcase, Info, Mail } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/projects', label: 'Projects', icon: Briefcase },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const MainNavbar = () => {
  return (
    <nav
      aria-label="Main navigation"
      className="flex justify-center items-center mb-10 mt-6 py-1 px-2 bg-gray-300 bg-opacity-20 text-white shadow-md rounded-full max-w-xs m-auto"
    >
      <ul className="flex items-center gap-4">
        {links.map(({ to, label, icon: Icon }, index) => (
          <li key={to} className="flex items-center gap-4">
            {index > 0 && <div className="w-px h-6 bg-white/40" aria-hidden="true" />}
            <NavLink
              to={to}
              end={to === '/'}
              aria-label={label}
              title={label}
              className={({ isActive }) =>
                `flex items-center justify-center p-2 rounded-full transition-colors ${
                  isActive ? 'text-primary' : 'hover:text-primary'
                }`
              }
            >
              <Icon className="w-6 h-6" />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MainNavbar;
