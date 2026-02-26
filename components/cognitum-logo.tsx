export function CognitumLogo({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="270.38 270.38 313.84 313.84"
      className={className}
      aria-label="Cognitum logo"
    >
      <rect x="275.91" y="275.91" width="302.77" height="302.77" fill="#004B6D" />
      <path
        fill="#FEFEFE"
        fillRule="nonzero"
        d="M275.91 270.38l308.31 0 0 313.84 -313.84 0 0 -313.84 5.53 0zm297.24 11.07l-291.71 0 0 291.71 291.71 0 0 -291.71z"
      />
      <polygon
        fill="#FEFEFE"
        fillRule="nonzero"
        points="417.9,398.4 398.4,398.4 398.4,456.2 456.2,456.2 456.2,435.6 435.4,435.6 435.4,419 472.8,419 472.8,472.8 381.8,472.8 381.8,381.8 417.9,381.8"
      />
      <path
        fill="#FEFEFE"
        fillRule="nonzero"
        d="M417.9 518.46l-81.77 0 0 -182.32 81.77 0 0 16.6 -65.16 0 0 149.12 65.16 0 0 16.6zm100.56 -100.54l0 100.54 -81.77 0 0 -16.6 65.16 0 0 -83.94 16.6 0z"
      />
      <circle fill="white" cx="464.81" cy="391.66" r="9.87" />
    </svg>
  );
}
