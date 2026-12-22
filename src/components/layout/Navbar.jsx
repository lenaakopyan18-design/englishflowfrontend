import { Link } from 'react-router-dom';
import { Menu, Moon, Settings2, Sun, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Dropdown } from '../ui/Dropdown';
import { Button } from '../ui/Button';
import { TbcLogo } from '../common/TbcLogo';
import { BrandLogo } from '../common/BrandLogo';
import './Navbar.css';

export function Navbar({ onToggleSidebar, sidebarOpen }) {
  const { t, lang, setLang, theme, setTheme } = useApp();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            type="button"
            className="navbar-menu-btn"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={sidebarOpen}
          >
            <Menu size={18} />
            <span className="settings-trigger-label">{t.nav.menu}</span>
          </button>

          <Link to="/" className="navbar-brand">
            <BrandLogo size={34} />
            <span className="navbar-brand-text" style={{ letterSpacing: '-0.02em' }}>
              <span style={{ fontWeight: 600 }}>English</span>{' '}
              <span style={{ fontWeight: 700, color: '#1D9BF0' }}>Flow</span>
            </span>
          </Link>

          <span className="navbar-divider" aria-hidden="true" />
          <div className="navbar-tbc">
            <TbcLogo compact />
          </div>
        </div>

        <div className="navbar-right">
          <Dropdown
            trigger={() => (
              <button
                type="button"
                className="settings-trigger"
                aria-label={t.settings.title}
                title={t.settings.title}
              >
                <Settings2 size={17} />
              </button>
            )}
          >
            {() => (
              <div>
                <span className="dropdown-section-label">{t.settings.language}</span>
                <div className="settings-segment">
                  <button
                    type="button"
                    className={`settings-pill ${lang === 'en' ? 'active' : ''}`}
                    onClick={() => setLang('en')}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`settings-pill ${lang === 'ka' ? 'active' : ''}`}
                    onClick={() => setLang('ka')}
                  >
                    ქართული
                  </button>
                </div>

                <div className="dropdown-divider" />

                <span className="dropdown-section-label">{t.settings.theme}</span>
                <div className="settings-segment">
                  <button
                    type="button"
                    className={`settings-pill ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => setTheme('light')}
                  >
                    <Sun size={14} />
                    {t.settings.light}
                  </button>
                  <button
                    type="button"
                    className={`settings-pill ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => setTheme('dark')}
                  >
                    <Moon size={14} />
                    {t.settings.dark}
                  </button>
                </div>
              </div>
            )}
          </Dropdown>

          <Link to="/login" className="navbar-auth-btn">
            <Button variant="ghost" size="sm">
              {t.nav.login}
            </Button>
          </Link>

          <Link to="/profile">
            <Button variant="secondary" size="sm" aria-label={t.nav.profile}>
              <User size={16} />
              <span className="settings-trigger-label">{t.nav.profile}</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
