import React from 'react';

const css = `
.ro-check{ display:inline-flex; align-items:flex-start; gap:10px; cursor:pointer; user-select:none;
  font-family:var(--font-ui); font-size:var(--text-base); color:var(--text-body); }
.ro-check[data-disabled="true"]{ opacity:.5; cursor:not-allowed; }
.ro-check__box{ flex:none; width:18px; height:18px; margin-top:1px; border-radius:var(--radius-xs);
  border:1.5px solid var(--border-strong); background:var(--surface);
  display:inline-flex; align-items:center; justify-content:center; color:#fff;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard);
  box-shadow:var(--shadow-xs); }
.ro-check__box svg{ width:13px; height:13px; opacity:0; transform:scale(.6);
  transition:opacity var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-out); }
.ro-check input{ position:absolute; opacity:0; width:0; height:0; }
.ro-check input:checked + .ro-check__box,
.ro-check input:indeterminate + .ro-check__box{ background:var(--accent); border-color:var(--accent); }
.ro-check input:checked + .ro-check__box svg,
.ro-check input:indeterminate + .ro-check__box svg{ opacity:1; transform:scale(1); }
.ro-check input:focus-visible + .ro-check__box{ box-shadow:var(--shadow-focus); }
.ro-check__txt{ line-height:1.35; }
.ro-check__desc{ display:block; font-size:var(--text-xs); color:var(--text-muted); margin-top:2px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-check-css')) {
  const s = document.createElement('style'); s.id = 'ro-check-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Tick = ({ ind }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ind ? <path d="M5 12h14" /> : <path d="M20 6 9 17l-5-5" />}
  </svg>
);

/** Checkbox with optional label + description. Supports indeterminate. */
export function Checkbox({ label, description, checked, indeterminate = false, disabled = false, className = '', ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <label className={`ro-check ${className}`} data-disabled={disabled ? 'true' : undefined} style={{ position: 'relative' }}>
      <input ref={ref} type="checkbox" checked={checked} disabled={disabled} {...rest} />
      <span className="ro-check__box"><Tick ind={indeterminate} /></span>
      {(label || description) && (
        <span className="ro-check__txt">{label}
          {description && <span className="ro-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}
