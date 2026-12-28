import { useApp } from '../../context/AppContext';

export const TBC_EDUCATION_URL = 'https://tbcbank.ge/ka/tbc-education';

export function TbcLogo({ compact = false, className = '' }) {
  const { t, theme } = useApp();

  return (
    <a
      href={TBC_EDUCATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.brand.tbcAria}
      title="TBC Education"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 4px',
        borderRadius: '8px',
        transition: 'opacity 150ms ease',
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}tbc-logo.png`}
        alt="TBC"
        style={{
          height: compact ? '22px' : '28px',
          width: 'auto',
          display: 'block',
          objectFit: 'contain',
          filter: theme === 'dark' ? 'brightness(1.28) contrast(1.05)' : 'none',
        }}
      />
    </a>
  );
}
