const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />,
  gallery: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" />
    </>
  ),
  star: <path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.4l-5.1 2.8L8 13.6 3.8 9.7l5.7-.7z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  sparkle: <path d="M12 3.5l1.9 5.2 5.1 1.8-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.8z" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
    </>
  ),
  edit: <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />,
  hand: (
    <path d="M8 21v-5.5L5.2 12a1.6 1.6 0 0 1 2.3-2.2L9 11.3V4.6a1.5 1.5 0 0 1 3 0V10m0-3.4a1.5 1.5 0 0 1 3 0V10m0-2a1.5 1.5 0 0 1 3 0v6.5c0 3.6-2.3 6.5-5 6.5" />
  ),
  foot: (
    <>
      <path d="M8.5 21c-2.4 0-3.4-2-2.9-5 .6-3.4 1-6 3-8.4 1.6-2 4.7-1.6 5.1 1 .4 2.6-1 4.4-1.6 7-.6 2.5-.7 5.4-3.6 5.4Z" />
      <circle cx="15.8" cy="4.2" r="1.3" />
      <circle cx="18.7" cy="6" r="1" />
    </>
  ),
  duo: (
    <>
      <path d="M6 20v-4l-2-2.6a1.3 1.3 0 0 1 2-1.6l1 1V7a1.2 1.2 0 0 1 2.4 0v4.5M9.4 9a1.2 1.2 0 0 1 2.4 0v3c0 3-1.6 6-4.4 6" />
      <path d="M16 20.5c-1.9 0-2.7-1.6-2.3-4 .5-2.7.8-4.8 2.4-6.7 1.3-1.6 3.8-1.3 4.1.8.3 2-.8 3.5-1.3 5.6-.5 2-.6 4.3-2.9 4.3Z" />
    </>
  ),
  fiber: (
    <>
      <path d="M7 21V9.5a5 5 0 0 1 10 0V21" />
      <path d="M10 21v-9.5a2 2 0 0 1 4 0V21" />
    </>
  ),
  refresh: (
    <>
      <path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1" />
      <path d="M17.5 3v4h-4M6.5 21v-4h4" />
    </>
  ),
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z" />
      <path d="M9.5 20.5v-6h5v6" />
    </>
  ),
  studio: (
    <>
      <path d="M4 9.5h16l-1.4-4.6A1.5 1.5 0 0 0 17.2 4H6.8a1.5 1.5 0 0 0-1.4.9Z" />
      <path d="M5.5 9.5v10.5h13V9.5M10 20v-5h4v5" />
    </>
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  upload: (
    <>
      <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9" />
      <path d="M4.5 14.5v3A2 2 0 0 0 6.5 19.5h11a2 2 0 0 0 2-2v-3" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4Z" />
      <path d="M9 8.5h6M9 12h6M9 15.5h3" />
    </>
  ),
  pix: (
    <>
      <path d="m12 3.5 3.2 3.2L12 9.9 8.8 6.7Z" />
      <path d="m12 14.1 3.2 3.2-3.2 3.2-3.2-3.2Z" />
      <path d="m6.7 8.8 3.2 3.2-3.2 3.2L3.5 12Z" />
      <path d="m17.3 8.8 3.2 3.2-3.2 3.2-3.2-3.2Z" />
    </>
  ),
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  drop: <path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z" />,
  shield: <path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6l7-3Z" />,
  whatsapp: (
    <>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path
        d="M9 8.6c0 3.5 2.9 6.4 6.4 6.4l.9-1.7-2-1-1 .9a4.4 4.4 0 0 1-2.5-2.5l.9-1-1-2Z"
        fill="currentColor"
        strokeWidth="1"
      />
    </>
  ),
};

/** Ícone de traço único, 24×24, herda a cor do texto. */
export default function Icon({ name, size = 24, strokeWidth = 1.8, title, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {PATHS[name]}
    </svg>
  );
}
