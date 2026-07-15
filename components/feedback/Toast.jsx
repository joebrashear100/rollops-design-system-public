import React from 'react';

const css = `
.ro-toast{ display:flex; gap:11px; width:360px; max-width:92vw; padding:13px 14px;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  box-shadow:var(--shadow-lg); }
.ro-toast__ic{ flex:none; width:20px; height:20px; display:inline-flex; margin-top:1px; }
.ro-toast__ic svg{ width:20px; height:20px; }
.ro-toast[data-tone="success"] .ro-toast__ic{ color:var(--green-500); }
.ro-toast[data-tone="info"] .ro-toast__ic{ color:var(--blue-500); }
.ro-toast[data-tone="warning"] .ro-toast__ic{ color:var(--amber-500); }
.ro-toast[data-tone="danger"] .ro-toast__ic{ color:var(--red-500); }
.ro-toast[data-tone="accent"] .ro-toast__ic{ color:var(--accent-500); }
.ro-toast__body{ flex:1; min-width:0; }
.ro-toast__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); }
.ro-toast__desc{ font-size:var(--text-sm); color:var(--text-muted); margin-top:2px; line-height:1.4; }
.ro-toast__action{ margin-top:9px; }
.ro-toast__x{ flex:none; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  width:22px; height:22px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center;
  margin:-2px -3px 0 0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-toast__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-toast__x svg{ width:15px; height:15px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-toast-css')) {
  const s = document.createElement('style'); s.id = 'ro-toast-css'; s.textContent = css;
  document.head.appendChild(s);
}

const X = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>);

/** Transient notification card. Render inside your own stack/region. */
export function Toast({ tone = 'neutral', icon = null, title, description, action = null, onClose, className = '', ...rest }) {
  return (
    <div className={`ro-toast ${className}`} data-tone={tone} role="status" {...rest}>
      {icon && <span className="ro-toast__ic">{icon}</span>}
      <div className="ro-toast__body">
        {title && <div className="ro-toast__title">{title}</div>}
        {description && <div className="ro-toast__desc">{description}</div>}
        {action && <div className="ro-toast__action">{action}</div>}
      </div>
      {onClose && <button type="button" className="ro-toast__x" aria-label="Dismiss" onClick={onClose}><X /></button>}
    </div>
  );
}
