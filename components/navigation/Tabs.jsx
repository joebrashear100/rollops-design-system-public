import React from 'react';

const css = `
.ro-tabs{ display:flex; align-items:center; gap:2px; border-bottom:1px solid var(--border-subtle); }
.ro-tab{ position:relative; display:inline-flex; align-items:center; gap:7px; height:38px; padding:0 12px;
  border:none; background:transparent; cursor:pointer; font-family:var(--font-ui); font-size:var(--text-sm);
  font-weight:var(--weight-semibold); letter-spacing:var(--tracking-tight); color:var(--text-muted);
  border-radius:var(--radius-sm) var(--radius-sm) 0 0;
  transition:color var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard); }
.ro-tab svg{ width:15px; height:15px; }
.ro-tab:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-tab:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-tab[aria-selected="true"]{ color:var(--text-strong); }
.ro-tab[aria-selected="true"]::after{ content:""; position:absolute; left:8px; right:8px; bottom:-1px; height:2px;
  background:var(--accent-500); border-radius:2px 2px 0 0; }
.ro-tab__count{ display:inline-flex; align-items:center; justify-content:center; min-width:18px; height:18px;
  padding:0 5px; border-radius:var(--radius-full); background:var(--surface-sunken); color:var(--text-muted);
  font-family:var(--font-mono); font-size:var(--text-2xs); font-weight:var(--weight-medium); }
.ro-tab[aria-selected="true"] .ro-tab__count{ background:var(--accent-tint); color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-tabs-css')) {
  const s = document.createElement('style'); s.id = 'ro-tabs-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Underline tabs. Controlled via value/onChange. Items may carry a count + icon. */
export function Tabs({ items = [], value, onChange, className = '', ...rest }) {
  return (
    <div className={`ro-tabs ${className}`} role="tablist" {...rest}>
      {items.map((it) => {
        const tab = typeof it === 'string' ? { value: it, label: it } : it;
        const active = value === tab.value;
        return (
          <button key={tab.value} type="button" className="ro-tab" role="tab" aria-selected={active}
                  onClick={() => onChange && onChange(tab.value)}>
            {tab.icon}{tab.label}
            {tab.count != null && <span className="ro-tab__count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
