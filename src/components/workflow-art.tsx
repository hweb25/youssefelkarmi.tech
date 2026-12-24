import type React from 'react'

/* Mini vector scenes for each stage, drawn on a 64 × 64 grid in black, white and greys. */
const W = '#f4f4f4', L = '#c4c4c4', M = '#808080', D = '#3e3e3e', K = '#141414'

export const SCENES: (() => React.ReactNode)[] = [
  // 0 Marketing: megaphone with sound waves
  () => (<>
    <path d="M13 27h9l19-11v32L22 37h-9z" fill={L} /><rect x="9" y="26" width="7" height="12" rx="2.5" fill={W} />
    <path d="M18 37l4 12h6l-3-12z" fill={M} /><path d="M41 16v32" stroke={D} strokeWidth="3" strokeLinecap="round" />
    <path d="M47 25a9 9 0 0 1 0 14" stroke={W} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M52 20a16 16 0 0 1 0 24" stroke={M} strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </>),
  // 1 Visit: browser with a cursor
  () => (<>
    <rect x="7" y="12" width="50" height="38" rx="5" fill={D} /><rect x="7" y="12" width="50" height="9" rx="5" fill={M} />
    <circle cx="13" cy="16.5" r="1.6" fill={W} /><circle cx="18" cy="16.5" r="1.6" fill={L} /><circle cx="23" cy="16.5" r="1.6" fill={L} />
    <rect x="12" y="26" width="18" height="12" rx="2" fill={M} /><rect x="33" y="26" width="18" height="3" rx="1.5" fill={L} />
    <rect x="33" y="32" width="12" height="3" rx="1.5" fill={M} /><rect x="12" y="42" width="39" height="3" rx="1.5" fill={M} />
    <path d="M37 33l14 6-6 2 5 7-3.5 2.5-5-7-4.5 4.5z" fill={W} stroke={K} strokeWidth="1.4" strokeLinejoin="round" />
  </>),
  // 2 Product: product card with a T-shirt and price
  () => (<>
    <rect x="13" y="8" width="38" height="48" rx="6" fill={D} /><rect x="17" y="12" width="30" height="27" rx="4" fill={M} />
    <path d="M25 17l5-2.5h4L39 17l4 5-4 2.5V35H25V24.5L21 22z" fill={W} />
    <rect x="17" y="43" width="18" height="3.5" rx="1.75" fill={L} /><rect x="17" y="49" width="11" height="3.5" rx="1.75" fill={W} />
    <circle cx="44" cy="49" r="4" fill={L} /><path d="M42.4 49h3.2M44 47.4v3.2" stroke={K} strokeWidth="1.4" strokeLinecap="round" />
  </>),
  // 3 Cart: basket with parcels
  () => (<>
    <rect x="22" y="14" width="12" height="10" rx="1.5" fill={W} /><rect x="33" y="10" width="13" height="14" rx="1.5" fill={L} />
    <path d="M13 22h40l-6 19H19z" fill={M} /><path d="M20 28h28M21 34h25" stroke={D} strokeWidth="1.6" />
    <path d="M6 14h6l7 27h29" stroke={L} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="23" cy="49" r="4.2" fill={W} /><circle cx="44" cy="49" r="4.2" fill={W} />
    <circle cx="23" cy="49" r="1.6" fill={D} /><circle cx="44" cy="49" r="1.6" fill={D} />
  </>),
  // 4 Payment: cards and a check
  () => (<>
    <rect x="14" y="13" width="38" height="25" rx="4" fill={M} transform="rotate(-8 33 25)" />
    <rect x="9" y="22" width="40" height="26" rx="4" fill={L} /><rect x="9" y="28" width="40" height="5" fill={K} />
    <rect x="13" y="37" width="8" height="6" rx="1.5" fill={W} /><rect x="25" y="39" width="14" height="2.6" rx="1.3" fill={M} />
    <circle cx="48" cy="46" r="9" fill={W} /><path d="M44 46l3 3 5.5-6" stroke={K} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
  // 5 Order: receipt with a badge
  () => (<>
    <path d="M16 8h30v46l-3.75-3-3.75 3-3.75-3-3.75 3-3.75-3-3.75 3-3.75-3L16 54z" fill={W} />
    <rect x="21" y="15" width="14" height="3.4" rx="1.7" fill={D} /><rect x="21" y="23" width="20" height="2.6" rx="1.3" fill={L} />
    <rect x="21" y="29" width="16" height="2.6" rx="1.3" fill={L} /><rect x="21" y="35" width="20" height="2.6" rx="1.3" fill={L} />
    <rect x="21" y="42" width="10" height="3.4" rx="1.7" fill={M} />
    <circle cx="46" cy="44" r="8" fill={D} /><path d="M42.6 44l2.4 2.4 4.4-4.8" stroke={W} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
  // 6 ERP: server rack and a growth chart
  () => (<>
    {[10, 24, 38].map((y) => (<g key={y}><rect x="8" y={y} width="30" height="11" rx="2.5" fill={D} />
      <circle cx="13" cy={y + 5.5} r="1.8" fill={W} /><circle cx="18" cy={y + 5.5} r="1.8" fill={M} /><rect x="23" y={y + 4.3} width="10" height="2.4" rx="1.2" fill={M} /></g>))}
    <rect x="42" y="36" width="5" height="13" rx="1.5" fill={M} /><rect x="49" y="28" width="5" height="21" rx="1.5" fill={L} /><rect x="56" y="20" width="5" height="29" rx="1.5" fill={W} />
    <path d="M38 16.5h6v10h4" stroke={L} strokeWidth="1.6" fill="none" />
  </>),
  // 7 Warehouse: shelves with boxes
  () => (<>
    <path d="M8 10v46M56 10v46" stroke={M} strokeWidth="3" strokeLinecap="round" /><path d="M8 31h48M8 52h48" stroke={M} strokeWidth="3" strokeLinecap="round" />
    <rect x="12" y="17" width="13" height="13" rx="1.5" fill={L} /><rect x="27" y="20" width="10" height="10" rx="1.5" fill={W} /><rect x="39" y="15" width="13" height="15" rx="1.5" fill={D} />
    <rect x="12" y="39" width="16" height="12" rx="1.5" fill={W} /><rect x="30" y="41" width="10" height="10" rx="1.5" fill={D} /><rect x="42" y="37" width="10" height="14" rx="1.5" fill={L} />
    <path d="M18.5 17v5M45.5 15v5M20 39v4" stroke={M} strokeWidth="1.6" />
  </>),
  // 8 Shipping: truck on the road
  () => (<>
    <path d="M4 52h56" stroke={M} strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
    <path d="M2 24h8M0 31h7M3 38h6" stroke={M} strokeWidth="2" strokeLinecap="round" />
    <rect x="12" y="16" width="30" height="25" rx="2.5" fill={W} /><path d="M42 23h9l7 9v9H42z" fill={L} />
    <path d="M45 26h5l4.5 6H45z" fill={K} /><rect x="16" y="22" width="12" height="3" rx="1.5" fill={L} />
    <circle cx="22" cy="44" r="5" fill={D} /><circle cx="50" cy="44" r="5" fill={D} /><circle cx="22" cy="44" r="1.8" fill={W} /><circle cx="50" cy="44" r="1.8" fill={W} />
  </>),
  // 9 Delivery: house with a parcel at the door
  () => (<>
    <path d="M10 30L32 12l22 18" fill="none" stroke={D} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M15 28v24h34V28L32 15z" fill={L} /><rect x="27" y="36" width="10" height="16" rx="1.5" fill={K} />
    <rect x="38" y="42" width="14" height="12" rx="1.5" fill={W} /><path d="M45 42v12M38 47h14" stroke={M} strokeWidth="1.6" />
    <circle cx="50" cy="20" r="7" fill={W} /><path d="M47 20l2.2 2.2 4-4.4" stroke={K} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
  // 10 Customer service: agent with headset, chat and a return parcel
  () => (<>
    <circle cx="24" cy="24" r="10" fill={L} /><path d="M8 54c1.5-11 8-16 16-16s14.5 5 16 16z" fill={D} />
    <path d="M13 25a11 11 0 0 1 22 0" stroke={W} strokeWidth="3" fill="none" strokeLinecap="round" />
    <rect x="10" y="23" width="5" height="9" rx="2.5" fill={W} /><rect x="33" y="23" width="5" height="9" rx="2.5" fill={W} />
    <path d="M35 31c0 4-3 6-8 6" stroke={W} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M42 8h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-6l-5 4v-4h-3a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4z" fill={W} />
    <circle cx="45" cy="15.5" r="1.6" fill={K} /><circle cx="49" cy="15.5" r="1.6" fill={K} /><circle cx="53" cy="15.5" r="1.6" fill={K} />
    <rect x="44" y="38" width="16" height="14" rx="1.5" fill={M} /><path d="M52 38v14" stroke={D} strokeWidth="1.6" />
    <path d="M47 33h-6m0 0l3-3m-3 3l3 3" stroke={L} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
  // 11 CRM: customer profile connected to others
  () => (<>
    <path d="M44 16L52 10M44 46l8 6M47 31h10" stroke={M} strokeWidth="1.6" />
    <circle cx="53" cy="9" r="4" fill={L} /><circle cx="53" cy="53" r="4" fill={M} /><circle cx="58" cy="31" r="4" fill={W} />
    <rect x="6" y="12" width="40" height="40" rx="6" fill={D} /><circle cx="26" cy="27" r="7" fill={W} />
    <path d="M14 46c1.5-7 6-10 12-10s10.5 3 12 10z" fill={L} />
  </>),
  // 12 Loyalty: medal with a star
  () => (<>
    <path d="M20 6h9l5 16h-9zM44 6h-9l-5 16h9z" fill={M} /><path d="M24 6h3l5 16h-3z" fill={D} />
    <circle cx="32" cy="38" r="17" fill={L} /><circle cx="32" cy="38" r="12.5" fill={D} />
    <path d="M32 29l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L32 43.3l-5.6 2.9 1.1-6.2L23 35.6l6.2-.9z" fill={W} />
  </>),
  // 13 Messages: chat bubbles and a notification
  () => (<>
    <path d="M22 18h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-4v7l-8-7H22a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5z" fill={M} />
    <path d="M10 10h28a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H20l-8 7v-7h-2a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill={W} />
    <circle cx="16" cy="21.5" r="2.4" fill={K} /><circle cx="24" cy="21.5" r="2.4" fill={K} /><circle cx="32" cy="21.5" r="2.4" fill={K} />
    <circle cx="52" cy="14" r="6" fill={L} /><circle cx="52" cy="14" r="2.4" fill={K} />
  </>),
  // 14 Repeat: shopping bag inside a loop
  () => (<>
    <path d="M52 32a20 20 0 1 1-6-14.2" stroke={M} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M47 9l0.5 9.5-9.5-0.5" stroke={M} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 26h22l-2 20H23z" fill={W} /><path d="M26 26v-3a6 6 0 0 1 12 0v3" stroke={D} strokeWidth="2.6" fill="none" />
    <path d="M28 34l3 3 6-6" stroke={K} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
]

/* Small filled emblems for the marketing sources (24 × 24 grid). */
export const EMBLEMS: (() => React.ReactNode)[] = [
  () => (<><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke={W} strokeWidth="2.4" /><path d="M15.5 15.5L21 21" stroke={W} strokeWidth="2.8" strokeLinecap="round" /></>), // SEO
  () => (<><circle cx="12" cy="12" r="9" fill={M} /><path d="M12 5.5l1.5 4.9 4.9 1.6-4.9 1.6L12 18.5l-1.5-4.9L5.6 12l4.9-1.6z" fill={W} /></>), // GEO
  () => (<><circle cx="6" cy="12" r="3.2" fill={W} /><circle cx="18" cy="6" r="3.2" fill={L} /><circle cx="18" cy="18" r="3.2" fill={L} /><path d="M8.6 10.6l6.8-3.4M8.6 13.4l6.8 3.4" stroke={M} strokeWidth="2" /></>), // social
  () => (<><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill={W} /><path d="M4 7l8 6 8-6" stroke={D} strokeWidth="1.8" fill="none" /></>), // email
  () => (<><rect x="6" y="3" width="12" height="19" rx="1.5" fill={L} /><rect x="9" y="6" width="6" height="6" rx="1" fill={M} /><circle cx="15" cy="14.5" r="1.3" fill={K} /></>), // door to door
  () => (<><rect x="4" y="6" width="16" height="12" rx="4" fill={W} /><circle cx="9.5" cy="12" r="1.6" fill={K} /><circle cx="14.5" cy="12" r="1.6" fill={K} /><path d="M12 6V3" stroke={L} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="2.6" r="1.4" fill={L} /></>), // AI chat
  () => (<><path d="M5 14v-2a7 7 0 0 1 14 0v2" stroke={W} strokeWidth="2.2" fill="none" /><rect x="3.5" y="12.5" width="4.5" height="7" rx="2" fill={L} /><rect x="16" y="12.5" width="4.5" height="7" rx="2" fill={L} /><path d="M18 19.5c0 1.5-2 2.5-5 2.5" stroke={M} strokeWidth="1.6" fill="none" /></>), // call centre
]
