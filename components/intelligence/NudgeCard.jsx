import React from 'react';

const css = `
.ro-nudge{ display:flex; gap:11px; padding:12px 13px; background:var(--surface);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-nudge__ic{ flex:none; width:30px; height:30px; border-radius:var(--radius-md);
  background:var(--accent-tint); color:var(--accent-600); display:inline-flex; align-items:center; justify-content:center; }
.ro-nudge__ic svg{ width:16px; height:16px; }
.ro-nudge__body{ flex:1; min-width:0; }
.ro-nudge__head{ display:flex; align-items:center; gap:8px; margin-bottom:5px; }
.ro-nudge__metric{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted);
  background:var(--surface-sunken); border-radius:var(--radius-sm); padding:1px 6px; }
.ro-nudge__text{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-body); line-height:1.45; }
.ro-nudge__text b{ color:var(--text-strong); font-weight:var(--weight-semibold); }
.ro-nudge__foot{ display:flex; align-items:center; flex-wrap:wrap; gap:10px; row-gap:6px; margin-top:10px; }
.ro-nudge__btn{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 12px; border:1px solid var(--border);
  background:var(--surface); color:var(--text-strong); border-radius:var(--radius-md); cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  transition:background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard); }
.ro-nudge__btn:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-nudge__btn svg{ width:14px; height:14px; }
.ro-nudge__owner{ display:inline-flex; align-items:center; gap:5px; font-size:var(--text-xs); color:var(--text-muted); }
.ro-nudge__owner svg{ width:13px; height:13px; }
.ro-nudge__x{ margin-left:auto; border:none; background:transparent; color:var(--text-subtle); cursor:pointer;
  width:26px; height:26px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center; }
.ro-nudge__x:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-nudge__x svg{ width:15px; height:15px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-nudge-css')) {
  const s = document.createElement('style'); s.id = 'ro-nudge-css'; s.textContent = css;
  document.head.appendChild(s);
}

const ArrowR = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
const X = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>);

/**
 * Ambient missed-revenue / idle-asset nudge. Observes quietly and ROUTES the
 * work to a person — it never acts on the customer itself.
 */
export function NudgeCard({ icon = null, children, metric, actionLabel = 'Hand to office', owner = 'office', onAction, onDismiss, className = '', ...rest }) {
  return (
    <div className={`ro-nudge ${className}`} role="note" {...rest}>
      {icon && <span className="ro-nudge__ic">{icon}</span>}
      <div className="ro-nudge__body">
        <div className="ro-nudge__head">
          <AiLabelInline />
          {metric && <span className="ro-nudge__metric">{metric}</span>}
          {onDismiss && <button type="button" className="ro-nudge__x" aria-label="Dismiss" onClick={onDismiss}><X /></button>}
        </div>
        <div className="ro-nudge__text">{children}</div>
        <div className="ro-nudge__foot">
          <button type="button" className="ro-nudge__btn" onClick={onAction}>{actionLabel}<ArrowR /></button>
          <span className="ro-nudge__owner"><Person />Routes to {owner}</span>
        </div>
      </div>
    </div>
  );
}

const Person = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.2" /><path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" /></svg>);

function AiLabelInline() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 'var(--text-2xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-accent)' }}>
      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z" /></svg>
      Intelligence
    </span>
  );
}
