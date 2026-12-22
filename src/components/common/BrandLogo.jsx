export function BrandLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="120" height="120" rx="28" fill="#1D9BF0" />
      <path d="M27 36H60V45H36.5V75H60V84H27V36Z" fill="#FFFFFF" />
      <path
        d="M36.5 56H48.5C53.5 56 56.5 53 59 46.5C61.5 40 65.5 36 73 36H94V45H73.5C68.5 45 66 47.5 63.5 53.5C61 60 56.5 65 48.5 65H36.5V56Z"
        fill="#FFFFFF"
      />
      <path d="M68 57H89V66H77.5V84H68V57Z" fill="#FFFFFF" />
    </svg>
  );
}
