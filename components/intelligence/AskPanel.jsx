import React from 'react';
import { AiLabel } from './AiLabel.jsx';

const css = `
.ro-ask{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  padding:15px; box-shadow:var(--shadow-xs); }
.ro-ask__row{ display:flex; align-items:center; gap:10px; height:46px; margin-top:11px; padding:0 6px 0 13px;
  border:1px solid var(--border); border-radius:var(--radius-lg); background:var(--surface);
  transition:border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard); }
.ro-ask__row:focus-within{ border-color:var(--accent); box-shadow:var(--shadow-focus); }
.ro-ask__spark{ display:inline-flex; color:var(--accent-500); flex:none; }
.ro-ask__spark svg{ width:18px; height:18px; }
.ro-ask__input{ flex:1; min-width:0; border:none; outline:none; background:transparent;
  font-family:var(--font-ui); font-size:var(--text-lg); color:var(--text-strong); }
.ro-ask__input::placeholder{ color:var(--text-subtle); }
.ro-ask__send{ flex:none; width:34px; height:34px; border:none; border-radius:var(--radius-md); background:var(--accent);
  color:#fff; cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  transition:background var(--duration-fast) var(--ease-standard); }
.ro-ask__send:hover{ background:var(--accent-hover); }
.ro-ask__send svg{ width:17px; height:17px; }
.ro-ask__examples{ display:flex; flex-wrap:wrap; gap:7px; margin-top:11px; }
.ro-ask__chip{ display:inline-flex; align-items:center; height:28px; padding:0 11px; border:1px solid var(--border-subtle);
  background:var(--surface); border-radius:var(--radius-full); cursor:pointer; color:var(--text-body);
  font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-medium);
  transition:background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard); }
.ro-ask__chip:hover{ background:var(--accent-tint); border-color:var(--accent-tint-border); color:var(--text-accent); }
.ro-ask__answer{ margin-top:14px; padding-top:14px; border-top:1px solid var(--border-subtle); }
.ro-ask__loading{ display:flex; align-items:center; gap:8px; color:var(--text-muted); font-size:var(--text-sm); }
.ro-ask__loading span{ width:6px; height:6px; border-radius:50%; background:var(--accent-400); animation:ro-askdot 1s var(--ease-standard) infinite; }
.ro-ask__loading span:nth-child(2){ animation-delay:.15s; }
.ro-ask__loading span:nth-child(3){ animation-delay:.3s; }
@keyframes ro-askdot{ 0%,100%{ opacity:.3; } 50%{ opacity:1; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-ask-css')) {
  const s = document.createElement('style'); s.id = 'ro-ask-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Arrow = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);

/**
 * Ask-your-data — plain-English queries over the operation. Presentational +
 * controlled: the consumer runs the query (`onAsk`) and renders the result as
 * children. Provide `examples` for one-tap demo queries.
 */
export function AskPanel({ label = 'Ask your data', value, onChange, onAsk, examples = [], placeholder = 'Ask anything about your operation…', loading = false, children, className = '', ...rest }) {
  const submit = (q) => { if (onAsk) onAsk(q != null ? q : value); };
  return (
    <div className={`ro-ask ${className}`} {...rest}>
      <AiLabel size="md">{label}</AiLabel>
      <form className="ro-ask__row" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <span className="ro-ask__spark"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z" /></svg></span>
        <input className="ro-ask__input" value={value} placeholder={placeholder} onChange={(e) => onChange && onChange(e.target.value)} />
        <button type="submit" className="ro-ask__send" aria-label="Ask"><Arrow /></button>
      </form>
      {examples.length > 0 && (
        <div className="ro-ask__examples">
          {examples.map((ex) => (
            <button key={ex} type="button" className="ro-ask__chip" onClick={() => { onChange && onChange(ex); submit(ex); }}>{ex}</button>
          ))}
        </div>
      )}
      {(loading || children) && (
        <div className="ro-ask__answer">
          {loading ? <div className="ro-ask__loading"><span /><span /><span />Reading your data…</div> : children}
        </div>
      )}
    </div>
  );
}
