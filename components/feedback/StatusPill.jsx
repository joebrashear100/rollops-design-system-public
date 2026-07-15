import React from 'react';

const css = `
.ro-pill{ display:inline-flex; align-items:center; gap:6px; height:22px; padding:0 9px 0 8px;
  border-radius:var(--radius-full); font-family:var(--font-ui); font-size:var(--text-xs);
  font-weight:var(--weight-semibold); letter-spacing:var(--tracking-tight); line-height:1; white-space:nowrap;
  border:1px solid transparent; }
.ro-pill[data-size="sm"]{ height:18px; font-size:var(--text-2xs); padding:0 7px 0 6px; gap:5px; }
.ro-pill[data-size="lg"]{ height:28px; font-size:var(--text-sm); padding:0 12px 0 10px; gap:7px; }
.ro-pill__dot{ width:6px; height:6px; border-radius:50%; flex:none; background:currentColor; position:relative; }
.ro-pill[data-size="lg"] .ro-pill__dot{ width:7px; height:7px; }
.ro-pill__dot[data-pulse="true"]::after{ content:""; position:absolute; inset:-3px; border-radius:50%;
  background:currentColor; opacity:.35; animation:ro-pulse 1.8s var(--ease-out) infinite; }
@keyframes ro-pulse{ 0%{ transform:scale(.6); opacity:.5; } 70%{ transform:scale(2.2); opacity:0; } 100%{ opacity:0; } }

.ro-pill[data-tone="neutral"]{ background:var(--stone-100); color:var(--stone-600); border-color:var(--stone-200); }
.ro-pill[data-tone="info"]{    background:var(--blue-tint);  color:var(--blue-600);  border-color:var(--blue-border); }
.ro-pill[data-tone="success"]{ background:var(--green-tint); color:var(--green-600); border-color:var(--green-border); }
.ro-pill[data-tone="warning"]{ background:var(--amber-tint); color:var(--amber-600); border-color:var(--amber-border); }
.ro-pill[data-tone="danger"]{  background:var(--red-tint);   color:var(--red-600);   border-color:var(--red-border); }
.ro-pill[data-tone="accent"]{  background:var(--accent-tint);color:var(--text-accent);border-color:var(--accent-tint-border); }
/* dot can carry its own status hue distinct from text via currentColor on the dot wrapper */
.ro-pill__label{ color:var(--text-strong); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-pill-css')) {
  const s = document.createElement('style'); s.id = 'ro-pill-css'; s.textContent = css;
  document.head.appendChild(s);
}

/**
 * Soft tinted status pill with a leading dot. The core RollOps status language —
 * quiet, never a loud badge.
 */
export function StatusPill({ tone = 'neutral', size = 'md', dot = true, pulse = false, children, className = '', ...rest }) {
  return (
    <span className={`ro-pill ${className}`} data-tone={tone} data-size={size} {...rest}>
      {dot && <span className="ro-pill__dot" data-pulse={pulse ? 'true' : undefined} />}
      {children}
    </span>
  );
}
