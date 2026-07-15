import React from 'react';

const css = `
.ro-suggest{ display:flex; align-items:center; gap:11px; padding:10px 11px 10px 12px;
  background:var(--accent-tint); border:1px solid var(--accent-tint-border); border-radius:var(--radius-lg); }
.ro-suggest__spark{ flex:none; display:inline-flex; align-items:center; justify-content:center;
  width:26px; height:26px; border-radius:var(--radius-sm); background:var(--surface); color:var(--accent-500);
  box-shadow:var(--shadow-xs); }
.ro-suggest__spark svg{ width:15px; height:15px; }
.ro-suggest__body{ flex:1; min-width:0; }
.ro-suggest__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.25; }
.ro-suggest__title b{ color:var(--text-accent); font-weight:var(--weight-bold); }
.ro-suggest__reason{ font-size:var(--text-xs); color:var(--text-muted); margin-top:1px;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ro-suggest__actions{ flex:none; display:flex; align-items:center; gap:6px; }
.ro-suggest__accept{ height:30px; padding:0 13px; border:none; border-radius:var(--radius-md);
  background:var(--accent); color:#fff; font-family:var(--font-ui); font-size:var(--text-sm);
  font-weight:var(--weight-semibold); cursor:pointer; transition:background var(--duration-fast) var(--ease-standard); }
.ro-suggest__accept:hover{ background:var(--accent-hover); }
.ro-suggest__dismiss{ width:30px; height:30px; border:none; background:transparent; color:var(--text-muted);
  border-radius:var(--radius-md); cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  transition:background var(--duration-fast), color var(--duration-fast); }
.ro-suggest__dismiss:hover{ background:rgba(255,255,255,.6); color:var(--text-strong); }
.ro-suggest__dismiss svg{ width:16px; height:16px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-suggest-css')) {
  const s = document.createElement('style'); s.id = 'ro-suggest-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Spark = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M12 3l1.6 4.8L18 9.4l-4.4 1.6L12 16l-1.6-5L6 9.4l4.4-1.6L12 3Z" /></svg>);
const X = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>);

/** One-tap AI suggestion (smart-assign). Discreet accent-tinted row. */
export function SmartSuggest({ title, reason, acceptLabel = 'Assign', onAccept, onDismiss, className = '', ...rest }) {
  return (
    <div className={`ro-suggest ${className}`} role="group" aria-label="Suggestion" {...rest}>
      <span className="ro-suggest__spark"><Spark /></span>
      <div className="ro-suggest__body">
        <div className="ro-suggest__title">{title}</div>
        {reason && <div className="ro-suggest__reason">{reason}</div>}
      </div>
      <div className="ro-suggest__actions">
        <button type="button" className="ro-suggest__accept" onClick={onAccept}>{acceptLabel}</button>
        {onDismiss && <button type="button" className="ro-suggest__dismiss" aria-label="Dismiss" onClick={onDismiss}><X /></button>}
      </div>
    </div>
  );
}
