import React from 'react';

const css = `
.ro-seg{ display:inline-flex; align-items:center; gap:2px; padding:3px; background:var(--surface-sunken);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-seg__opt{ position:relative; display:inline-flex; align-items:center; justify-content:center; gap:6px;
  height:30px; padding:0 12px; border:none; background:transparent; cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  letter-spacing:var(--tracking-tight); color:var(--text-muted); border-radius:var(--radius-md);
  transition:color var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard); }
.ro-seg__opt svg{ width:15px; height:15px; }
.ro-seg__opt:hover{ color:var(--text-strong); }
.ro-seg__opt[aria-pressed="true"]{ background:var(--surface); color:var(--text-strong);
  box-shadow:var(--shadow-sm); }
.ro-seg__opt:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-seg[data-size="lg"] .ro-seg__opt{ height:40px; padding:0 18px; font-size:var(--text-base); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-seg-css')) {
  const s = document.createElement('style'); s.id = 'ro-seg-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Segmented control — pick one of 2–4 labelled options. Controlled via value/onChange. */
export function SegmentedControl({ options = [], value, onChange, size = 'md', className = '', ...rest }) {
  return (
    <div className={`ro-seg ${className}`} role="group" data-size={size} {...rest}>
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o;
        const active = value === opt.value;
        return (
          <button key={opt.value} type="button" className="ro-seg__opt" aria-pressed={active}
                  onClick={() => onChange && onChange(opt.value)}>
            {opt.icon}{opt.label && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
