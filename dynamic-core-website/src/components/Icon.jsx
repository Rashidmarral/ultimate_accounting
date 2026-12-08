const paths = {
  road: <><path d="M8 3 3 21M16 3l5 18" /><path d="M12 4v3M12 11v3M12 18v3" /></>,
  sidewalk: <><path d="M3 20h18M5 20V9l7-5 7 5v11" /><path d="M9 20v-6h6v6" /></>,
  cone: <><path d="M12 3 7 19h10L12 3Z" /><path d="M9.5 12h5M4 21h16" /></>,
  asphalt: <><rect x="3" y="13" width="18" height="6" rx="1" /><path d="M6 13V9h12v4M9 9V6h6v3" /></>,
  excavator: <><path d="M3 18h12M5 18v-4h8v4" /><circle cx="7" cy="20" r="1" /><circle cx="12" cy="20" r="1" /><path d="m13 14 4-9 4 3-3 6" /></>,
  pipe: <><path d="M3 8h8v8h10" /><path d="M3 5v6M21 13v6" /></>,
  shield: <><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  team: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.3c3 0 6 1.2 6 4.7" /></>,
  doc: <><path d="M6 3h9l4 4v14H6V3Z" /><path d="M14 3v5h5M9 13h7M9 17h7" /></>,
  tax: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></>,
  licence: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.5-2 5.5-2 6 0M14 10h4M14 14h4" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  whatsapp: <><path d="M3 21l1.500-4.500A9 9 0 1 1 8 20L3 21Z" /><path d="M9 9c0 3 3 6 6 6l1.500-1.500-2.500-1.500-1 1c-1-.5-2-1.500-2.500-2.500l1-1L10.500 7.500 9 9Z" /></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12 5 5 9-10" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.500" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>,
};

export const iconNames = Object.keys(paths);

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
