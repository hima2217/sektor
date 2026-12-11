import React from 'react';
const paths={
 search:<><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
 heart:<path d="M12 20s-8.2-4.9-8.2-10.7c0-4.7 5.6-5.8 8.2-2.3 2.6-3.5 8.2-2.4 8.2 2.3C20.2 15.1 12 20 12 20Z"/>,
 bag:<><rect x="4.5" y="7" width="15" height="14" rx="2"/><path d="M8.5 8V5.5a3.5 3.5 0 0 1 7 0V8"/></>,
 menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,
 arrow:<path d="M4 12h15m-6-6 6 6-6 6"/>,
 filter:<><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="9" cy="18" r="2" fill="currentColor"/></>
};
export default function Icon({name}){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
