// Two-ink drawings in a shared 160 by 120 frame.
function illustration(id) {
  const face = (x, y) =>
    `<g transform="translate(${x} ${y})"><path d="M-9 -3v4M9 -3v4M-5 5q5 6 10 0"/></g>`;
  const wheel = (x) =>
    `<circle cx="${x}" cy="85" r="12" fill="currentColor"/><circle cx="${x}" cy="85" r="5" fill="var(--paper)"/>`;
  const art = {
    project: `<path d="M57 46V30Q57 23 64 23H96Q103 23 103 30V46M66 45V32H94V45"/>
<rect x="25" y="43" width="110" height="54" rx="6" fill="currentColor"/>
<path stroke="var(--paper)" d="M26 64H134M42 58h12v16H42ZM106 58h12v16h-12Z" />
<path d="M34 34l-7-6m96 4 6-9m2 15 10-3"/>`,
    grill: `<path d="M64 69L48 104M96 69L113 104M55 90h51M48 49H23M112 49h25"/>
<path fill="currentColor" d="M36 49Q39 81 80 81Q121 81 124 49Z"/>
<ellipse cx="80" cy="48" rx="44" ry="7" fill="var(--paper)"/>
<path d="M57 45l9 9m6-11 10 11m6-11 10 10M62 33q6-5 0-10t0-9m18 20q6-6 0-12t0-12m19 23q6-5 0-10t0-9"/>
<circle cx="111" cy="101" r="8" fill="currentColor"/>`,
    lift: `<path fill="currentColor" d="M17 55H143V65H17Z"/>
<rect x="38" y="23" width="18" height="74" rx="6" fill="currentColor"/>
<rect x="104" y="23" width="18" height="74" rx="6" fill="currentColor"/>
<rect x="22" y="34" width="13" height="52" rx="5" fill="var(--paper)"/>
<rect x="125" y="34" width="13" height="52" rx="5" fill="var(--paper)"/>
<path d="M80 36V21M68 39l-6-10M92 39l6-10"/>`,
    hug: `<path fill="currentColor" d="M80 103C53 84 13 58 31 29Q50 4 80 36C104 0 142 26 129 55Q118 80 80 103Z"/>
 <g stroke="var(--paper)">${face(81, 48)}</g>
 <path fill="var(--paper)" d="M30 50Q6 83 64 85Q83 93 85 80Q98 70 79 68Q72 56 69 69Q34 72 30 50ZM130 49Q155 85 99 87Q86 89 88 80Q78 69 98 69Q104 56 108 68Q126 66 130 49Z"/>`,
    car: `<path fill="currentColor" d="M21 83Q15 55 42 55L60 34Q78 29 99 35L116 54Q144 57 139 82Q90 86 21 83Z"/>
 <path fill="var(--paper)" d="M51 55L65 39H78V55ZM84 39H96L108 54H84Z"/>
 ${wheel(46)}${wheel(115)}<path stroke="var(--paper)" d="M87 62h6m33 3h7M26 66h5"/>
 <path d="M37 17q1 13 12 13-11 1-12 13-2-12-12-13 11-1 12-13ZM123 14q1 11 11 11-10 1-11 11-1-10-11-11 10-1 11-11Z"/>`,
    print: `<path fill="currentColor" d="M38 54L80 70V106L38 88Z"/>
 <path d="M38 54L80 39L122 55L80 70M122 55V89L80 106M85 77l31-12m-31 21 31-12m-31 21 31-12"/>
 <path fill="currentColor" d="M60 12h40v16H89L80 39 71 28H60Z"/><path d="M80 39v13l22 8M69 5h22M53 26l-8-4m62 5 8-5"/>`,
    day: `<circle cx="80" cy="60" r="31" fill="currentColor"/><g stroke="var(--paper)">${face(80, 59)}</g>
 ${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5} 80 60)" d="M80 21l${i % 2 ? 1 : -1} -${i % 2 ? 8 : 14}" stroke-width="4"/>`).join("")}`,
    wild: `<rect x="46" y="18" width="60" height="85" rx="6" fill="currentColor" transform="rotate(-12 76 60)"/>
 <g transform="rotate(17 86 60)"><rect x="56" y="16" width="60" height="88" rx="6" fill="var(--paper)"/>
 <path fill="currentColor" d="M86 36Q87 57 106 60Q88 62 86 83Q82 63 66 60Q84 56 86 36Z"/>
 <path d="M65 25v8m-4-4h8m38 57v8m-4-4h8"/></g>`,
  };
  return `<svg viewBox="0 0 160 120" aria-hidden="true" stroke="currentColor" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 80 60)">${art[id]}</g></svg>`;
}
