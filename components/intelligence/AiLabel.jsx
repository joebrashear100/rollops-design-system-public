import React from 'react';

const css = `
.ro-ailabel{ display:inline-flex; align-items:center; gap:6px; font-family:var(--font-ui);
  font-size:var(--text-2xs); font-weight:var(--weight-bold); text-transform:uppercase;
  letter-spacing:var(--tracking-caps); color:var(--text-accent); line-height:1; }
.ro-ailabel svg{ width:13px; height:13px; }
.ro-ailabel[data-size="md"]{ font-size:var(--text-xs); }
.ro-ailabel[data-size="md"] svg{ width:15px; height:15px; }
.ro-ailabel[data-tone="muted"]{ color:var(--text-muted); }
.ro-ailabel[data-tone="muted"] svg{ color:var(--accent-500); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-ailabel-css')) {
  const s = document.createElement('style'); s.id = 'ro-ailabel-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Spark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z" />
    <path d="M19 14l.8 2.2 2.2.8-2.2.8L19 20l-.8-2.2-2.2-.8 2.2-.8L19 14Z" opacity=".7" />
  </svg>
);

/**
 * The consistent "RollOps Intelligence" marker — sparkle + tracked caps label.
 * Put it on every AI surface so they read as one named feature family.
 */
export function AiLabel({ children = 'Intelligence', size = 'sm', tone = 'accent', className = '', ...rest }) {
  return (
    <span className={`ro-ailabel ${className}`} data-size={size} data-tone={tone} {...rest}>
      <Spark />{children}
    </span>
  );
}
