interface SocialCircleLinksProps {
  variant?: 'hero' | 'footer';
  className?: string;
}

const SOCIAL_CHANNELS = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1A1vj2ryKD/',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://youtube.com/@bhatkantiexpress-ak?si=N6bIAALhNvuesWIe',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://whatsapp.com/channel/bhatkantiexpress',
  },
] as const;

function SocialIconSvg({ id, className = 'w-4 h-4' }: { id: string; className?: string }) {
  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        className={className}
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9.5L15.2 12L10 14.5V9.5Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M13.5 21V13.2H16.2L16.6 10.1H13.5V8.1C13.5 7.2 13.8 6.6 15.1 6.6H16.7V3.8C16.4 3.8 15.4 3.7 14.3 3.7C11.9 3.7 10.3 5.1 10.3 7.8V10.1H7.6V13.2H10.3V21H13.5Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 11.7A8.5 8.5 0 0 1 8.1 19.3L3.5 20.5L4.8 16.1A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M9.3 8.8C9.6 8.3 10 8.3 10.3 8.8L11 10.1C11.2 10.4 11.1 10.7 10.8 11L10.3 11.5C10.9 12.6 11.7 13.4 12.8 14L13.3 13.5C13.6 13.2 13.9 13.1 14.2 13.3L15.5 14C16 14.3 16 14.7 15.5 15C14.7 15.6 13.4 15.8 11.6 14.7C9.8 13.6 8.7 11.8 8.6 10.4C8.5 9.7 8.9 9.2 9.3 8.8Z" />
    </svg>
  );
}

export function SocialCircleLinks({ variant = 'footer', className = '' }: SocialCircleLinksProps) {
  const circleStyle =
    variant === 'hero'
      ? 'w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white hover:bg-ochre-400 hover:border-ochre-400 hover:text-sahyadri-950 shadow-md'
      : 'w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-ochre-400 hover:border-ochre-400 hover:text-sahyadri-950';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Bhatkanti Express Social Media">
      {SOCIAL_CHANNELS.map((ch) => (
        <a
          key={ch.id}
          href={ch.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ch.name}
          title={ch.name}
          className={`inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 ${circleStyle}`}
        >
          <SocialIconSvg id={ch.id} className="w-[18px] h-[18px]" />
        </a>
      ))}
    </div>
  );
}
