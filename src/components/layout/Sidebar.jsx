import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  BookText,
  ClipboardCheck,
  Home,
  Layers,
  LogIn,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TbcLogo } from '../common/TbcLogo';
import './Sidebar.css';

export function Sidebar({ open, onClose }) {
  const { t } = useApp();

  const mainLinks = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/grammar', label: t.nav.grammar, icon: BookOpen },
    { to: '/vocabulary', label: t.nav.vocabulary, icon: Layers },
    { to: '/reading', label: t.nav.reading, icon: BookText },
    { to: '/exercises', label: t.nav.exercises, icon: ClipboardCheck },
    { to: '/assistant', label: t.nav.assistant, icon: Sparkles },
    { to: '/profile', label: t.nav.profile, icon: User },
  ];

  const authLinks = [
    { to: '/login', label: t.nav.login, icon: LogIn },
    { to: '/register', label: t.nav.register, icon: UserPlus },
  ];

  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-mobile-header">
          <span style={{ fontWeight: 700, fontSize: '1rem' }}>{t.brand.name}</span>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {mainLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          {authLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="sidebar-tbc-mobile">
            <TbcLogo compact />
          </div>
        </div>
      </aside>
    </>
  );
}
