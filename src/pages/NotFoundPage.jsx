import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        padding: '24px 16px',
      }}
    >
      <Card
        padding="lg"
        style={{
          maxWidth: '480px',
          width: '100%',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--color-brand-soft)',
            color: 'var(--color-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Compass size={28} />
        </div>

        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3.25rem',
            fontWeight: 800,
            lineHeight: 1,
            color: 'var(--color-brand)',
          }}
        >
          404
        </div>

        <h1 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Page not found
        </h1>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '360px' }}>
          The page you are looking for does not exist or may have been moved. Return to the home
          page to continue learning.
        </p>

        <Link to="/" style={{ marginTop: '6px' }}>
          <Button size="md">
            <ArrowLeft size={16} />
            Back to Home
          </Button>
        </Link>
      </Card>
    </div>
  );
}
