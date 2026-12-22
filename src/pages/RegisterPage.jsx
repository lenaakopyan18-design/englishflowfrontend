import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { AlertBanner } from '../components/ui/Feedback';
import './AuthPages.css';

export function RegisterPage() {
  const { t, registerDemo } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.trim().length < 2) {
      setError(t.auth.errorName);
      return;
    }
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
      registerDemo({ name, email });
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
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800 }}>{t.auth.registerTitle}</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {t.auth.registerSubtitle}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error && <AlertBanner variant="error">{error}</AlertBanner>}

          <Input
            id="reg-name"
            type="text"
            label={t.auth.fullName}
            icon={User}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Nino Beridze"
            required
          />

          <Input
            id="reg-email"
            type="email"
            label={t.auth.email}
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="name@example.com"
            required
          />

          <Input
            id="reg-password"
            type="password"
            label={t.auth.password}
            icon={Lock}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="••••••••"
            required
          />

          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? t.common.loading : t.auth.registerButton}
          </Button>

          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            {t.auth.demoNote}
          </p>
        </form>

        <div className="auth-footer">
          {t.auth.hasAccount}{' '}
          <Link to="/login">{t.nav.login}</Link>
        </div>
      </Card>
    </div>
  );
}
