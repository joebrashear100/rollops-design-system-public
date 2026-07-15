import React from 'react';

const css = `
.ro-avatar{ position:relative; display:inline-flex; align-items:center; justify-content:center; flex:none;
  width:32px; height:32px; border-radius:var(--radius-full); overflow:visible;
  font-family:var(--font-display); font-size:13px; font-weight:var(--weight-semibold);
  letter-spacing:0; color:#fff; user-select:none; }
.ro-avatar[data-size="sm"]{ width:24px; height:24px; font-size:11px; }
.ro-avatar[data-size="lg"]{ width:44px; height:44px; font-size:17px; }
.ro-avatar[data-size="xl"]{ width:56px; height:56px; font-size:21px; }
.ro-avatar__img{ width:100%; height:100%; border-radius:inherit; object-fit:cover; }
.ro-avatar__ini{ width:100%; height:100%; border-radius:inherit; display:flex; align-items:center; justify-content:center; }
.ro-avatar__status{ position:absolute; right:-1px; bottom:-1px; width:11px; height:11px; border-radius:50%;
  border:2px solid var(--surface); }
.ro-avatar[data-size="lg"] .ro-avatar__status,.ro-avatar[data-size="xl"] .ro-avatar__status{ width:13px; height:13px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-avatar-css')) {
  const s = document.createElement('style'); s.id = 'ro-avatar-css'; s.textContent = css;
  document.head.appendChild(s);
}

const SWATCHES = [
  ['#e8f1f9', '#245f97'], // blue
  ['#e8f4ee', '#15784e'], // green
  ['#faf2da', '#8f610e'], // amber
  ['#f1edf7', '#5b4b86'], // muted violet (rare)
  ['#f5f5f4', '#44403c'], // stone
];
const statusColor = { available: 'var(--green-500)', busy: 'var(--amber-500)', off: 'var(--stone-400)', en_route: 'var(--blue-500)' };

function initials(name = '') {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() || '–';
}
function pick(name = '') {
  let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return SWATCHES[h % SWATCHES.length];
}

/** Driver/user avatar — initials by default, optional image and status dot. */
export function Avatar({ name = '', src, size = 'md', status, className = '', ...rest }) {
  const [bg, fg] = pick(name);
  return (
    <span className={`ro-avatar ${className}`} data-size={size} title={name} role="img" aria-label={name} {...rest}>
      {src
        ? <img className="ro-avatar__img" src={src} alt="" />
        : <span className="ro-avatar__ini" style={{ background: bg, color: fg }}>{initials(name)}</span>}
      {status && <span className="ro-avatar__status" style={{ background: statusColor[status] || statusColor.off }} />}
    </span>
  );
}
