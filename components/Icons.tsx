import type { SVGProps } from "react";

const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24" };

export const Play = (p: SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" /></svg>);
export const Pause = (p: SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" /></svg>);
export const Back = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M15 18l-6-6 6-6" /></svg>);
export const Close = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Replay = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>);
export const Next = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M5 5l9 7-9 7V5Z" fill="currentColor" /><path d="M19 5v14" /></svg>);
export const Prev = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M19 5l-9 7 9 7V5Z" fill="currentColor" /><path d="M5 5v14" /></svg>);
export const Subs = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M7 15h4M14 15h3M7 11h2M12 11h5" /></svg>);
export const Mic = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>);
export const Speaker = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M11 5L6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>);
export const Bookmark = ({ filled, ...p }: SVGProps<SVGSVGElement> & { filled?: boolean }) => (<svg {...base} {...p}><path d="M6 3h12v18l-6-4-6 4V3Z" fill={filled ? "currentColor" : "none"} /></svg>);
export const Sparkle = (p: SVGProps<SVGSVGElement>) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7L12 2Z" /></svg>);
export const Home = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z" /></svg>);
export const Stars = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><circle cx="6" cy="7" r="1.5" /><circle cx="17" cy="5" r="1.5" /><circle cx="12" cy="13" r="2" /><circle cx="5" cy="18" r="1.5" /><circle cx="19" cy="17" r="1.5" /><path d="M6 7l6 6 5-8M12 13l-7 5M12 13l7 4" opacity=".5" /></svg>);
export const Cards = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><rect x="4" y="6" width="13" height="15" rx="2" /><path d="M8 3h11a2 2 0 0 1 2 2v13" /></svg>);
export const Globe = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>);
export const Settings = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="#000" /><circle cx="15" cy="12" r="2" fill="#000" /><circle cx="8" cy="18" r="2" fill="#000" /></svg>);
export const Info = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>);
export const Fullscreen = (p: SVGProps<SVGSVGElement>) => (<svg {...base} {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>);
