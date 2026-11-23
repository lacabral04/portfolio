// Small hand-drawn style stroke icons. Decorative unless given a label.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Download = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth={2.4} {...p}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const Star = ({ fill = "#FFC845", size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={fill} stroke="#1F3A5F" strokeWidth="1.8" strokeLinejoin="round" {...p}>
    <path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
  </svg>
);

export const Mail = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export const Briefcase = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5h6v2" />
  </svg>
);

export const Code = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
  </svg>
);

export const Chart = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
);

export const Cloud = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <path d="M7 18h10a4 4 0 00.6-7.96A6 6 0 006.2 9.1 4.5 4.5 0 007 18z" />
  </svg>
);

export const Copy = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth={2.4} {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
  </svg>
);

export const Check = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth={2.6} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Pin = ({ fill = "#FF9E8F", ...p }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill={fill} stroke="#1F3A5F" strokeWidth="2" {...p}>
    <path d="M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11z" />
    <circle cx="12" cy="10" r="2.2" fill="#fff" />
  </svg>
);

export const Bus = (p) => (
  <svg width="46" height="32" viewBox="0 0 44 30" aria-hidden="true" fill="none" stroke="#1F3A5F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="4" width="38" height="18" rx="5" fill="#FFC845" />
    <path d="M3 12h38M14 4v8M25 4v8" />
    <circle cx="12" cy="24" r="3.5" fill="#fff" />
    <circle cx="32" cy="24" r="3.5" fill="#fff" />
  </svg>
);

export const Sun = (p) => (
  <svg width="38" height="38" viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <circle cx="12" cy="12" r="4.5" fill="#FFC845" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
  </svg>
);

export const Moon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...p}>
    <path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z" fill="#BFE0FF" />
  </svg>
);

export const DoodleArrow = (p) => (
  <svg width="90" height="60" viewBox="0 0 90 60" {...base} strokeWidth={2.4} {...p}>
    <path d="M80 4C66 18 46 26 22 38" />
    <path d="M30 28l-9 10 12 3" />
  </svg>
);

export const groupIcons = { chart: Chart, code: Code, cloud: Cloud };
