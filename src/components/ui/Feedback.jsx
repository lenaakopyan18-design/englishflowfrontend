import { AlertCircle, CheckCircle2, Info, Inbox, X } from 'lucide-react';
import './Feedback.css';

export function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={22} />
      </div>
      {title && <h3 className="empty-state-title">{title}</h3>}
      {description && <p className="empty-state-desc">{description}</p>}
      {action && <div style={{ marginTop: '6px' }}>{action}</div>}
    </div>
  );
}

export function AlertBanner({ variant = 'info', children, className = '' }) {
  const Icon =
    variant === 'success'
      ? CheckCircle2
      : variant === 'error' || variant === 'warning'
      ? AlertCircle
      : Info;

  return (
    <div className={`alert-banner alert-banner-${variant} ${className}`} role="alert">
      <Icon size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
      <div>{children}</div>
    </div>
  );
}

export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ToastList({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((item) => {
        const Icon =
          item.type === 'success'
            ? CheckCircle2
            : item.type === 'error'
            ? AlertCircle
            : Info;
        const iconColor =
          item.type === 'success'
            ? 'var(--color-success)'
            : item.type === 'error'
            ? 'var(--color-danger)'
            : 'var(--color-brand)';

        return (
          <div key={item.id} className={`toast-item toast-${item.type}`}>
            <Icon size={16} color={iconColor} style={{ flexShrink: 0 }} />
            <span>{item.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => onDismiss(item.id)}
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
