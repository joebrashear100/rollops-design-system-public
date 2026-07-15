import React from 'react';

const css = `
.ro-dialog__backdrop{ position:fixed; inset:0; z-index:80; background:rgba(28,25,23,.38);
  backdrop-filter:blur(2px); -webkit-backdrop-filter:blur(2px);
  display:flex; align-items:center; justify-content:center; padding:24px;
  animation:ro-fade var(--duration-base) var(--ease-standard); }
@keyframes ro-fade{ from{ opacity:0; } to{ opacity:1; } }
.ro-dialog{ width:480px; max-width:100%; max-height:88vh; display:flex; flex-direction:column;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-xl);
  box-shadow:var(--shadow-xl); overflow:clip;
  animation:ro-pop var(--duration-base) var(--ease-out); }
@keyframes ro-pop{ from{ opacity:0; transform:translateY(8px) scale(.98); } to{ opacity:1; transform:none; } }
.ro-dialog[data-size="sm"]{ width:380px; }
.ro-dialog[data-size="lg"]{ width:640px; }
.ro-dialog__head{ display:flex; align-items:flex-start; gap:12px; padding:18px 20px 14px; }
.ro-dialog__titles{ flex:1; min-width:0; }
.ro-dialog__title{ font-family:var(--font-display); font-size:var(--text-xl); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.2; }
.ro-dialog__sub{ font-size:var(--text-sm); color:var(--text-muted); margin-top:3px; }
.ro-dialog__x{ flex:none; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  width:30px; height:30px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center;
  margin:-4px -4px 0 0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-dialog__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-dialog__x svg{ width:18px; height:18px; }
.ro-dialog__body{ padding:0 20px 4px; overflow:auto; }
.ro-dialog__foot{ display:flex; align-items:center; justify-content:flex-end; gap:8px;
  padding:16px 20px; margin-top:8px; border-top:1px solid var(--border-subtle); background:var(--surface-sunken); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-dialog-css')) {
  const s = document.createElement('style'); s.id = 'ro-dialog-css'; s.textContent = css;
  document.head.appendChild(s);
}

const X = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
  strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>);

/** Centered modal. Controlled via `open`; render `footer` for actions. */
export function Dialog({ open, onClose, title, subtitle, footer = null, size = 'md', children, className = '', ...rest }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ro-dialog__backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}>
      <div className={`ro-dialog ${className}`} role="dialog" aria-modal="true" data-size={size} {...rest}>
        <div className="ro-dialog__head">
          <div className="ro-dialog__titles">
            {title && <div className="ro-dialog__title">{title}</div>}
            {subtitle && <div className="ro-dialog__sub">{subtitle}</div>}
          </div>
          {onClose && <button type="button" className="ro-dialog__x" aria-label="Close" onClick={onClose}><X /></button>}
        </div>
        <div className="ro-dialog__body">{children}</div>
        {footer && <div className="ro-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
