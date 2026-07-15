import React from 'react';

const css = `
.ro-stat{ display:flex; flex-direction:column; gap:6px; }
.ro-stat__label{ font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-semibold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-muted); }
.ro-stat__row{ display:flex; align-items:baseline; gap:7px; }
.ro-stat__value{ font-family:var(--font-display); font-weight:var(--weight-semibold);
  font-size:var(--display-sm); line-height:1; color:var(--text-strong); letter-spacing:var(--tracking-tight);
  font-variant-numeric:tabular-nums lining-nums; }
.ro-stat[data-mono="true"] .ro-stat__value{ font-family:var(--font-mono); font-weight:var(--weight-medium);
  letter-spacing:0; }
.ro-stat[data-size="sm"] .ro-stat__value{ font-size:var(--text-2xl); }
.ro-stat[data-size="lg"] .ro-stat__value{ font-size:var(--display-md); }
.ro-stat__unit{ font-family:var(--font-mono); font-size:var(--text-sm); color:var(--text-muted);
  font-weight:var(--weight-medium); }
.ro-stat__delta{ display:inline-flex; align-items:center; gap:3px; font-family:var(--font-ui);
  font-size:var(--text-xs); font-weight:var(--weight-semibold); }
.ro-stat__delta svg{ width:13px; height:13px; }
.ro-stat__delta[data-dir="up"]{ color:var(--green-600); }
.ro-stat__delta[data-dir="down"]{ color:var(--red-600); }
.ro-stat__delta[data-dir="flat"]{ color:var(--text-muted); }
.ro-stat__foot{ font-size:var(--text-xs); color:var(--text-subtle); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-stat-css')) {
  const s = document.createElement('style'); s.id = 'ro-stat-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'up' ? <path d="M7 17 17 7M9 7h8v8" />
      : dir === 'down' ? <path d="M7 7l10 10M9 17h8V9" />
      : <path d="M5 12h14" />}
  </svg>
);

/** Big metric readout. Space Grotesk by default; `mono` for live equipment data. */
export function StatReadout({ label, value, unit, delta, deltaDir = 'up', footnote, mono = false, size = 'md', className = '', ...rest }) {
  return (
    <div className={`ro-stat ${className}`} data-mono={mono ? 'true' : undefined} data-size={size} {...rest}>
      {label && <div className="ro-stat__label">{label}</div>}
      <div className="ro-stat__row">
        <span className="ro-stat__value">{value}</span>
        {unit && <span className="ro-stat__unit">{unit}</span>}
        {delta != null && (
          <span className="ro-stat__delta" data-dir={deltaDir}><Arrow dir={deltaDir} />{delta}</span>
        )}
      </div>
      {footnote && <div className="ro-stat__foot">{footnote}</div>}
    </div>
  );
}
