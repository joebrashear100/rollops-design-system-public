import React from 'react';

/* Inject component CSS once (module load). Styles reference DS tokens. */
const css = `
.ro-btn{
  --_h: var(--field-height);
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  height:var(--_h); padding:0 14px; box-sizing:border-box;
  font-family:var(--font-ui); font-size:var(--text-base); font-weight:var(--weight-semibold);
  letter-spacing:var(--tracking-tight); line-height:1; white-space:nowrap;
  border-radius:var(--radius-md); border:1px solid transparent; cursor:pointer;
  text-decoration:none; user-select:none; position:relative;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard),
             color var(--duration-fast) var(--ease-standard),
             box-shadow var(--duration-fast) var(--ease-standard),
             transform var(--duration-fast) var(--ease-standard);
}
.ro-btn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-btn:active{ transform:translateY(0.5px); }
.ro-btn[disabled],.ro-btn[aria-disabled="true"]{ cursor:not-allowed; opacity:.5; }
.ro-btn[data-size="sm"]{ --_h:28px; padding:0 10px; font-size:var(--text-sm); gap:6px; border-radius:var(--radius-sm); }
.ro-btn[data-size="lg"]{ --_h:var(--field-height-lg); padding:0 20px; font-size:var(--text-lg); border-radius:var(--radius-lg); }
.ro-btn[data-block="true"]{ width:100%; }

/* primary */
.ro-btn[data-variant="primary"]{ background:var(--accent); color:var(--text-on-accent);
  box-shadow: inset 0 1px 0 0 rgba(255,255,255,.18), var(--shadow-xs); }
.ro-btn[data-variant="primary"]:hover{ background:var(--accent-hover); }
.ro-btn[data-variant="primary"]:active{ background:var(--accent-active); }

/* secondary */
.ro-btn[data-variant="secondary"]{ background:var(--surface); color:var(--text-strong);
  border-color:var(--border); box-shadow:var(--shadow-xs); }
.ro-btn[data-variant="secondary"]:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-btn[data-variant="secondary"]:active{ background:var(--surface-active); }

/* ghost */
.ro-btn[data-variant="ghost"]{ background:transparent; color:var(--text-body); }
.ro-btn[data-variant="ghost"]:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-btn[data-variant="ghost"]:active{ background:var(--surface-active); }

/* subtle (filled neutral) */
.ro-btn[data-variant="subtle"]{ background:var(--surface-sunken); color:var(--text-strong); }
.ro-btn[data-variant="subtle"]:hover{ background:var(--surface-active); }

/* danger */
.ro-btn[data-variant="danger"]{ background:var(--red-500); color:#fff;
  box-shadow: inset 0 1px 0 0 rgba(255,255,255,.16), var(--shadow-xs); }
.ro-btn[data-variant="danger"]:hover{ background:var(--red-600); }

.ro-btn__spinner{ width:14px; height:14px; border-radius:50%;
  border:2px solid currentColor; border-right-color:transparent;
  animation:ro-spin .6s linear infinite; }
@keyframes ro-spin{ to{ transform:rotate(360deg); } }
.ro-btn__ic{ display:inline-flex; align-items:center; }
.ro-btn__ic svg{ width:1em; height:1em; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-btn-css')) {
  const s = document.createElement('style'); s.id = 'ro-btn-css'; s.textContent = css;
  document.head.appendChild(s);
}

/**
 * RollOps primary action control. Renders <button> or <a> (when href set).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  loading = false,
  disabled = false,
  block = false,
  type = 'button',
  href,
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button';
  const isDisabled = disabled || loading;
  return (
    <Tag
      className={`ro-btn ${className}`}
      data-variant={variant}
      data-size={size}
      data-block={block ? 'true' : undefined}
      href={href}
      type={href ? undefined : type}
      disabled={Tag === 'button' ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="ro-btn__spinner" aria-hidden="true" />}
      {!loading && iconLeft && <span className="ro-btn__ic">{iconLeft}</span>}
      {children && <span>{children}</span>}
      {!loading && iconRight && <span className="ro-btn__ic">{iconRight}</span>}
    </Tag>
  );
}
