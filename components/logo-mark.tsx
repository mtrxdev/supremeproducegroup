export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <rect width="120" height="120" fill="#f1ece3" />
      <g fill="none" stroke="#12110f" strokeWidth="4.5" strokeLinecap="round">
        <path d="M22 42 Q60 28 98 42" />
        <path d="M22 60 Q60 46 98 60" />
        <path d="M22 78 Q60 64 98 78" />
      </g>
      <g fill="#1f6b4a">
        <circle cx="40" cy="50" r="3.5" />
        <circle cx="60" cy="68" r="3.5" />
        <circle cx="80" cy="54" r="3.5" />
      </g>
    </svg>
  );
}
