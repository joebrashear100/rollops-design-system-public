import React from 'react';

const css = `
.ro-card{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  box-shadow:var(--shadow-xs); overflow:clip; }
.ro-card[data-elevated="true"]{ box-shadow:var(--shadow-md); border-color:transparent; }
.ro-card[data-interactive="true"]{ cursor:pointer; transition:box-shadow var(--duration-base) var(--ease-standard),
  border-color var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard); }
.ro-card[data-interactive="true"]:hover{ box-shadow:var(--shadow-md); border-color:var(--border); transform:translateY(-1px); }
.ro-card[data-interactive="true"]:active{ transform:translateY(0); }
.ro-card__head{ display:flex; align-items:center; gap:12px; padding:14px 16px; border-bottom:1px solid var(--border-subtle); }
.ro-card__titles{ flex:1; min-width:0; }
.ro-card__title{ font-family:var(--font-display); font-size:var(--text-lg); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.2; }
.ro-card__sub{ font-size:var(--text-sm); color:var(--text-muted); margin-top:2px; }
.ro-card__actions{ flex:none; display:flex; align-items:center; gap:6px; }
.ro-card__body{ padding:16px; }
.ro-card[data-flush="true"] .ro-card__body{ padding:0; }
.ro-card__foot{ padding:12px 16px; border-top:1px solid var(--border-subtle); background:var(--surface-sunken);
  display:flex; align-items:center; gap:10px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-card-css')) {
  const s = document.createElement('style'); s.id = 'ro-card-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Surface container with optional header / footer. The default content shell. */
export function Card({
  title, subtitle, actions = null, footer = null,
  elevated = false, interactive = false, flush = false,
  children, className = '', ...rest
}) {
  const hasHead = title || subtitle || actions;
  return (
    <div className={`ro-card ${className}`} data-elevated={elevated ? 'true' : undefined}
         data-interactive={interactive ? 'true' : undefined} data-flush={flush ? 'true' : undefined} {...rest}>
      {hasHead && (
        <div className="ro-card__head">
          <div className="ro-card__titles">
            {title && <div className="ro-card__title">{title}</div>}
            {subtitle && <div className="ro-card__sub">{subtitle}</div>}
          </div>
          {actions && <div className="ro-card__actions">{actions}</div>}
        </div>
      )}
      <div className="ro-card__body">{children}</div>
      {footer && <div className="ro-card__foot">{footer}</div>}
    </div>
  );
}
