import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  logo: <><path d="M12 2 21 7v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/><path d="m7.5 4.5 9 5v5.25l-4.5 2.5-4.5-2.5V9.5l9-5"/></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  left: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14"/></>,
  right: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M15 5v14"/></>,
  surface: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></>,
  wire: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 16 9m0-9-16 9m8-13.5v18"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  reset: <><path d="M4 11a8 8 0 1 1 2.4 6M4 5v6h6"/></>,
  isolate: <><path d="M9 3H5a2 2 0 0 0-2 2v4m12-6h4a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2h-4m-6 0H5a2 2 0 0 1-2-2v-4"/><circle cx="12" cy="12" r="3"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  layers: <><path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  activity: <path d="M2 12h5l3-7 4 14 3-7h5"/>,
  link: <><path d="M14 4h6v6m0-6-9 9m7 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></>,
  mouse: <><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/></>,
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
