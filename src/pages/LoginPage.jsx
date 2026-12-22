import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { AlertBanner } from '../components/ui/Feedback';
import './AuthPages.css';

export function LoginPage() {
  const { t, loginDemo } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('nino.beridze@example.com');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(t.auth.errorEmail);
      return;
    }
    if (password.length < 6) {
      setError(t.auth.errorPassword);
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      loginDemo(email);
      setLoading(false);
      navigate('/profile');
    }, 350);
  };

  return (
    <div className="auth-wrapper">
      <Card padding="lg" className="auth-card">
        <div style={{ marginBottom: '20px' }}>
          <span className="badge badge-neutral" style={{ marginBottom: '10px' }}>
            {t.common.demoBadge}
          </span>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800 }}>{t.auth.loginTitle}</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {t.auth.loginSubtitle}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error && <AlertBanner variant="error">{error}</AlertBanner>}

          <Input
            id="login-email"
            type="email"
            label={t.auth.email}
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <Input
            id="login-password"
            type="password"
            label={t.auth.password}
            icon={Lock}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            required
          />

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            <input type="checkbox" defaultChecked />
            <span>{t.auth.rememberMe}</span>
          </label>

          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? t.common.loading : t.auth.loginButton}
          </Button>

          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            {t.auth.demoNote}
          </p>
        </form>

        <div className="auth-footer">
          {t.auth.noAccount}{' '}
          <Link to="/register">{t.nav.register}</Link>
        </div>
      </Card>
    </div>
  );
}
