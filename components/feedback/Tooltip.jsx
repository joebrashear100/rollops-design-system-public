import React from 'react';

const css = `
.ro-tip-wrap{ position:relative; display:inline-flex; }
.ro-tip{ position:absolute; z-index:60; left:50%; transform:translateX(-50%) translateY(4px);
  bottom:calc(100% + 8px); padding:6px 9px; background:var(--stone-900); color:#fff;
  font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-medium); line-height:1.3;
  border-radius:var(--radius-sm); white-space:nowrap; box-shadow:var(--shadow-lg);
  opacity:0; pointer-events:none; transition:opacity var(--duration-fast) var(--ease-standard),
  transform var(--duration-fast) var(--ease-out); }
.ro-tip[data-open="true"]{ opacity:1; transform:translateX(-50%) translateY(0); }
.ro-tip[data-side="bottom"]{ bottom:auto; top:calc(100% + 8px); }
.ro-tip__arrow{ position:absolute; left:50%; margin-left:-4px; width:8px; height:8px; background:var(--stone-900);
  transform:rotate(45deg); bottom:-4px; }
.ro-tip[data-side="bottom"] .ro-tip__arrow{ bottom:auto; top:-4px; }
.ro-tip__kbd{ margin-left:6px; font-family:var(--font-mono); font-size:10px; color:var(--stone-400); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-tip-css')) {
  const s = document.createElement('style'); s.id = 'ro-tip-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Lightweight hover/focus tooltip. Wrap any focusable element. */
export function Tooltip({ content, side = 'top', shortcut, children, className = '', ...rest }) {
  const [open, setOpen] = React.useState(false);
  return (
    <span className={`ro-tip-wrap ${className}`}
          onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
          onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} {...rest}>
      {children}
      <span className="ro-tip" role="tooltip" data-open={open ? 'true' : undefined} data-side={side}>
        {content}{shortcut && <span className="ro-tip__kbd">{shortcut}</span>}
        <span className="ro-tip__arrow" />
      </span>
    </span>
  );
}
