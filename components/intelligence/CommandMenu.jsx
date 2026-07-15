import React from 'react';
import { AiLabel } from './AiLabel.jsx';

const css = `
.ro-cmd__backdrop{ position:fixed; inset:0; z-index:90; background:rgba(28,25,23,.34);
  backdrop-filter:blur(2px); -webkit-backdrop-filter:blur(2px);
  display:flex; align-items:flex-start; justify-content:center; padding:13vh 20px 20px;
  animation:ro-fade var(--duration-base) var(--ease-standard); }
.ro-cmd{ width:600px; max-width:100%; max-height:70vh; display:flex; flex-direction:column;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-xl);
  box-shadow:var(--shadow-xl); overflow:clip; animation:ro-pop var(--duration-base) var(--ease-out); }
.ro-cmd__inputrow{ display:flex; align-items:center; gap:11px; padding:15px 17px; border-bottom:1px solid var(--border-subtle); }
.ro-cmd__head{ display:flex; align-items:center; gap:10px; padding:12px 16px 0; }
.ro-cmd__modes{ margin-left:auto; display:inline-flex; gap:2px; padding:3px; background:var(--surface-sunken);
  border:1px solid var(--border-subtle); border-radius:var(--radius-md); }
.ro-cmd__mode{ height:25px; padding:0 12px; border:none; background:transparent; cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-semibold); color:var(--text-muted);
  border-radius:var(--radius-sm); transition:color var(--duration-fast) var(--ease-standard); }
.ro-cmd__mode[aria-pressed="true"]{ background:var(--surface); color:var(--text-strong); box-shadow:var(--shadow-xs); }
.ro-cmd__spark{ display:inline-flex; color:var(--accent-500); flex:none; }
.ro-cmd__spark svg{ width:19px; height:19px; }
.ro-cmd__input{ flex:1; min-width:0; border:none; outline:none; background:transparent;
  font-family:var(--font-ui); font-size:var(--text-xl); color:var(--text-strong); letter-spacing:var(--tracking-tight); }
.ro-cmd__input::placeholder{ color:var(--text-subtle); }
.ro-cmd__esc{ flex:none; font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted);
  border:1px solid var(--border-subtle); border-radius:var(--radius-xs); padding:2px 6px; background:var(--surface-sunken); }
.ro-cmd__preview{ margin:12px 13px 2px; padding:12px 13px; border:1px solid var(--accent-tint-border);
  background:var(--accent-tint); border-radius:var(--radius-lg); }
.ro-cmd__previewlabel{ display:flex; align-items:center; gap:6px; font-family:var(--font-ui); font-size:var(--text-2xs);
  font-weight:var(--weight-bold); text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-accent); margin-bottom:7px; }
.ro-cmd__previewlabel svg{ width:13px; height:13px; }
.ro-cmd__chips{ display:flex; flex-wrap:wrap; gap:6px; }
.ro-cmd__list{ overflow:auto; padding:7px; }
.ro-cmd__sec{ font-family:var(--font-ui); font-size:var(--text-2xs); font-weight:var(--weight-bold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-subtle); padding:9px 10px 5px; }
.ro-cmd__item{ display:flex; align-items:center; gap:11px; padding:9px 10px; border-radius:var(--radius-md);
  cursor:pointer; color:var(--text-body); }
.ro-cmd__item[data-active="true"]{ background:var(--surface-hover); color:var(--text-strong); }
.ro-cmd__item svg{ width:17px; height:17px; }
.ro-cmd__ic{ display:inline-flex; color:var(--text-muted); flex:none; }
.ro-cmd__item[data-active="true"] .ro-cmd__ic{ color:var(--accent-600); }
.ro-cmd__lbl{ flex:1; min-width:0; font-size:var(--text-sm); font-weight:var(--weight-medium);
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ro-cmd__meta{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-subtle); flex:none; }
.ro-cmd__foot{ display:flex; align-items:center; gap:14px; padding:9px 14px; border-top:1px solid var(--border-subtle);
  background:var(--surface-sunken); font-size:var(--text-xs); color:var(--text-muted); }
.ro-cmd__key{ font-family:var(--font-mono); font-size:10px; color:var(--text-muted); border:1px solid var(--border-subtle);
  border-radius:3px; padding:1px 4px; background:var(--surface); margin:0 2px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-cmd-css')) {
  const s = document.createElement('style'); s.id = 'ro-cmd-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Spark = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></svg>);

/**
 * Command-palette natural-language entry. Type a job in plain English; pass an
 * `aiPreview` node to show the parsed interpretation. Presentational + keyboard
 * navigable over a flat list built from `sections`.
 */
export function CommandMenu({
  open, onClose, value, onValueChange, placeholder = 'Describe a job, or search…',
  modes = null, mode, onModeChange,
  aiPreview = null, sections = [], footerHint = 'Enter to create', className = '', ...rest
}) {
  const flat = React.useMemo(() => sections.flatMap((s) => s.items.map((it) => ({ ...it, _sec: s.label }))), [sections]);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => { setActive(0); }, [value, open]);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
      else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, flat.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
      else if (e.key === 'Enter') { const it = flat[active]; it && it.onSelect && it.onSelect(it); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, flat, active, onClose]);
  if (!open) return null;
  let idx = -1;
  return (
    <div className="ro-cmd__backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}>
      <div className={`ro-cmd ${className}`} role="dialog" aria-modal="true" aria-label="Command menu" {...rest}>
        <div className="ro-cmd__head">
          <AiLabel>RollOps Intelligence</AiLabel>
          {modes && (
            <div className="ro-cmd__modes" role="group" aria-label="Mode">
              {modes.map((m) => (
                <button key={m.id} type="button" className="ro-cmd__mode" aria-pressed={mode === m.id}
                        onClick={() => onModeChange && onModeChange(m.id)}>{m.label}</button>
              ))}
            </div>
          )}
        </div>
        <div className="ro-cmd__inputrow">
          <span className="ro-cmd__spark"><Spark /></span>
          <input className="ro-cmd__input" autoFocus value={value} placeholder={placeholder}
                 onChange={(e) => onValueChange && onValueChange(e.target.value)} />
          <span className="ro-cmd__esc">esc</span>
        </div>
        {aiPreview && (
          <div className="ro-cmd__preview">
            <div className="ro-cmd__previewlabel"><Spark />Interpreted</div>
            <div className="ro-cmd__chips">{aiPreview}</div>
          </div>
        )}
        <div className="ro-cmd__list">
          {sections.map((s) => (
            <div key={s.label}>
              <div className="ro-cmd__sec">{s.label}</div>
              {s.items.map((it) => {
                idx += 1; const i = idx;
                return (
                  <div key={it.id || it.label} className="ro-cmd__item" data-active={i === active ? 'true' : undefined}
                       onMouseEnter={() => setActive(i)} onClick={() => it.onSelect && it.onSelect(it)}>
                    {it.icon && <span className="ro-cmd__ic">{it.icon}</span>}
                    <span className="ro-cmd__lbl">{it.label}</span>
                    {it.meta && <span className="ro-cmd__meta">{it.meta}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="ro-cmd__foot">
          <span><span className="ro-cmd__key">↑</span><span className="ro-cmd__key">↓</span> navigate</span>
          <span><span className="ro-cmd__key">↵</span> {footerHint}</span>
        </div>
      </div>
    </div>
  );
}
