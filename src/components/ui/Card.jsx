import './Card.css';

export function Card({
  children,
  padding = 'md',
  interactive = false,
  className = '',
  ...props
}) {
  const classes = [
    'card',
    padding !== 'none' ? `card-padding-${padding}` : '',
    interactive ? 'card-interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ title, description, action, className = '' }) {
  return (
    <div className={`card-header ${className}`}>
      <div>
        {title && <h3 className="card-title">{title}</h3>}
        {description && <p className="card-description">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
