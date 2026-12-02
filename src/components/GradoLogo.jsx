import { useId } from 'react';

export default function GradoLogo({ className = '' }) {
  const uid = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="Grado ni Yano Logo"
    >
      <defs>
        <linearGradient id={`${uid}-maroon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a82e2e" />
          <stop offset="55%" stopColor="#841d1d" />
          <stop offset="100%" stopColor="#581010" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09a28" />
          <stop offset="100%" stopColor="#ffd56b" />
        </linearGradient>
        <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f3e6e6" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="124" fill={`url(#${uid}-maroon)`} />
      <rect
        x="10"
        y="10"
        width="492"
        height="492"
        rx="116"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="4"
      />
      <path
        d="M120 132 L384 132 L328 194 L208 194 L268 256 L192 256 L120 184 Z"
        fill={`url(#${uid}-wing)`}
      />
      <path
        d="M120 380 L192 308 L208 318 L328 318 L328 286 L256 286 L296 244 L392 244 L392 380 Z"
        fill={`url(#${uid}-wing)`}
      />
      <path
        d="M120 184 L178 242 L178 322 L120 380 Z"
        fill="#ffffff"
        fillOpacity="0.72"
      />
      <polygon points="344,194 404,132 404,218 352,218" fill={`url(#${uid}-gold)`} />
    </svg>
  );
}
