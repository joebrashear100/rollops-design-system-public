import React from 'react';

const css = `
.ro-callout{ display:flex; gap:11px; padding:12px 14px; border-radius:var(--radius-lg);
  border:1px solid var(--border-subtle); background:var(--surface); }
.ro-callout__ic{ flex:none; width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center;
  color:var(--text-muted); margin-top:1px; }
.ro-callout__ic svg{ width:18px; height:18px; }
.ro-callout__body{ flex:1; min-width:0; }
.ro-callout__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); margin:0 0 2px; }
.ro-callout__text{ font-size:var(--text-sm); color:var(--text-body); line-height:var(--leading-normal); }
.ro-callout__actions{ display:flex; gap:8px; margin-top:10px; }
.ro-callout[data-tone="info"]{ background:var(--blue-tint); border-color:var(--blue-border); }
.ro-callout[data-tone="info"] .ro-callout__ic{ color:var(--blue-600); }
.ro-callout[data-tone="success"]{ background:var(--green-tint); border-color:var(--green-border); }
.ro-callout[data-tone="success"] .ro-callout__ic{ color:var(--green-600); }
.ro-callout[data-tone="warning"]{ background:var(--amber-tint); border-color:var(--amber-border); }
.ro-callout[data-tone="warning"] .ro-callout__ic{ color:var(--amber-600); }
.ro-callout[data-tone="danger"]{ background:var(--red-tint); border-color:var(--red-border); }
.ro-callout[data-tone="danger"] .ro-callout__ic{ color:var(--red-600); }
.ro-callout[data-tone="accent"]{ background:var(--accent-tint); border-color:var(--accent-tint-border); }
.ro-callout[data-tone="accent"] .ro-callout__ic{ color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-callout-css')) {
  const s = document.createElement('style'); s.id = 'ro-callout-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Inline message block — soft tinted surface, not a loud banner. */
export function Callout({ tone = 'neutral', icon = null, title, actions = null, children, className = '', ...rest }) {
  return (
    <div className={`ro-callout ${className}`} data-tone={tone} role="note" {...rest}>
      {icon && <span className="ro-callout__ic">{icon}</span>}
      <div className="ro-callout__body">
        {title && <p className="ro-callout__title">{title}</p>}
        {children && <div className="ro-callout__text">{children}</div>}
        {actions && <div className="ro-callout__actions">{actions}</div>}
      </div>
    </div>
  );
}
