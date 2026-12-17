export default function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 24" fill="none" aria-hidden="true">
      <line x1="0" y1="12" x2="160" y2="12" stroke="#C6AE83" strokeWidth="0.7" opacity="0.7" />
      <path
        d="M80 12 C 72 5, 60 4, 52 9 M80 12 C 88 5, 100 4, 108 9"
        stroke="#A6AA95"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path d="M60 7.2 C 56 4.4, 52 4.6, 50 7 C 53 8.6, 57 8.4, 60 7.2 Z" fill="#A6AA95" opacity="0.75" />
      <path d="M100 7.2 C 104 4.4, 108 4.6, 110 7 C 107 8.6, 103 8.4, 100 7.2 Z" fill="#A6AA95" opacity="0.75" />
      <circle cx="80" cy="11" r="3.4" fill="#C6AE83" />
      <circle cx="80" cy="10.2" r="1.4" fill="#FAF8F3" opacity="0.8" />
      <circle cx="66" cy="10.4" r="1.5" fill="#C8A49B" />
      <circle cx="94" cy="10.4" r="1.5" fill="#C8A49B" />
    </svg>
  );
}
