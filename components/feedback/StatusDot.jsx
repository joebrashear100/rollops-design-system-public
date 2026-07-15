import React from 'react';

const css = `
.ro-dot{ display:inline-block; width:8px; height:8px; border-radius:50%; position:relative; flex:none; vertical-align:middle; }
.ro-dot[data-size="sm"]{ width:6px; height:6px; }
.ro-dot[data-size="lg"]{ width:10px; height:10px; }
.ro-dot[data-tone="neutral"]{ background:var(--stone-400); }
.ro-dot[data-tone="info"]{ background:var(--blue-500); }
.ro-dot[data-tone="success"]{ background:var(--green-500); }
.ro-dot[data-tone="warning"]{ background:var(--amber-500); }
.ro-dot[data-tone="danger"]{ background:var(--red-500); }
.ro-dot[data-tone="accent"]{ background:var(--accent-500); }
.ro-dot[data-ring="true"]{ box-shadow:0 0 0 3px color-mix(in srgb, currentColor 16%, transparent); }
.ro-dot[data-pulse="true"]::after{ content:""; position:absolute; inset:0; border-radius:50%;
  background:inherit; opacity:.4; animation:ro-dotpulse 1.8s var(--ease-out) infinite; }
@keyframes ro-dotpulse{ 0%{ transform:scale(1); opacity:.5; } 70%{ transform:scale(2.6); opacity:0; } 100%{ opacity:0; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-dot-css')) {
  const s = document.createElement('style'); s.id = 'ro-dot-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Bare status dot for dense rows, maps, and legends. Provide `label` for a11y. */
export function StatusDot({ tone = 'neutral', size = 'md', pulse = false, label, className = '', ...rest }) {
  return (
    <span className={`ro-dot ${className}`} data-tone={tone} data-size={size}
          data-pulse={pulse ? 'true' : undefined} role="img" aria-label={label} title={label} {...rest} />
  );
}
