import React from 'react';

const css = `
.ro-watch{ display:flex; gap:11px; padding:12px 13px; background:var(--surface);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-watch__eye{ flex:none; position:relative; width:26px; height:26px; border-radius:var(--radius-sm);
  background:var(--accent-tint); color:var(--accent-600); display:inline-flex; align-items:center; justify-content:center; }
.ro-watch__eye svg{ width:15px; height:15px; }
.ro-watch__live{ position:absolute; top:-2px; right:-2px; width:7px; height:7px; border-radius:50%;
  background:var(--accent-500); border:2px solid var(--surface); }
.ro-watch__live::after{ content:""; position:absolute; inset:-1px; border-radius:50%; background:var(--accent-500);
  opacity:.4; animation:ro-dotpulse 2s var(--ease-out) infinite; }
.ro-watch__body{ flex:1; min-width:0; }
.ro-watch__label{ display:flex; align-items:center; gap:7px; margin-bottom:4px; }
.ro-watch__overline{ display:inline-flex; align-items:center; gap:5px; font-family:var(--font-ui); font-size:var(--text-2xs); font-weight:var(--weight-bold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-accent); }
.ro-watch__overline svg{ width:12px; height:12px; }
.ro-watch__metric{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted); margin-top:5px; }
.ro-watch__text{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-body); line-height:1.4; }
.ro-watch__text b{ color:var(--text-strong); font-weight:var(--weight-semibold); }
.ro-watch__cta{ margin-top:9px; display:inline-flex; align-items:center; gap:5px; background:none; border:none; padding:0;
  cursor:pointer; font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-accent); letter-spacing:var(--tracking-tight); }
.ro-watch__cta svg{ width:14px; height:14px; transition:transform var(--duration-fast) var(--ease-standard); }
.ro-watch__cta:hover svg{ transform:translateX(2px); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-watch-css')) {
  const s = document.createElement('style'); s.id = 'ro-watch-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Eye = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="2.6" /></svg>);
const Arrow = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
const Spark = () => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z" /></svg>);

/** Ambient AI monitor — the named "Watch" insight (e.g. overdue containers). */
export function WatchInsight({ overline = 'Watch', metric, children, ctaLabel, onCta, live = true, className = '', ...rest }) {
  return (
    <div className={`ro-watch ${className}`} role="note" {...rest}>
      <span className="ro-watch__eye"><Eye />{live && <span className="ro-watch__live" />}</span>
      <div className="ro-watch__body">
        <div className="ro-watch__label"><span className="ro-watch__overline"><Spark />{overline}</span></div>
        <div className="ro-watch__text">{children}</div>
        {metric && <div className="ro-watch__metric">{metric}</div>}
        {ctaLabel && <button type="button" className="ro-watch__cta" onClick={onCta}>{ctaLabel}<Arrow /></button>}
      </div>
    </div>
  );
}
