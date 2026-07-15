import React from 'react';

const css = `
.ro-field{ display:flex; flex-direction:column; gap:6px; }
.ro-field__label{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); }
.ro-field__hint{ font-size:var(--text-xs); color:var(--text-muted); }
.ro-field__hint[data-error="true"]{ color:var(--red-600); }
.ro-field__req{ color:var(--accent); margin-left:2px; }

.ro-input{
  --_h: var(--field-height);
  display:flex; align-items:center; gap:8px; height:var(--_h); box-sizing:border-box;
  padding:0 12px; background:var(--surface); border:1px solid var(--border);
  border-radius:var(--radius-md); color:var(--text-strong);
  box-shadow:var(--shadow-xs);
  transition:border-color var(--duration-fast) var(--ease-standard),
             box-shadow var(--duration-fast) var(--ease-standard);
}
.ro-input:hover{ border-color:var(--border-strong); }
.ro-input:focus-within{ border-color:var(--accent); box-shadow:var(--shadow-focus); }
.ro-input[data-size="sm"]{ --_h:28px; padding:0 9px; }
.ro-input[data-size="lg"]{ --_h:var(--field-height-lg); padding:0 14px; }
.ro-input[data-invalid="true"]{ border-color:var(--red-500); }
.ro-input[data-invalid="true"]:focus-within{ box-shadow:0 0 0 3px color-mix(in srgb, var(--red-500) 26%, transparent); }
.ro-input[data-disabled="true"]{ background:var(--surface-sunken); opacity:.7; }
.ro-input__el{
  flex:1; min-width:0; border:none; outline:none; background:transparent;
  font-family:var(--font-ui); font-size:var(--text-base); color:inherit; line-height:1;
}
.ro-input__el::placeholder{ color:var(--text-subtle); }
.ro-input[data-mono="true"] .ro-input__el{ font-family:var(--font-mono); letter-spacing:var(--tracking-mono);
  font-variant-numeric:tabular-nums; }
.ro-input__ic{ display:inline-flex; color:var(--text-subtle); flex:none; }
.ro-input__ic svg{ width:16px; height:16px; }
.ro-input__addon{ font-size:var(--text-sm); color:var(--text-muted); flex:none; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-input-css')) {
  const s = document.createElement('style'); s.id = 'ro-input-css'; s.textContent = css;
  document.head.appendChild(s);
}

/** Text input with optional label, icons, addons, mono mode and validation. */
export function Input({
  label, hint, error, required = false, size = 'md',
  iconLeft = null, iconRight = null, prefix = null, suffix = null,
  mono = false, invalid = false, disabled = false,
  id, className = '', ...rest
}) {
  const fieldId = id || (label ? `ro-${Math.random().toString(36).slice(2, 8)}` : undefined);
  const isInvalid = invalid || !!error;
  const inner = (
    <div className="ro-input" data-size={size} data-mono={mono ? 'true' : undefined}
         data-invalid={isInvalid ? 'true' : undefined} data-disabled={disabled ? 'true' : undefined}>
      {iconLeft && <span className="ro-input__ic">{iconLeft}</span>}
      {prefix && <span className="ro-input__addon">{prefix}</span>}
      <input id={fieldId} className="ro-input__el" disabled={disabled}
             aria-invalid={isInvalid || undefined} {...rest} />
      {suffix && <span className="ro-input__addon">{suffix}</span>}
      {iconRight && <span className="ro-input__ic">{iconRight}</span>}
    </div>
  );
  if (!label && !hint && !error) return React.cloneElement(inner, { className: `ro-input ${className}` });
  return (
    <div className={`ro-field ${className}`}>
      {label && <label className="ro-field__label" htmlFor={fieldId}>
        {label}{required && <span className="ro-field__req">*</span>}
      </label>}
      {inner}
      {(error || hint) && <span className="ro-field__hint" data-error={error ? 'true' : undefined}>{error || hint}</span>}
    </div>
  );
}
