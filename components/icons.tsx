type IconProps = { className?: string };

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <path d="M4.2 11.8 L11.8 4.2 M6.2 4.2 H11.8 V9.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPlay({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
      <path d="M5 3.2 L13 8 L5 12.8 Z" fill="currentColor" />
    </svg>
  );
}

export function IconPause({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
      <path d="M4.5 3 H7 V13 H4.5 Z M9 3 H11.5 V13 H9 Z" fill="currentColor" />
    </svg>
  );
}

export function IconPrev({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="18" height="18" aria-hidden>
      <path d="M10.5 3.5 L5.5 8 L10.5 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconNext({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="18" height="18" aria-hidden>
      <path d="M5.5 3.5 L10.5 8 L5.5 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSound({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
      <path d="M3 6.2 H5.4 L8.4 3.6 V12.4 L5.4 9.8 H3 Z" fill="currentColor" />
      <path d="M10.2 6.1 C10.9 6.6 11.3 7.3 11.3 8 C11.3 8.7 10.9 9.4 10.2 9.9" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12 4.6 C13.2 5.5 13.9 6.7 13.9 8 C13.9 9.3 13.2 10.5 12 11.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconMuted({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
      <path d="M3 6.2 H5.4 L8.4 3.6 V12.4 L5.4 9.8 H3 Z" fill="currentColor" />
      <path d="M10.2 6.2 L13.6 9.6 M13.6 6.2 L10.2 9.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
