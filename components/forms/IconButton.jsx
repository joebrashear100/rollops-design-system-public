import React from 'react';

const css = `
.ro-iconbtn{
  --_s: var(--field-height);
  display:inline-flex; align-items:center; justify-content:center;
  width:var(--_s); height:var(--_s); padding:0; box-sizing:border-box;
  border-radius:var(--radius-md); border:1px solid transparent; cursor:pointer;
  color:var(--text-body); background:transparent;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard),
             color var(--duration-fast) var(--ease-standard),
             box-shadow var(--duration-fast) var(--ease-standard);
}
.ro-iconbtn svg{ width:18px; height:18px; }
.ro-iconbtn[data-size="sm"]{ --_s:28px; border-radius:var(--radius-sm); }
.ro-iconbtn[data-size="sm"] svg{ width:16px; height:16px; }
.ro-iconbtn[data-size="lg"]{ --_s:var(--field-height-lg); border-radius:var(--radius-lg); }
.ro-iconbtn[data-size="lg"] svg{ width:22px; height:22px; }
.ro-iconbtn:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-iconbtn:active{ background:var(--surface-active); }
.ro-iconbtn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-iconbtn[disabled]{ opacity:.45; cursor:not-allowed; }
.ro-iconbtn[data-variant="secondary"]{ background:var(--surface); border-color:var(--border); box-shadow:var(--shadow-xs); }
.ro-iconbtn[data-variant="secondary"]:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-iconbtn[data-variant="primary"]{ background:var(--accent); color:var(--text-on-accent); }
.ro-iconbtn[data-variant="primary"]:hover{ background:var(--accent-hover); }
.ro-iconbtn[data-active="true"]{ background:var(--accent-tint); color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-iconbtn-css')) {
  const s = document.createElement('style'); s.id = 'ro-iconbtn-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Icon-only button. `label` is required for accessibility. */
export function IconButton({
  variant = 'ghost', size = 'md', label, active = false,
  disabled = false, className = '', children, ...rest
}) {
  return (
    <button
      type="button"
      className={`ro-iconbtn ${className}`}
      data-variant={variant}
      data-size={size}
      data-active={active ? 'true' : undefined}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
