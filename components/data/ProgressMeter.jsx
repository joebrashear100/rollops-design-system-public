import React from 'react';

const css = `
.ro-meter{ display:flex; flex-direction:column; gap:6px; }
.ro-meter__top{ display:flex; align-items:baseline; justify-content:space-between; gap:10px; }
.ro-meter__label{ font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-semibold);
  color:var(--text-muted); text-transform:uppercase; letter-spacing:var(--tracking-caps); }
.ro-meter__val{ font-family:var(--font-mono); font-size:var(--text-xs); color:var(--text-strong);
  font-variant-numeric:tabular-nums; }
.ro-meter__track{ height:8px; border-radius:var(--radius-full); background:var(--stone-200); overflow:hidden; }
.ro-meter[data-size="sm"] .ro-meter__track{ height:5px; }
.ro-meter[data-size="lg"] .ro-meter__track{ height:12px; }
.ro-meter__fill{ height:100%; border-radius:inherit; background:var(--accent-500);
  transition:width var(--duration-slow) var(--ease-out); }
.ro-meter__fill[data-tone="success"]{ background:var(--green-500); }
.ro-meter__fill[data-tone="warning"]{ background:var(--amber-500); }
.ro-meter__fill[data-tone="danger"]{ background:var(--red-500); }
.ro-meter__fill[data-tone="info"]{ background:var(--blue-500); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-meter-css')) {
  const s = document.createElement('style'); s.id = 'ro-meter-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Horizontal fill meter — container capacity, route progress, utilization. */
export function ProgressMeter({ value = 0, max = 100, tone = 'accent', label, valueText, showValue = false, size = 'md', className = '', ...rest }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={`ro-meter ${className}`} data-size={size} role="progressbar"
         aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} {...rest}>
      {(label || showValue || valueText) && (
        <div className="ro-meter__top">
          {label && <span className="ro-meter__label">{label}</span>}
          {(valueText || showValue) && <span className="ro-meter__val">{valueText || `${Math.round(pct)}%`}</span>}
        </div>
      )}
      <div className="ro-meter__track">
        <div className="ro-meter__fill" data-tone={tone} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
