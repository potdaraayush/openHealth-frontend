const paths = {
  logo: <><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" strokeLinecap="round" /></>,
  home: <><path d="M2 9L8 3l6 6" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 7v7h3v-4h2v4h3V7" /></>,
  chat: <><path d="M2 4a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H6l-4 2V4z" /></>,
  file: <><rect x="3" y="1" width="10" height="14" rx="1.5" /><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" /></>,
  upload: <><path d="M8 12V4M5 7l3-3 3 3" strokeLinecap="round" strokeLinejoin="round" /><path d="M3 13h10" strokeLinecap="round" /></>,
  settings: <><circle cx="8" cy="8" r="2.5" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4" strokeLinecap="round" /></>,
  cpu: <><rect x="4" y="4" width="8" height="8" rx="1" /><path d="M6 4V2M10 4V2M6 14v-2M10 14v-2M4 6H2M4 10H2M14 6h-2M14 10h-2" /></>,
  send: <><path d="M14 2L2 7l5 2 2 5 5-12z" /><path d="M7 9l3-3" strokeLinecap="round" /></>,
  search: <><circle cx="6.5" cy="6.5" r="4" /><path d="M11 11l2.5 2.5" strokeLinecap="round" /></>,
  trash: <><path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 10h8l1-10" strokeLinecap="round" strokeLinejoin="round" /></>,
  check: <><path d="M3 8l3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  x: <><path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" /></>,
  plus: <><path d="M8 2v12M2 8h12" strokeLinecap="round" /></>,
  chevron_right: <><path d="M5 3l6 5-6 5" strokeLinecap="round" strokeLinejoin="round" /></>,
  chevron_down: <><path d="M3 5l5 6 5-6" strokeLinecap="round" strokeLinejoin="round" /></>,
  eye: <><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" /><circle cx="8" cy="8" r="2" /></>,
  eye_off: <><path d="M1 1l14 14M6.5 6.6A2 2 0 009.4 9.5M9.9 9.9C9 10.6 8.5 11 8 11c-4 0-7-3-7-3a13 13 0 013.1-3.1M12 5.3A13 13 0 0115 8s-3 5-7 5a6 6 0 01-1.6-.2" strokeLinecap="round" /></>,
  doc: <><rect x="3" y="1" width="10" height="14" rx="1.5" /><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" /></>,
  clock: <><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" strokeLinecap="round" /></>,
  alert: <><path d="M8 2L1 13h14L8 2z" /><path d="M8 7v3M8 12v.5" strokeLinecap="round" /></>,
  activity: <><path d="M1 8h3l2-5 3 10 2-5 2 2h2" strokeLinecap="round" strokeLinejoin="round" /></>,
  logout: <><path d="M10 2h3a1 1 0 011 1v10a1 1 0 01-1 1h-3M7 11l4-4-4-4M11 8H2" strokeLinecap="round" strokeLinejoin="round" /></>,
  user: <><circle cx="8" cy="5" r="3" /><path d="M1 14c0-3.3 3.1-6 7-6s7 2.7 7 6" strokeLinecap="round" /></>,
  key: <><circle cx="5.5" cy="8" r="3.5" /><path d="M9 8h5M12 6v4" strokeLinecap="round" /></>,
  refresh: <><path d="M13 4A6 6 0 102 8" strokeLinecap="round" /><path d="M2 3v5h5" strokeLinecap="round" strokeLinejoin="round" /></>,
  github: null,
};

export default function Icon({ name, size = 16, color = "currentColor", strokeWidth = 1.5 }) {
  if (name === "github") return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
