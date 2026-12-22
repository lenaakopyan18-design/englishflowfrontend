import { useEffect, useRef, useState } from 'react';
import './Dropdown.css';

export function Dropdown({ trigger, children, align = 'right', className = '' }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div className={`dropdown ${className}`} ref={containerRef}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger(open)}</div>
      {open && (
        <div
          className={`dropdown-menu ${align === 'left' ? 'dropdown-menu-left' : ''}`}
          role="menu"
        >
          {typeof children === 'function' ? children(() => setOpen(false)) : children}
        </div>
      )}
    </div>
  );
}
