import React from 'react';

const css = `
.ro-select{ --_h:var(--field-height); position:relative; display:inline-flex; align-items:center; width:100%; }
.ro-select__el{
  appearance:none; -webkit-appearance:none; width:100%; height:var(--_h); box-sizing:border-box;
  padding:0 34px 0 12px; background:var(--surface); border:1px solid var(--border);
  border-radius:var(--radius-md); box-shadow:var(--shadow-xs);
  font-family:var(--font-ui); font-size:var(--text-base); color:var(--text-strong); cursor:pointer;
  transition:border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.ro-select__el:hover{ border-color:var(--border-strong); }
.ro-select__el:focus-visible{ outline:none; border-color:var(--accent); box-shadow:var(--shadow-focus); }
.ro-select[data-size="sm"]{ --_h:28px; }
.ro-select[data-size="sm"] .ro-select__el{ padding:0 30px 0 9px; font-size:var(--text-sm); }
.ro-select[data-size="lg"]{ --_h:var(--field-height-lg); }
.ro-select[data-size="lg"] .ro-select__el{ padding:0 38px 0 14px; font-size:var(--text-lg); }
.ro-select__el:disabled{ background:var(--surface-sunken); opacity:.7; cursor:not-allowed; }
.ro-select__chev{ position:absolute; right:11px; pointer-events:none; color:var(--text-muted);
  display:inline-flex; }
.ro-select__chev svg{ width:16px; height:16px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-select-css')) {
  const s = document.createElement('style'); s.id = 'ro-select-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/** Styled native <select>. Pass `options` or `children` (<option>s). */
export function Select({ size = 'md', options, placeholder, disabled = false, className = '', children, ...rest }) {
  return (
    <span className={`ro-select ${className}`} data-size={size}>
      <select className="ro-select__el" disabled={disabled} {...rest}>
        {placeholder && <option value="" disabled hidden>{placeholder}</option>}
        {options
          ? options.map((o) => {
              const opt = typeof o === 'string' ? { value: o, label: o } : o;
              return <option key={opt.value} value={opt.value}>{opt.label}</option>;
            })
          : children}
      </select>
      <span className="ro-select__chev"><Chevron /></span>
    </span>
  );
}
