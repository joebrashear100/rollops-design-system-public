import React from 'react';

const css = `
.ro-switch{ display:inline-flex; align-items:center; gap:10px; cursor:pointer; user-select:none;
  font-family:var(--font-ui); font-size:var(--text-base); color:var(--text-body); }
.ro-switch[data-disabled="true"]{ opacity:.5; cursor:not-allowed; }
.ro-switch input{ position:absolute; opacity:0; width:0; height:0; }
.ro-switch__track{ position:relative; flex:none; width:38px; height:22px; border-radius:var(--radius-full);
  background:var(--stone-300); transition:background var(--duration-base) var(--ease-standard);
  box-shadow:inset 0 1px 2px rgba(28,25,23,.12); }
.ro-switch__thumb{ position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%;
  background:#fff; box-shadow:var(--shadow-sm);
  transition:transform var(--duration-base) var(--ease-out); }
.ro-switch input:checked + .ro-switch__track{ background:var(--accent); }
.ro-switch input:checked + .ro-switch__track .ro-switch__thumb{ transform:translateX(16px); }
.ro-switch input:focus-visible + .ro-switch__track{ box-shadow:var(--shadow-focus); }
.ro-switch[data-size="lg"] .ro-switch__track{ width:48px; height:28px; }
.ro-switch[data-size="lg"] .ro-switch__thumb{ width:24px; height:24px; }
.ro-switch[data-size="lg"] input:checked + .ro-switch__track .ro-switch__thumb{ transform:translateX(20px); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-switch-css')) {
  const s = document.createElement('style'); s.id = 'ro-switch-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** On/off toggle for instant-apply settings. */
export function Switch({ label, size = 'md', checked, disabled = false, className = '', ...rest }) {
  return (
    <label className={`ro-switch ${className}`} data-size={size} data-disabled={disabled ? 'true' : undefined}
           style={{ position: 'relative' }}>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} {...rest} />
      <span className="ro-switch__track"><span className="ro-switch__thumb" /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
