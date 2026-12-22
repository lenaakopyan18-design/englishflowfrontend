import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { TbcLogo } from '../common/TbcLogo';
import './Footer.css';

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-brand-name" style={{ letterSpacing: '-0.02em' }}>
            <span style={{ fontWeight: 600 }}>English</span>{' '}
            <span style={{ fontWeight: 700, color: '#1D9BF0' }}>Flow</span>
          </span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/grammar">{t.nav.grammar}</Link>
          <Link to="/vocabulary">{t.nav.vocabulary}</Link>
          <Link to="/reading">{t.nav.reading}</Link>
          <Link to="/exercises">{t.nav.exercises}</Link>
          <Link to="/assistant">{t.nav.assistant}</Link>
          <Link to="/profile">{t.nav.profile}</Link>
        </nav>

        <div className="footer-partner">
          <TbcLogo compact />
        </div>
      </div>
    </footer>
  );
}
