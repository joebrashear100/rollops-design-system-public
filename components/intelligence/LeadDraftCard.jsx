import React from 'react';
import { AiLabel } from './AiLabel.jsx';

const css = `
.ro-lead{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  padding:14px; box-shadow:var(--shadow-xs); }
.ro-lead__head{ display:flex; align-items:center; gap:9px; margin-bottom:9px; }
.ro-lead__tag{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted);
  background:var(--surface-sunken); border-radius:var(--radius-sm); padding:2px 7px; }
.ro-lead__lead{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-strong); line-height:1.45; }
.ro-lead__lead b{ font-weight:var(--weight-semibold); }
.ro-lead__draft{ margin:11px 0; padding:11px 12px; background:var(--surface-sunken);
  border:1px solid var(--border-subtle); border-radius:var(--radius-md); }
.ro-lead__channel{ display:flex; align-items:center; gap:6px; font-size:var(--text-2xs); font-weight:var(--weight-bold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-subtle); margin-bottom:6px; }
.ro-lead__channel svg{ width:13px; height:13px; }
.ro-lead__quote{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-body); line-height:1.5; }
.ro-lead__hold{ display:flex; align-items:center; gap:6px; font-size:var(--text-xs); color:var(--text-muted); margin-bottom:12px; }
.ro-lead__hold svg{ width:13px; height:13px; color:var(--amber-600); }
.ro-lead__actions{ display:flex; align-items:center; gap:8px; }
.ro-lead__send{ display:inline-flex; align-items:center; gap:6px; height:34px; padding:0 14px; border:none;
  border-radius:var(--radius-md); background:var(--accent); color:#fff; cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  transition:background var(--duration-fast) var(--ease-standard); }
.ro-lead__send:hover{ background:var(--accent-hover); }
.ro-lead__send svg{ width:14px; height:14px; }
.ro-lead__ghost{ height:34px; padding:0 12px; border:none; background:transparent; cursor:pointer;
  color:var(--text-body); border-radius:var(--radius-md); font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold); }
.ro-lead__ghost:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-lead__ghost--end{ margin-left:auto; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-lead-css')) {
  const s = document.createElement('style'); s.id = 'ro-lead-css'; s.textContent = css;
  document.head.appendChild(s);
}

const Lock = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>);
const Send = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" /></svg>);
const Chat = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" /></svg>);

/**
 * After-hours lead-response assist. AI drafts the reply; a PERSON reviews and
 * sends. Never auto-sends — captures the lead, keeps the human in the loop.
 */
export function LeadDraftCard({ lead, draft, owner = 'your office', when, channel = 'text', sendLabel = 'Review & send', onSend, onEdit, onDismiss, className = '', ...rest }) {
  return (
    <div className={`ro-lead ${className}`} {...rest}>
      <div className="ro-lead__head">
        <AiLabel>Drafted reply</AiLabel>
        <span className="ro-lead__tag">After-hours lead{when ? ` · ${when}` : ''}</span>
      </div>
      {lead && <div className="ro-lead__lead">{lead}</div>}
      <div className="ro-lead__draft">
        <div className="ro-lead__channel"><Chat />{channel === 'email' ? 'Email draft' : 'Text draft'}</div>
        <div className="ro-lead__quote">{draft}</div>
      </div>
      <div className="ro-lead__hold"><Lock />Held for {owner} · won't send automatically</div>
      <div className="ro-lead__actions">
        <button type="button" className="ro-lead__send" onClick={onSend}><Send />{sendLabel}</button>
        {onEdit && <button type="button" className="ro-lead__ghost" onClick={onEdit}>Edit</button>}
        {onDismiss && <button type="button" className="ro-lead__ghost ro-lead__ghost--end" onClick={onDismiss}>Dismiss</button>}
      </div>
    </div>
  );
}
