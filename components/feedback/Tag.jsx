import React from 'react';

const css = `
.ro-tag{ display:inline-flex; align-items:center; gap:6px; height:22px; padding:0 8px;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-sm);
  font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-medium);
  color:var(--text-body); line-height:1; white-space:nowrap; }
.ro-tag[data-mono="true"]{ font-family:var(--font-mono); font-weight:var(--weight-medium);
  letter-spacing:var(--tracking-mono); color:var(--text-strong); font-variant-numeric:tabular-nums; }
.ro-tag[data-size="sm"]{ height:18px; font-size:var(--text-2xs); padding:0 6px; gap:4px; }
.ro-tag[data-size="lg"]{ height:28px; font-size:var(--text-sm); padding:0 11px; }
.ro-tag__ic{ display:inline-flex; color:var(--text-muted); }
.ro-tag__ic svg{ width:13px; height:13px; }
.ro-tag__x{ display:inline-flex; align-items:center; justify-content:center; width:15px; height:15px;
  margin-right:-3px; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  border-radius:var(--radius-xs); padding:0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-tag__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-tag__x svg{ width:12px; height:12px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-tag-css')) {
  const s = document.createElement('style'); s.id = 'ro-tag-css'; s.textContent = css;
  document.head.appendChild(s);
}

const X = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
       strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
);

/** Neutral chip — labels, filters, and (with `mono`) container IDs. */
export function Tag({ mono = false, size = 'md', icon = null, onRemove, children, className = '', ...rest }) {
  return (
    <span className={`ro-tag ${className}`} data-mono={mono ? 'true' : undefined} data-size={size} {...rest}>
      {icon && <span className="ro-tag__ic">{icon}</span>}
      {children}
      {onRemove && <button type="button" className="ro-tag__x" aria-label="Remove" onClick={onRemove}><X /></button>}
    </span>
  );
}
