import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

export function Input({
  label,
  id,
  type = 'text',
  icon: Icon,
  helper,
  error,
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={`field ${className}`}>
      {label && (
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="field-control">
        {Icon && (
          <span className="field-icon">
            <Icon size={16} />
          </span>
        )}
        <input
          id={id}
          type={inputType}
          className={[
            'field-input',
            Icon ? 'has-icon' : '',
            isPassword ? 'has-action' : '',
            error ? 'field-input-error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="field-action-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && <span className="field-error">{error}</span>}
      {!error && helper && <span className="field-helper">{helper}</span>}
    </div>
  );
}
