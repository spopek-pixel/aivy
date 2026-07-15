const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function DropIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c3.5 4 6.5 7.8 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10.8 8.5 7 12 3Z" />
    </svg>
  );
}

export function SunIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" />
    </svg>
  );
}

export function LeafIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M19 5c-8 0-14 5-14 13 8 0 13-5 13-13Z" />
      <path d="M6 19c2-4 5-7 9-9" />
    </svg>
  );
}

export function ThermoIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z" />
    </svg>
  );
}

export function SproutIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21V11" />
      <path d="M12 11C12 6 8 4 4 4c0 4.5 2.5 7 8 7Z" />
      <path d="M12 13c0-3.6 2.7-5.4 6.5-5.4 0 3.9-2.3 5.9-6.5 5.9Z" />
    </svg>
  );
}

export function BloomIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 9.6c-1.6-2-4.5-2-4.5.6s2.9 2.6 4.5.6M12 9.6c1.6-2 4.5-2 4.5.6s-2.9 2.6-4.5.6M12 14.4c-1.6 2-4.5 2-4.5-.6s2.9-2.6 4.5-.6M12 14.4c1.6 2 4.5 2 4.5-.6s-2.9-2.6-4.5-.6" />
    </svg>
  );
}

export function RootIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v7" />
      <path d="M12 10c-2.5 1-3.5 3-3.5 6M12 10c2.5 1 3.5 3 3.5 6M12 10c-1.2 3-1.2 6.5 0 11M9 15c-1.5.5-2.5 1.8-2.7 3.6M15 15c1.5.5 2.5 1.8 2.7 3.6" />
    </svg>
  );
}

export function VineIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20c4-1 4-5 8-6s4-5 8-6" />
      <circle cx="6.5" cy="18.5" r="1.3" />
      <circle cx="12.2" cy="13.7" r="1.3" />
      <circle cx="18" cy="7.5" r="1.3" />
    </svg>
  );
}

export function CanopyIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2c-4 3-8 6.4-8 10.8A5.5 5.5 0 0 0 12 15a5.5 5.5 0 0 0 8-2.2C20 8.4 16 5 12 2Z" />
      <path d="M12 15v7" />
    </svg>
  );
}

export function ArrowIcon(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V17M8 7.6v.02M12 17v-3.8c0-1.5 1-2.4 2.2-2.4 1.2 0 1.8.9 1.8 2.4V17" />
    </svg>
  );
}

export function XIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}
