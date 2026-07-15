/* @ds-bundle: {"format":3,"namespace":"RollOpsDesignSystem_3f2f79","components":[{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"ProgressMeter","sourcePath":"components/data/ProgressMeter.jsx"},{"name":"StatReadout","sourcePath":"components/data/StatReadout.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"StatusDot","sourcePath":"components/feedback/StatusDot.jsx"},{"name":"StatusPill","sourcePath":"components/feedback/StatusPill.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"AiLabel","sourcePath":"components/intelligence/AiLabel.jsx"},{"name":"AskPanel","sourcePath":"components/intelligence/AskPanel.jsx"},{"name":"CommandMenu","sourcePath":"components/intelligence/CommandMenu.jsx"},{"name":"LeadDraftCard","sourcePath":"components/intelligence/LeadDraftCard.jsx"},{"name":"NudgeCard","sourcePath":"components/intelligence/NudgeCard.jsx"},{"name":"SmartSuggest","sourcePath":"components/intelligence/SmartSuggest.jsx"},{"name":"WatchInsight","sourcePath":"components/intelligence/WatchInsight.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"}],"sourceHashes":{"components/data/Avatar.jsx":"0ab298d2c53f","components/data/Card.jsx":"fbb2b49001f6","components/data/ProgressMeter.jsx":"14e14dafc27b","components/data/StatReadout.jsx":"9d1f8652890f","components/feedback/Callout.jsx":"a107ce779c58","components/feedback/StatusDot.jsx":"20e6560cb46c","components/feedback/StatusPill.jsx":"27e41ae38baa","components/feedback/Tag.jsx":"ef8e40878bd1","components/feedback/Toast.jsx":"b330765c735b","components/feedback/Tooltip.jsx":"6f272981924c","components/forms/Button.jsx":"dc89e1277e4a","components/forms/Checkbox.jsx":"966fef5d46b1","components/forms/IconButton.jsx":"1ae90c8e8e1f","components/forms/Input.jsx":"254980c63657","components/forms/SegmentedControl.jsx":"47ffbf820039","components/forms/Select.jsx":"3ea92a6092b2","components/forms/Switch.jsx":"eec7b8e90ef1","components/intelligence/AiLabel.jsx":"0fb34a14577e","components/intelligence/AskPanel.jsx":"f240061d20fb","components/intelligence/CommandMenu.jsx":"563bc8947b6c","components/intelligence/LeadDraftCard.jsx":"83be6788b7ab","components/intelligence/NudgeCard.jsx":"635853c18849","components/intelligence/SmartSuggest.jsx":"126150d2da80","components/intelligence/WatchInsight.jsx":"43dc1ab9cef2","components/navigation/Tabs.jsx":"6cf7402fbfdb","components/overlay/Dialog.jsx":"6f718a901f69","ui_kits/dispatch-console/App.jsx":"cfb9024e931e","ui_kits/dispatch-console/AppShell.jsx":"4380ee062045","ui_kits/dispatch-console/ContainersView.jsx":"166a0bf7f77d","ui_kits/dispatch-console/CustomersView.jsx":"83c9ff9a040f","ui_kits/dispatch-console/DispatchBoard.jsx":"d7ff8879908e","ui_kits/dispatch-console/DriversView.jsx":"1a2f21dcb372","ui_kits/dispatch-console/InvoicesView.jsx":"612db103bcd9","ui_kits/dispatch-console/admin-data.js":"c6d0ac591307","ui_kits/dispatch-console/data.js":"0ba4939172ab","ui_kits/dispatch-mobile/MobileDispatch.jsx":"270db0d0fcd3","ui_kits/dispatch-mobile/data.js":"0ba4939172ab","ui_kits/dispatch-mobile/ios-frame.jsx":"be3343be4b51","ui_kits/driver-app/DriverApp.jsx":"ce8bae614da6","ui_kits/driver-app/driver-data.js":"a5323a10d805","ui_kits/driver-app/ios-frame.jsx":"be3343be4b51"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RollOpsDesignSystem_3f2f79 = window.RollOpsDesignSystem_3f2f79 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-avatar-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const SWATCHES = [['#e8f1f9', '#245f97'],
// blue
['#e8f4ee', '#15784e'],
// green
['#faf2da', '#8f610e'],
// amber
['#f1edf7', '#5b4b86'],
// muted violet (rare)
['#f5f5f4', '#44403c'] // stone
];
const statusColor = {
  available: 'var(--green-500)',
  busy: 'var(--amber-500)',
  off: 'var(--stone-400)',
  en_route: 'var(--blue-500)'
};
function initials(name = '') {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() || '–';
}
function pick(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  return SWATCHES[h % SWATCHES.length];
}

/** Driver/user avatar — initials by default, optional image and status dot. */
function Avatar({
  name = '',
  src,
  size = 'md',
  status,
  className = '',
  ...rest
}) {
  const [bg, fg] = pick(name);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-avatar ${className}`,
    "data-size": size,
    title: name,
    role: "img",
    "aria-label": name
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    className: "ro-avatar__img",
    src: src,
    alt: ""
  }) : /*#__PURE__*/React.createElement("span", {
    className: "ro-avatar__ini",
    style: {
      background: bg,
      color: fg
    }
  }, initials(name)), status && /*#__PURE__*/React.createElement("span", {
    className: "ro-avatar__status",
    style: {
      background: statusColor[status] || statusColor.off
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-card{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  box-shadow:var(--shadow-xs); overflow:clip; }
.ro-card[data-elevated="true"]{ box-shadow:var(--shadow-md); border-color:transparent; }
.ro-card[data-interactive="true"]{ cursor:pointer; transition:box-shadow var(--duration-base) var(--ease-standard),
  border-color var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard); }
.ro-card[data-interactive="true"]:hover{ box-shadow:var(--shadow-md); border-color:var(--border); transform:translateY(-1px); }
.ro-card[data-interactive="true"]:active{ transform:translateY(0); }
.ro-card__head{ display:flex; align-items:center; gap:12px; padding:14px 16px; border-bottom:1px solid var(--border-subtle); }
.ro-card__titles{ flex:1; min-width:0; }
.ro-card__title{ font-family:var(--font-display); font-size:var(--text-lg); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.2; }
.ro-card__sub{ font-size:var(--text-sm); color:var(--text-muted); margin-top:2px; }
.ro-card__actions{ flex:none; display:flex; align-items:center; gap:6px; }
.ro-card__body{ padding:16px; }
.ro-card[data-flush="true"] .ro-card__body{ padding:0; }
.ro-card__foot{ padding:12px 16px; border-top:1px solid var(--border-subtle); background:var(--surface-sunken);
  display:flex; align-items:center; gap:10px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-card-css')) {
  const s = document.createElement('style');
  s.id = 'ro-card-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Surface container with optional header / footer. The default content shell. */
function Card({
  title,
  subtitle,
  actions = null,
  footer = null,
  elevated = false,
  interactive = false,
  flush = false,
  children,
  className = '',
  ...rest
}) {
  const hasHead = title || subtitle || actions;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-card ${className}`,
    "data-elevated": elevated ? 'true' : undefined,
    "data-interactive": interactive ? 'true' : undefined,
    "data-flush": flush ? 'true' : undefined
  }, rest), hasHead && /*#__PURE__*/React.createElement("div", {
    className: "ro-card__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-card__titles"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "ro-card__title"
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "ro-card__sub"
  }, subtitle)), actions && /*#__PURE__*/React.createElement("div", {
    className: "ro-card__actions"
  }, actions)), /*#__PURE__*/React.createElement("div", {
    className: "ro-card__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "ro-card__foot"
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressMeter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-meter{ display:flex; flex-direction:column; gap:6px; }
.ro-meter__top{ display:flex; align-items:baseline; justify-content:space-between; gap:10px; }
.ro-meter__label{ font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-semibold);
  color:var(--text-muted); text-transform:uppercase; letter-spacing:var(--tracking-caps); }
.ro-meter__val{ font-family:var(--font-mono); font-size:var(--text-xs); color:var(--text-strong);
  font-variant-numeric:tabular-nums; }
.ro-meter__track{ height:8px; border-radius:var(--radius-full); background:var(--stone-200); overflow:hidden; }
.ro-meter[data-size="sm"] .ro-meter__track{ height:5px; }
.ro-meter[data-size="lg"] .ro-meter__track{ height:12px; }
.ro-meter__fill{ height:100%; border-radius:inherit; background:var(--accent-500);
  transition:width var(--duration-slow) var(--ease-out); }
.ro-meter__fill[data-tone="success"]{ background:var(--green-500); }
.ro-meter__fill[data-tone="warning"]{ background:var(--amber-500); }
.ro-meter__fill[data-tone="danger"]{ background:var(--red-500); }
.ro-meter__fill[data-tone="info"]{ background:var(--blue-500); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-meter-css')) {
  const s = document.createElement('style');
  s.id = 'ro-meter-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Horizontal fill meter — container capacity, route progress, utilization. */
function ProgressMeter({
  value = 0,
  max = 100,
  tone = 'accent',
  label,
  valueText,
  showValue = false,
  size = 'md',
  className = '',
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-meter ${className}`,
    "data-size": size,
    role: "progressbar",
    "aria-valuenow": value,
    "aria-valuemin": 0,
    "aria-valuemax": max
  }, rest), (label || showValue || valueText) && /*#__PURE__*/React.createElement("div", {
    className: "ro-meter__top"
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "ro-meter__label"
  }, label), (valueText || showValue) && /*#__PURE__*/React.createElement("span", {
    className: "ro-meter__val"
  }, valueText || `${Math.round(pct)}%`)), /*#__PURE__*/React.createElement("div", {
    className: "ro-meter__track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-meter__fill",
    "data-tone": tone,
    style: {
      width: `${pct}%`
    }
  })));
}
Object.assign(__ds_scope, { ProgressMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressMeter.jsx", error: String((e && e.message) || e) }); }

// components/data/StatReadout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-stat{ display:flex; flex-direction:column; gap:6px; }
.ro-stat__label{ font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-semibold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-muted); }
.ro-stat__row{ display:flex; align-items:baseline; gap:7px; }
.ro-stat__value{ font-family:var(--font-display); font-weight:var(--weight-semibold);
  font-size:var(--display-sm); line-height:1; color:var(--text-strong); letter-spacing:var(--tracking-tight);
  font-variant-numeric:tabular-nums lining-nums; }
.ro-stat[data-mono="true"] .ro-stat__value{ font-family:var(--font-mono); font-weight:var(--weight-medium);
  letter-spacing:0; }
.ro-stat[data-size="sm"] .ro-stat__value{ font-size:var(--text-2xl); }
.ro-stat[data-size="lg"] .ro-stat__value{ font-size:var(--display-md); }
.ro-stat__unit{ font-family:var(--font-mono); font-size:var(--text-sm); color:var(--text-muted);
  font-weight:var(--weight-medium); }
.ro-stat__delta{ display:inline-flex; align-items:center; gap:3px; font-family:var(--font-ui);
  font-size:var(--text-xs); font-weight:var(--weight-semibold); }
.ro-stat__delta svg{ width:13px; height:13px; }
.ro-stat__delta[data-dir="up"]{ color:var(--green-600); }
.ro-stat__delta[data-dir="down"]{ color:var(--red-600); }
.ro-stat__delta[data-dir="flat"]{ color:var(--text-muted); }
.ro-stat__foot{ font-size:var(--text-xs); color:var(--text-subtle); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-stat-css')) {
  const s = document.createElement('style');
  s.id = 'ro-stat-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Arrow = ({
  dir
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.4",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, dir === 'up' ? /*#__PURE__*/React.createElement("path", {
  d: "M7 17 17 7M9 7h8v8"
}) : dir === 'down' ? /*#__PURE__*/React.createElement("path", {
  d: "M7 7l10 10M9 17h8V9"
}) : /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14"
}));

/** Big metric readout. Space Grotesk by default; `mono` for live equipment data. */
function StatReadout({
  label,
  value,
  unit,
  delta,
  deltaDir = 'up',
  footnote,
  mono = false,
  size = 'md',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-stat ${className}`,
    "data-mono": mono ? 'true' : undefined,
    "data-size": size
  }, rest), label && /*#__PURE__*/React.createElement("div", {
    className: "ro-stat__label"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "ro-stat__row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ro-stat__value"
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    className: "ro-stat__unit"
  }, unit), delta != null && /*#__PURE__*/React.createElement("span", {
    className: "ro-stat__delta",
    "data-dir": deltaDir
  }, /*#__PURE__*/React.createElement(Arrow, {
    dir: deltaDir
  }), delta)), footnote && /*#__PURE__*/React.createElement("div", {
    className: "ro-stat__foot"
  }, footnote));
}
Object.assign(__ds_scope, { StatReadout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatReadout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-callout{ display:flex; gap:11px; padding:12px 14px; border-radius:var(--radius-lg);
  border:1px solid var(--border-subtle); background:var(--surface); }
.ro-callout__ic{ flex:none; width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center;
  color:var(--text-muted); margin-top:1px; }
.ro-callout__ic svg{ width:18px; height:18px; }
.ro-callout__body{ flex:1; min-width:0; }
.ro-callout__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); margin:0 0 2px; }
.ro-callout__text{ font-size:var(--text-sm); color:var(--text-body); line-height:var(--leading-normal); }
.ro-callout__actions{ display:flex; gap:8px; margin-top:10px; }
.ro-callout[data-tone="info"]{ background:var(--blue-tint); border-color:var(--blue-border); }
.ro-callout[data-tone="info"] .ro-callout__ic{ color:var(--blue-600); }
.ro-callout[data-tone="success"]{ background:var(--green-tint); border-color:var(--green-border); }
.ro-callout[data-tone="success"] .ro-callout__ic{ color:var(--green-600); }
.ro-callout[data-tone="warning"]{ background:var(--amber-tint); border-color:var(--amber-border); }
.ro-callout[data-tone="warning"] .ro-callout__ic{ color:var(--amber-600); }
.ro-callout[data-tone="danger"]{ background:var(--red-tint); border-color:var(--red-border); }
.ro-callout[data-tone="danger"] .ro-callout__ic{ color:var(--red-600); }
.ro-callout[data-tone="accent"]{ background:var(--accent-tint); border-color:var(--accent-tint-border); }
.ro-callout[data-tone="accent"] .ro-callout__ic{ color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-callout-css')) {
  const s = document.createElement('style');
  s.id = 'ro-callout-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Inline message block — soft tinted surface, not a loud banner. */
function Callout({
  tone = 'neutral',
  icon = null,
  title,
  actions = null,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-callout ${className}`,
    "data-tone": tone,
    role: "note"
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ro-callout__ic"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "ro-callout__body"
  }, title && /*#__PURE__*/React.createElement("p", {
    className: "ro-callout__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "ro-callout__text"
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    className: "ro-callout__actions"
  }, actions)));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatusDot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-dot-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Bare status dot for dense rows, maps, and legends. Provide `label` for a11y. */
function StatusDot({
  tone = 'neutral',
  size = 'md',
  pulse = false,
  label,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-dot ${className}`,
    "data-tone": tone,
    "data-size": size,
    "data-pulse": pulse ? 'true' : undefined,
    role: "img",
    "aria-label": label,
    title: label
  }, rest));
}
Object.assign(__ds_scope, { StatusDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusDot.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatusPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-pill-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/**
 * Soft tinted status pill with a leading dot. The core RollOps status language —
 * quiet, never a loud badge.
 */
function StatusPill({
  tone = 'neutral',
  size = 'md',
  dot = true,
  pulse = false,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-pill ${className}`,
    "data-tone": tone,
    "data-size": size
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "ro-pill__dot",
    "data-pulse": pulse ? 'true' : undefined
  }), children);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-tag{ display:inline-flex; align-items:center; gap:6px; height:22px; padding:0 8px;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-sm);
  font-family:var(--font-ui); font-size:var(--text-xs); font-weight:var(--weight-medium);
  color:var(--text-body); line-height:1; white-space:nowrap; }
.ro-tag[data-mono="true"]{ font-family:var(--font-mono); font-weight:var(--weight-medium);
  letter-spacing:var(--tracking-mono); color:var(--text-strong); font-variant-numeric:tabular-nums; }
.ro-tag[data-size="sm"]{ height:18px; font-size:var(--text-2xs); padding:0 6px; gap:4px; }
.ro-tag[data-size="lg"]{ height:28px; font-size:var(--text-sm); padding:0 11px; }
.ro-tag__ic{ display:inline-flex; color:var(--text-muted); }
.ro-tag__ic svg{ width:13px; height:13px; }
.ro-tag__x{ display:inline-flex; align-items:center; justify-content:center; width:15px; height:15px;
  margin-right:-3px; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  border-radius:var(--radius-xs); padding:0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-tag__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-tag__x svg{ width:12px; height:12px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-tag-css')) {
  const s = document.createElement('style');
  s.id = 'ro-tag-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const X = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.4",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));

/** Neutral chip — labels, filters, and (with `mono`) container IDs. */
function Tag({
  mono = false,
  size = 'md',
  icon = null,
  onRemove,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-tag ${className}`,
    "data-mono": mono ? 'true' : undefined,
    "data-size": size
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ro-tag__ic"
  }, icon), children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-tag__x",
    "aria-label": "Remove",
    onClick: onRemove
  }, /*#__PURE__*/React.createElement(X, null)));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-toast{ display:flex; gap:11px; width:360px; max-width:92vw; padding:13px 14px;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  box-shadow:var(--shadow-lg); }
.ro-toast__ic{ flex:none; width:20px; height:20px; display:inline-flex; margin-top:1px; }
.ro-toast__ic svg{ width:20px; height:20px; }
.ro-toast[data-tone="success"] .ro-toast__ic{ color:var(--green-500); }
.ro-toast[data-tone="info"] .ro-toast__ic{ color:var(--blue-500); }
.ro-toast[data-tone="warning"] .ro-toast__ic{ color:var(--amber-500); }
.ro-toast[data-tone="danger"] .ro-toast__ic{ color:var(--red-500); }
.ro-toast[data-tone="accent"] .ro-toast__ic{ color:var(--accent-500); }
.ro-toast__body{ flex:1; min-width:0; }
.ro-toast__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); }
.ro-toast__desc{ font-size:var(--text-sm); color:var(--text-muted); margin-top:2px; line-height:1.4; }
.ro-toast__action{ margin-top:9px; }
.ro-toast__x{ flex:none; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  width:22px; height:22px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center;
  margin:-2px -3px 0 0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-toast__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-toast__x svg{ width:15px; height:15px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-toast-css')) {
  const s = document.createElement('style');
  s.id = 'ro-toast-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const X = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));

/** Transient notification card. Render inside your own stack/region. */
function Toast({
  tone = 'neutral',
  icon = null,
  title,
  description,
  action = null,
  onClose,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-toast ${className}`,
    "data-tone": tone,
    role: "status"
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ro-toast__ic"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "ro-toast__body"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "ro-toast__title"
  }, title), description && /*#__PURE__*/React.createElement("div", {
    className: "ro-toast__desc"
  }, description), action && /*#__PURE__*/React.createElement("div", {
    className: "ro-toast__action"
  }, action)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-toast__x",
    "aria-label": "Dismiss",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(X, null)));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-tip-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Lightweight hover/focus tooltip. Wrap any focusable element. */
function Tooltip({
  content,
  side = 'top',
  shortcut,
  children,
  className = '',
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-tip-wrap ${className}`,
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    className: "ro-tip",
    role: "tooltip",
    "data-open": open ? 'true' : undefined,
    "data-side": side
  }, content, shortcut && /*#__PURE__*/React.createElement("span", {
    className: "ro-tip__kbd"
  }, shortcut), /*#__PURE__*/React.createElement("span", {
    className: "ro-tip__arrow"
  })));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Inject component CSS once (module load). Styles reference DS tokens. */
const css = `
.ro-btn{
  --_h: var(--field-height);
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  height:var(--_h); padding:0 14px; box-sizing:border-box;
  font-family:var(--font-ui); font-size:var(--text-base); font-weight:var(--weight-semibold);
  letter-spacing:var(--tracking-tight); line-height:1; white-space:nowrap;
  border-radius:var(--radius-md); border:1px solid transparent; cursor:pointer;
  text-decoration:none; user-select:none; position:relative;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard),
             color var(--duration-fast) var(--ease-standard),
             box-shadow var(--duration-fast) var(--ease-standard),
             transform var(--duration-fast) var(--ease-standard);
}
.ro-btn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-btn:active{ transform:translateY(0.5px); }
.ro-btn[disabled],.ro-btn[aria-disabled="true"]{ cursor:not-allowed; opacity:.5; }
.ro-btn[data-size="sm"]{ --_h:28px; padding:0 10px; font-size:var(--text-sm); gap:6px; border-radius:var(--radius-sm); }
.ro-btn[data-size="lg"]{ --_h:var(--field-height-lg); padding:0 20px; font-size:var(--text-lg); border-radius:var(--radius-lg); }
.ro-btn[data-block="true"]{ width:100%; }

/* primary */
.ro-btn[data-variant="primary"]{ background:var(--accent); color:var(--text-on-accent);
  box-shadow: inset 0 1px 0 0 rgba(255,255,255,.18), var(--shadow-xs); }
.ro-btn[data-variant="primary"]:hover{ background:var(--accent-hover); }
.ro-btn[data-variant="primary"]:active{ background:var(--accent-active); }

/* secondary */
.ro-btn[data-variant="secondary"]{ background:var(--surface); color:var(--text-strong);
  border-color:var(--border); box-shadow:var(--shadow-xs); }
.ro-btn[data-variant="secondary"]:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-btn[data-variant="secondary"]:active{ background:var(--surface-active); }

/* ghost */
.ro-btn[data-variant="ghost"]{ background:transparent; color:var(--text-body); }
.ro-btn[data-variant="ghost"]:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-btn[data-variant="ghost"]:active{ background:var(--surface-active); }

/* subtle (filled neutral) */
.ro-btn[data-variant="subtle"]{ background:var(--surface-sunken); color:var(--text-strong); }
.ro-btn[data-variant="subtle"]:hover{ background:var(--surface-active); }

/* danger */
.ro-btn[data-variant="danger"]{ background:var(--red-500); color:#fff;
  box-shadow: inset 0 1px 0 0 rgba(255,255,255,.16), var(--shadow-xs); }
.ro-btn[data-variant="danger"]:hover{ background:var(--red-600); }

.ro-btn__spinner{ width:14px; height:14px; border-radius:50%;
  border:2px solid currentColor; border-right-color:transparent;
  animation:ro-spin .6s linear infinite; }
@keyframes ro-spin{ to{ transform:rotate(360deg); } }
.ro-btn__ic{ display:inline-flex; align-items:center; }
.ro-btn__ic svg{ width:1em; height:1em; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-btn-css')) {
  const s = document.createElement('style');
  s.id = 'ro-btn-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/**
 * RollOps primary action control. Renders <button> or <a> (when href set).
 */
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  loading = false,
  disabled = false,
  block = false,
  type = 'button',
  href,
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button';
  const isDisabled = disabled || loading;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `ro-btn ${className}`,
    "data-variant": variant,
    "data-size": size,
    "data-block": block ? 'true' : undefined,
    href: href,
    type: href ? undefined : type,
    disabled: Tag === 'button' ? isDisabled : undefined,
    "aria-disabled": isDisabled || undefined,
    "aria-busy": loading || undefined
  }, rest), loading && /*#__PURE__*/React.createElement("span", {
    className: "ro-btn__spinner",
    "aria-hidden": "true"
  }), !loading && iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "ro-btn__ic"
  }, iconLeft), children && /*#__PURE__*/React.createElement("span", null, children), !loading && iconRight && /*#__PURE__*/React.createElement("span", {
    className: "ro-btn__ic"
  }, iconRight));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-check{ display:inline-flex; align-items:flex-start; gap:10px; cursor:pointer; user-select:none;
  font-family:var(--font-ui); font-size:var(--text-base); color:var(--text-body); }
.ro-check[data-disabled="true"]{ opacity:.5; cursor:not-allowed; }
.ro-check__box{ flex:none; width:18px; height:18px; margin-top:1px; border-radius:var(--radius-xs);
  border:1.5px solid var(--border-strong); background:var(--surface);
  display:inline-flex; align-items:center; justify-content:center; color:#fff;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard);
  box-shadow:var(--shadow-xs); }
.ro-check__box svg{ width:13px; height:13px; opacity:0; transform:scale(.6);
  transition:opacity var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-out); }
.ro-check input{ position:absolute; opacity:0; width:0; height:0; }
.ro-check input:checked + .ro-check__box,
.ro-check input:indeterminate + .ro-check__box{ background:var(--accent); border-color:var(--accent); }
.ro-check input:checked + .ro-check__box svg,
.ro-check input:indeterminate + .ro-check__box svg{ opacity:1; transform:scale(1); }
.ro-check input:focus-visible + .ro-check__box{ box-shadow:var(--shadow-focus); }
.ro-check__txt{ line-height:1.35; }
.ro-check__desc{ display:block; font-size:var(--text-xs); color:var(--text-muted); margin-top:2px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-check-css')) {
  const s = document.createElement('style');
  s.id = 'ro-check-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Tick = ({
  ind
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "3.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, ind ? /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14"
}) : /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));

/** Checkbox with optional label + description. Supports indeterminate. */
function Checkbox({
  label,
  description,
  checked,
  indeterminate = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/React.createElement("label", {
    className: `ro-check ${className}`,
    "data-disabled": disabled ? 'true' : undefined,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    type: "checkbox",
    checked: checked,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ro-check__box"
  }, /*#__PURE__*/React.createElement(Tick, {
    ind: indeterminate
  })), (label || description) && /*#__PURE__*/React.createElement("span", {
    className: "ro-check__txt"
  }, label, description && /*#__PURE__*/React.createElement("span", {
    className: "ro-check__desc"
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-iconbtn{
  --_s: var(--field-height);
  display:inline-flex; align-items:center; justify-content:center;
  width:var(--_s); height:var(--_s); padding:0; box-sizing:border-box;
  border-radius:var(--radius-md); border:1px solid transparent; cursor:pointer;
  color:var(--text-body); background:transparent;
  transition:background var(--duration-fast) var(--ease-standard),
             border-color var(--duration-fast) var(--ease-standard),
             color var(--duration-fast) var(--ease-standard),
             box-shadow var(--duration-fast) var(--ease-standard);
}
.ro-iconbtn svg{ width:18px; height:18px; }
.ro-iconbtn[data-size="sm"]{ --_s:28px; border-radius:var(--radius-sm); }
.ro-iconbtn[data-size="sm"] svg{ width:16px; height:16px; }
.ro-iconbtn[data-size="lg"]{ --_s:var(--field-height-lg); border-radius:var(--radius-lg); }
.ro-iconbtn[data-size="lg"] svg{ width:22px; height:22px; }
.ro-iconbtn:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-iconbtn:active{ background:var(--surface-active); }
.ro-iconbtn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-iconbtn[disabled]{ opacity:.45; cursor:not-allowed; }
.ro-iconbtn[data-variant="secondary"]{ background:var(--surface); border-color:var(--border); box-shadow:var(--shadow-xs); }
.ro-iconbtn[data-variant="secondary"]:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-iconbtn[data-variant="primary"]{ background:var(--accent); color:var(--text-on-accent); }
.ro-iconbtn[data-variant="primary"]:hover{ background:var(--accent-hover); }
.ro-iconbtn[data-active="true"]{ background:var(--accent-tint); color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-iconbtn-css')) {
  const s = document.createElement('style');
  s.id = 'ro-iconbtn-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Icon-only button. `label` is required for accessibility. */
function IconButton({
  variant = 'ghost',
  size = 'md',
  label,
  active = false,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: `ro-iconbtn ${className}`,
    "data-variant": variant,
    "data-size": size,
    "data-active": active ? 'true' : undefined,
    "aria-label": label,
    "aria-pressed": active || undefined,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-input-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Text input with optional label, icons, addons, mono mode and validation. */
function Input({
  label,
  hint,
  error,
  required = false,
  size = 'md',
  iconLeft = null,
  iconRight = null,
  prefix = null,
  suffix = null,
  mono = false,
  invalid = false,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `ro-${Math.random().toString(36).slice(2, 8)}` : undefined);
  const isInvalid = invalid || !!error;
  const inner = /*#__PURE__*/React.createElement("div", {
    className: "ro-input",
    "data-size": size,
    "data-mono": mono ? 'true' : undefined,
    "data-invalid": isInvalid ? 'true' : undefined,
    "data-disabled": disabled ? 'true' : undefined
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "ro-input__ic"
  }, iconLeft), prefix && /*#__PURE__*/React.createElement("span", {
    className: "ro-input__addon"
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    className: "ro-input__el",
    disabled: disabled,
    "aria-invalid": isInvalid || undefined
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    className: "ro-input__addon"
  }, suffix), iconRight && /*#__PURE__*/React.createElement("span", {
    className: "ro-input__ic"
  }, iconRight));
  if (!label && !hint && !error) return React.cloneElement(inner, {
    className: `ro-input ${className}`
  });
  return /*#__PURE__*/React.createElement("div", {
    className: `ro-field ${className}`
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ro-field__label",
    htmlFor: fieldId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "ro-field__req"
  }, "*")), inner, (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: "ro-field__hint",
    "data-error": error ? 'true' : undefined
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-seg{ display:inline-flex; align-items:center; gap:2px; padding:3px; background:var(--surface-sunken);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-seg__opt{ position:relative; display:inline-flex; align-items:center; justify-content:center; gap:6px;
  height:30px; padding:0 12px; border:none; background:transparent; cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  letter-spacing:var(--tracking-tight); color:var(--text-muted); border-radius:var(--radius-md);
  transition:color var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard); }
.ro-seg__opt svg{ width:15px; height:15px; }
.ro-seg__opt:hover{ color:var(--text-strong); }
.ro-seg__opt[aria-pressed="true"]{ background:var(--surface); color:var(--text-strong);
  box-shadow:var(--shadow-sm); }
.ro-seg__opt:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-seg[data-size="lg"] .ro-seg__opt{ height:40px; padding:0 18px; font-size:var(--text-base); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-seg-css')) {
  const s = document.createElement('style');
  s.id = 'ro-seg-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Segmented control — pick one of 2–4 labelled options. Controlled via value/onChange. */
function SegmentedControl({
  options = [],
  value,
  onChange,
  size = 'md',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-seg ${className}`,
    role: "group",
    "data-size": size
  }, rest), options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    const active = value === opt.value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      type: "button",
      className: "ro-seg__opt",
      "aria-pressed": active,
      onClick: () => onChange && onChange(opt.value)
    }, opt.icon, opt.label && /*#__PURE__*/React.createElement("span", null, opt.label));
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-select{ --_h:var(--field-height); position:relative; display:inline-flex; align-items:center; width:100%; }
.ro-select__el{
  appearance:none; -webkit-appearance:none; width:100%; height:var(--_h); box-sizing:border-box;
  padding:0 34px 0 12px; background:var(--surface); border:1px solid var(--border);
  border-radius:var(--radius-md); box-shadow:var(--shadow-xs);
  font-family:var(--font-ui); font-size:var(--text-base); color:var(--text-strong); cursor:pointer;
  transition:border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.ro-select__el:hover{ border-color:var(--border-strong); }
.ro-select__el:focus-visible{ outline:none; border-color:var(--accent); box-shadow:var(--shadow-focus); }
.ro-select[data-size="sm"]{ --_h:28px; }
.ro-select[data-size="sm"] .ro-select__el{ padding:0 30px 0 9px; font-size:var(--text-sm); }
.ro-select[data-size="lg"]{ --_h:var(--field-height-lg); }
.ro-select[data-size="lg"] .ro-select__el{ padding:0 38px 0 14px; font-size:var(--text-lg); }
.ro-select__el:disabled{ background:var(--surface-sunken); opacity:.7; cursor:not-allowed; }
.ro-select__chev{ position:absolute; right:11px; pointer-events:none; color:var(--text-muted);
  display:inline-flex; }
.ro-select__chev svg{ width:16px; height:16px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-select-css')) {
  const s = document.createElement('style');
  s.id = 'ro-select-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Chevron = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "m6 9 6 6 6-6"
}));

/** Styled native <select>. Pass `options` or `children` (<option>s). */
function Select({
  size = 'md',
  options,
  placeholder,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `ro-select ${className}`,
    "data-size": size
  }, /*#__PURE__*/React.createElement("select", _extends({
    className: "ro-select__el",
    disabled: disabled
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true,
    hidden: true
  }, placeholder), options ? options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  }) : children), /*#__PURE__*/React.createElement("span", {
    className: "ro-select__chev"
  }, /*#__PURE__*/React.createElement(Chevron, null)));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-switch-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** On/off toggle for instant-apply settings. */
function Switch({
  label,
  size = 'md',
  checked,
  disabled = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: `ro-switch ${className}`,
    "data-size": size,
    "data-disabled": disabled ? 'true' : undefined,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ro-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ro-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/AiLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-ailabel-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Spark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19 14l.8 2.2 2.2.8-2.2.8L19 20l-.8-2.2-2.2-.8 2.2-.8L19 14Z",
  opacity: ".7"
}));

/**
 * The consistent "RollOps Intelligence" marker — sparkle + tracked caps label.
 * Put it on every AI surface so they read as one named feature family.
 */
function AiLabel({
  children = 'Intelligence',
  size = 'sm',
  tone = 'accent',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ro-ailabel ${className}`,
    "data-size": size,
    "data-tone": tone
  }, rest), /*#__PURE__*/React.createElement(Spark, null), children);
}
Object.assign(__ds_scope, { AiLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/AiLabel.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/AskPanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-ask-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Arrow = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14M13 6l6 6-6 6"
}));

/**
 * Ask-your-data — plain-English queries over the operation. Presentational +
 * controlled: the consumer runs the query (`onAsk`) and renders the result as
 * children. Provide `examples` for one-tap demo queries.
 */
function AskPanel({
  label = 'Ask your data',
  value,
  onChange,
  onAsk,
  examples = [],
  placeholder = 'Ask anything about your operation…',
  loading = false,
  children,
  className = '',
  ...rest
}) {
  const submit = q => {
    if (onAsk) onAsk(q != null ? q : value);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-ask ${className}`
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.AiLabel, {
    size: "md"
  }, label), /*#__PURE__*/React.createElement("form", {
    className: "ro-ask__row",
    onSubmit: e => {
      e.preventDefault();
      submit();
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "ro-ask__spark"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z"
  }))), /*#__PURE__*/React.createElement("input", {
    className: "ro-ask__input",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange && onChange(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "ro-ask__send",
    "aria-label": "Ask"
  }, /*#__PURE__*/React.createElement(Arrow, null))), examples.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "ro-ask__examples"
  }, examples.map(ex => /*#__PURE__*/React.createElement("button", {
    key: ex,
    type: "button",
    className: "ro-ask__chip",
    onClick: () => {
      onChange && onChange(ex);
      submit(ex);
    }
  }, ex))), (loading || children) && /*#__PURE__*/React.createElement("div", {
    className: "ro-ask__answer"
  }, loading ? /*#__PURE__*/React.createElement("div", {
    className: "ro-ask__loading"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), "Reading your data\u2026") : children));
}
Object.assign(__ds_scope, { AskPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/AskPanel.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/CommandMenu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-cmd-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Spark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"
}));

/**
 * Command-palette natural-language entry. Type a job in plain English; pass an
 * `aiPreview` node to show the parsed interpretation. Presentational + keyboard
 * navigable over a flat list built from `sections`.
 */
function CommandMenu({
  open,
  onClose,
  value,
  onValueChange,
  placeholder = 'Describe a job, or search…',
  modes = null,
  mode,
  onModeChange,
  aiPreview = null,
  sections = [],
  footerHint = 'Enter to create',
  className = '',
  ...rest
}) {
  const flat = React.useMemo(() => sections.flatMap(s => s.items.map(it => ({
    ...it,
    _sec: s.label
  }))), [sections]);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    setActive(0);
  }, [value, open]);
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose && onClose();else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive(i => Math.min(i + 1, flat.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        const it = flat[active];
        it && it.onSelect && it.onSelect(it);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, flat, active, onClose]);
  if (!open) return null;
  let idx = -1;
  return /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__backdrop",
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-cmd ${className}`,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Command menu"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__head"
  }, /*#__PURE__*/React.createElement(__ds_scope.AiLabel, null, "RollOps Intelligence"), modes && /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__modes",
    role: "group",
    "aria-label": "Mode"
  }, modes.map(m => /*#__PURE__*/React.createElement("button", {
    key: m.id,
    type: "button",
    className: "ro-cmd__mode",
    "aria-pressed": mode === m.id,
    onClick: () => onModeChange && onModeChange(m.id)
  }, m.label)))), /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__inputrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ro-cmd__spark"
  }, /*#__PURE__*/React.createElement(Spark, null)), /*#__PURE__*/React.createElement("input", {
    className: "ro-cmd__input",
    autoFocus: true,
    value: value,
    placeholder: placeholder,
    onChange: e => onValueChange && onValueChange(e.target.value)
  }), /*#__PURE__*/React.createElement("span", {
    className: "ro-cmd__esc"
  }, "esc")), aiPreview && /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__preview"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__previewlabel"
  }, /*#__PURE__*/React.createElement(Spark, null), "Interpreted"), /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__chips"
  }, aiPreview)), /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__list"
  }, sections.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__sec"
  }, s.label), s.items.map(it => {
    idx += 1;
    const i = idx;
    return /*#__PURE__*/React.createElement("div", {
      key: it.id || it.label,
      className: "ro-cmd__item",
      "data-active": i === active ? 'true' : undefined,
      onMouseEnter: () => setActive(i),
      onClick: () => it.onSelect && it.onSelect(it)
    }, it.icon && /*#__PURE__*/React.createElement("span", {
      className: "ro-cmd__ic"
    }, it.icon), /*#__PURE__*/React.createElement("span", {
      className: "ro-cmd__lbl"
    }, it.label), it.meta && /*#__PURE__*/React.createElement("span", {
      className: "ro-cmd__meta"
    }, it.meta));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "ro-cmd__foot"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "ro-cmd__key"
  }, "\u2191"), /*#__PURE__*/React.createElement("span", {
    className: "ro-cmd__key"
  }, "\u2193"), " navigate"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "ro-cmd__key"
  }, "\u21B5"), " ", footerHint))));
}
Object.assign(__ds_scope, { CommandMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/CommandMenu.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/LeadDraftCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'ro-lead-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Lock = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("rect", {
  x: "5",
  y: "11",
  width: "14",
  height: "9",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8 11V8a4 4 0 0 1 8 0v3"
}));
const Send = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
}));
const Chat = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"
}));

/**
 * After-hours lead-response assist. AI drafts the reply; a PERSON reviews and
 * sends. Never auto-sends — captures the lead, keeps the human in the loop.
 */
function LeadDraftCard({
  lead,
  draft,
  owner = 'your office',
  when,
  channel = 'text',
  sendLabel = 'Review & send',
  onSend,
  onEdit,
  onDismiss,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-lead ${className}`
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__head"
  }, /*#__PURE__*/React.createElement(__ds_scope.AiLabel, null, "Drafted reply"), /*#__PURE__*/React.createElement("span", {
    className: "ro-lead__tag"
  }, "After-hours lead", when ? ` · ${when}` : '')), lead && /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__lead"
  }, lead), /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__draft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__channel"
  }, /*#__PURE__*/React.createElement(Chat, null), channel === 'email' ? 'Email draft' : 'Text draft'), /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__quote"
  }, draft)), /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__hold"
  }, /*#__PURE__*/React.createElement(Lock, null), "Held for ", owner, " \xB7 won't send automatically"), /*#__PURE__*/React.createElement("div", {
    className: "ro-lead__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-lead__send",
    onClick: onSend
  }, /*#__PURE__*/React.createElement(Send, null), sendLabel), onEdit && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-lead__ghost",
    onClick: onEdit
  }, "Edit"), onDismiss && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-lead__ghost ro-lead__ghost--end",
    onClick: onDismiss
  }, "Dismiss")));
}
Object.assign(__ds_scope, { LeadDraftCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/LeadDraftCard.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/NudgeCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-nudge{ display:flex; gap:11px; padding:12px 13px; background:var(--surface);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-nudge__ic{ flex:none; width:30px; height:30px; border-radius:var(--radius-md);
  background:var(--accent-tint); color:var(--accent-600); display:inline-flex; align-items:center; justify-content:center; }
.ro-nudge__ic svg{ width:16px; height:16px; }
.ro-nudge__body{ flex:1; min-width:0; }
.ro-nudge__head{ display:flex; align-items:center; gap:8px; margin-bottom:5px; }
.ro-nudge__metric{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted);
  background:var(--surface-sunken); border-radius:var(--radius-sm); padding:1px 6px; }
.ro-nudge__text{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-body); line-height:1.45; }
.ro-nudge__text b{ color:var(--text-strong); font-weight:var(--weight-semibold); }
.ro-nudge__foot{ display:flex; align-items:center; flex-wrap:wrap; gap:10px; row-gap:6px; margin-top:10px; }
.ro-nudge__btn{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 12px; border:1px solid var(--border);
  background:var(--surface); color:var(--text-strong); border-radius:var(--radius-md); cursor:pointer;
  font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  transition:background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard); }
.ro-nudge__btn:hover{ background:var(--surface-hover); border-color:var(--border-strong); }
.ro-nudge__btn svg{ width:14px; height:14px; }
.ro-nudge__owner{ display:inline-flex; align-items:center; gap:5px; font-size:var(--text-xs); color:var(--text-muted); }
.ro-nudge__owner svg{ width:13px; height:13px; }
.ro-nudge__x{ margin-left:auto; border:none; background:transparent; color:var(--text-subtle); cursor:pointer;
  width:26px; height:26px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center; }
.ro-nudge__x:hover{ background:var(--surface-hover); color:var(--text-strong); }
.ro-nudge__x svg{ width:15px; height:15px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-nudge-css')) {
  const s = document.createElement('style');
  s.id = 'ro-nudge-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const ArrowR = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14M13 6l6 6-6 6"
}));
const X = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));

/**
 * Ambient missed-revenue / idle-asset nudge. Observes quietly and ROUTES the
 * work to a person — it never acts on the customer itself.
 */
function NudgeCard({
  icon = null,
  children,
  metric,
  actionLabel = 'Hand to office',
  owner = 'office',
  onAction,
  onDismiss,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-nudge ${className}`,
    role: "note"
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ro-nudge__ic"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "ro-nudge__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-nudge__head"
  }, /*#__PURE__*/React.createElement(AiLabelInline, null), metric && /*#__PURE__*/React.createElement("span", {
    className: "ro-nudge__metric"
  }, metric), onDismiss && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-nudge__x",
    "aria-label": "Dismiss",
    onClick: onDismiss
  }, /*#__PURE__*/React.createElement(X, null))), /*#__PURE__*/React.createElement("div", {
    className: "ro-nudge__text"
  }, children), /*#__PURE__*/React.createElement("div", {
    className: "ro-nudge__foot"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-nudge__btn",
    onClick: onAction
  }, actionLabel, /*#__PURE__*/React.createElement(ArrowR, null)), /*#__PURE__*/React.createElement("span", {
    className: "ro-nudge__owner"
  }, /*#__PURE__*/React.createElement(Person, null), "Routes to ", owner))));
}
const Person = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "8",
  r: "3.2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"
}));
function AiLabelInline() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontFamily: 'var(--font-ui)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-accent)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "12",
    height: "12",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z"
  })), "Intelligence");
}
Object.assign(__ds_scope, { NudgeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/NudgeCard.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/SmartSuggest.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-suggest{ display:flex; align-items:center; gap:11px; padding:10px 11px 10px 12px;
  background:var(--accent-tint); border:1px solid var(--accent-tint-border); border-radius:var(--radius-lg); }
.ro-suggest__spark{ flex:none; display:inline-flex; align-items:center; justify-content:center;
  width:26px; height:26px; border-radius:var(--radius-sm); background:var(--surface); color:var(--accent-500);
  box-shadow:var(--shadow-xs); }
.ro-suggest__spark svg{ width:15px; height:15px; }
.ro-suggest__body{ flex:1; min-width:0; }
.ro-suggest__title{ font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.25; }
.ro-suggest__title b{ color:var(--text-accent); font-weight:var(--weight-bold); }
.ro-suggest__reason{ font-size:var(--text-xs); color:var(--text-muted); margin-top:1px;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ro-suggest__actions{ flex:none; display:flex; align-items:center; gap:6px; }
.ro-suggest__accept{ height:30px; padding:0 13px; border:none; border-radius:var(--radius-md);
  background:var(--accent); color:#fff; font-family:var(--font-ui); font-size:var(--text-sm);
  font-weight:var(--weight-semibold); cursor:pointer; transition:background var(--duration-fast) var(--ease-standard); }
.ro-suggest__accept:hover{ background:var(--accent-hover); }
.ro-suggest__dismiss{ width:30px; height:30px; border:none; background:transparent; color:var(--text-muted);
  border-radius:var(--radius-md); cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  transition:background var(--duration-fast), color var(--duration-fast); }
.ro-suggest__dismiss:hover{ background:rgba(255,255,255,.6); color:var(--text-strong); }
.ro-suggest__dismiss svg{ width:16px; height:16px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-suggest-css')) {
  const s = document.createElement('style');
  s.id = 'ro-suggest-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Spark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 3l1.6 4.8L18 9.4l-4.4 1.6L12 16l-1.6-5L6 9.4l4.4-1.6L12 3Z"
}));
const X = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));

/** One-tap AI suggestion (smart-assign). Discreet accent-tinted row. */
function SmartSuggest({
  title,
  reason,
  acceptLabel = 'Assign',
  onAccept,
  onDismiss,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-suggest ${className}`,
    role: "group",
    "aria-label": "Suggestion"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ro-suggest__spark"
  }, /*#__PURE__*/React.createElement(Spark, null)), /*#__PURE__*/React.createElement("div", {
    className: "ro-suggest__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-suggest__title"
  }, title), reason && /*#__PURE__*/React.createElement("div", {
    className: "ro-suggest__reason"
  }, reason)), /*#__PURE__*/React.createElement("div", {
    className: "ro-suggest__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-suggest__accept",
    onClick: onAccept
  }, acceptLabel), onDismiss && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-suggest__dismiss",
    "aria-label": "Dismiss",
    onClick: onDismiss
  }, /*#__PURE__*/React.createElement(X, null))));
}
Object.assign(__ds_scope, { SmartSuggest });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/SmartSuggest.jsx", error: String((e && e.message) || e) }); }

// components/intelligence/WatchInsight.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-watch{ display:flex; gap:11px; padding:12px 13px; background:var(--surface);
  border:1px solid var(--border-subtle); border-radius:var(--radius-lg); }
.ro-watch__eye{ flex:none; position:relative; width:26px; height:26px; border-radius:var(--radius-sm);
  background:var(--accent-tint); color:var(--accent-600); display:inline-flex; align-items:center; justify-content:center; }
.ro-watch__eye svg{ width:15px; height:15px; }
.ro-watch__live{ position:absolute; top:-2px; right:-2px; width:7px; height:7px; border-radius:50%;
  background:var(--accent-500); border:2px solid var(--surface); }
.ro-watch__live::after{ content:""; position:absolute; inset:-1px; border-radius:50%; background:var(--accent-500);
  opacity:.4; animation:ro-dotpulse 2s var(--ease-out) infinite; }
.ro-watch__body{ flex:1; min-width:0; }
.ro-watch__label{ display:flex; align-items:center; gap:7px; margin-bottom:4px; }
.ro-watch__overline{ display:inline-flex; align-items:center; gap:5px; font-family:var(--font-ui); font-size:var(--text-2xs); font-weight:var(--weight-bold);
  text-transform:uppercase; letter-spacing:var(--tracking-caps); color:var(--text-accent); }
.ro-watch__overline svg{ width:12px; height:12px; }
.ro-watch__metric{ font-family:var(--font-mono); font-size:var(--text-2xs); color:var(--text-muted); margin-top:5px; }
.ro-watch__text{ font-family:var(--font-ui); font-size:var(--text-sm); color:var(--text-body); line-height:1.4; }
.ro-watch__text b{ color:var(--text-strong); font-weight:var(--weight-semibold); }
.ro-watch__cta{ margin-top:9px; display:inline-flex; align-items:center; gap:5px; background:none; border:none; padding:0;
  cursor:pointer; font-family:var(--font-ui); font-size:var(--text-sm); font-weight:var(--weight-semibold);
  color:var(--text-accent); letter-spacing:var(--tracking-tight); }
.ro-watch__cta svg{ width:14px; height:14px; transition:transform var(--duration-fast) var(--ease-standard); }
.ro-watch__cta:hover svg{ transform:translateX(2px); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-watch-css')) {
  const s = document.createElement('style');
  s.id = 'ro-watch-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const Eye = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "2.6"
}));
const Arrow = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14M13 6l6 6-6 6"
}));
const Spark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 2.5l1.7 5.3 5.3 1.7-5.3 1.7L12 16.5l-1.7-5.3L5 9.5l5.3-1.7L12 2.5Z"
}));

/** Ambient AI monitor — the named "Watch" insight (e.g. overdue containers). */
function WatchInsight({
  overline = 'Watch',
  metric,
  children,
  ctaLabel,
  onCta,
  live = true,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-watch ${className}`,
    role: "note"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ro-watch__eye"
  }, /*#__PURE__*/React.createElement(Eye, null), live && /*#__PURE__*/React.createElement("span", {
    className: "ro-watch__live"
  })), /*#__PURE__*/React.createElement("div", {
    className: "ro-watch__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-watch__label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ro-watch__overline"
  }, /*#__PURE__*/React.createElement(Spark, null), overline)), /*#__PURE__*/React.createElement("div", {
    className: "ro-watch__text"
  }, children), metric && /*#__PURE__*/React.createElement("div", {
    className: "ro-watch__metric"
  }, metric), ctaLabel && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-watch__cta",
    onClick: onCta
  }, ctaLabel, /*#__PURE__*/React.createElement(Arrow, null))));
}
Object.assign(__ds_scope, { WatchInsight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/intelligence/WatchInsight.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-tabs{ display:flex; align-items:center; gap:2px; border-bottom:1px solid var(--border-subtle); }
.ro-tab{ position:relative; display:inline-flex; align-items:center; gap:7px; height:38px; padding:0 12px;
  border:none; background:transparent; cursor:pointer; font-family:var(--font-ui); font-size:var(--text-sm);
  font-weight:var(--weight-semibold); letter-spacing:var(--tracking-tight); color:var(--text-muted);
  border-radius:var(--radius-sm) var(--radius-sm) 0 0;
  transition:color var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard); }
.ro-tab svg{ width:15px; height:15px; }
.ro-tab:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-tab:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.ro-tab[aria-selected="true"]{ color:var(--text-strong); }
.ro-tab[aria-selected="true"]::after{ content:""; position:absolute; left:8px; right:8px; bottom:-1px; height:2px;
  background:var(--accent-500); border-radius:2px 2px 0 0; }
.ro-tab__count{ display:inline-flex; align-items:center; justify-content:center; min-width:18px; height:18px;
  padding:0 5px; border-radius:var(--radius-full); background:var(--surface-sunken); color:var(--text-muted);
  font-family:var(--font-mono); font-size:var(--text-2xs); font-weight:var(--weight-medium); }
.ro-tab[aria-selected="true"] .ro-tab__count{ background:var(--accent-tint); color:var(--text-accent); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-tabs-css')) {
  const s = document.createElement('style');
  s.id = 'ro-tabs-css';
  s.textContent = css;
  document.head.appendChild(s);
}

/** Underline tabs. Controlled via value/onChange. Items may carry a count + icon. */
function Tabs({
  items = [],
  value,
  onChange,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-tabs ${className}`,
    role: "tablist"
  }, rest), items.map(it => {
    const tab = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const active = value === tab.value;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.value,
      type: "button",
      className: "ro-tab",
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(tab.value)
    }, tab.icon, tab.label, tab.count != null && /*#__PURE__*/React.createElement("span", {
      className: "ro-tab__count"
    }, tab.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const css = `
.ro-dialog__backdrop{ position:fixed; inset:0; z-index:80; background:rgba(28,25,23,.38);
  backdrop-filter:blur(2px); -webkit-backdrop-filter:blur(2px);
  display:flex; align-items:center; justify-content:center; padding:24px;
  animation:ro-fade var(--duration-base) var(--ease-standard); }
@keyframes ro-fade{ from{ opacity:0; } to{ opacity:1; } }
.ro-dialog{ width:480px; max-width:100%; max-height:88vh; display:flex; flex-direction:column;
  background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--radius-xl);
  box-shadow:var(--shadow-xl); overflow:clip;
  animation:ro-pop var(--duration-base) var(--ease-out); }
@keyframes ro-pop{ from{ opacity:0; transform:translateY(8px) scale(.98); } to{ opacity:1; transform:none; } }
.ro-dialog[data-size="sm"]{ width:380px; }
.ro-dialog[data-size="lg"]{ width:640px; }
.ro-dialog__head{ display:flex; align-items:flex-start; gap:12px; padding:18px 20px 14px; }
.ro-dialog__titles{ flex:1; min-width:0; }
.ro-dialog__title{ font-family:var(--font-display); font-size:var(--text-xl); font-weight:var(--weight-semibold);
  color:var(--text-strong); letter-spacing:var(--tracking-tight); line-height:1.2; }
.ro-dialog__sub{ font-size:var(--text-sm); color:var(--text-muted); margin-top:3px; }
.ro-dialog__x{ flex:none; border:none; background:transparent; cursor:pointer; color:var(--text-subtle);
  width:30px; height:30px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; justify-content:center;
  margin:-4px -4px 0 0; transition:color var(--duration-fast), background var(--duration-fast); }
.ro-dialog__x:hover{ color:var(--text-strong); background:var(--surface-hover); }
.ro-dialog__x svg{ width:18px; height:18px; }
.ro-dialog__body{ padding:0 20px 4px; overflow:auto; }
.ro-dialog__foot{ display:flex; align-items:center; justify-content:flex-end; gap:8px;
  padding:16px 20px; margin-top:8px; border-top:1px solid var(--border-subtle); background:var(--surface-sunken); }
`;
if (typeof document !== 'undefined' && !document.getElementById('ro-dialog-css')) {
  const s = document.createElement('style');
  s.id = 'ro-dialog-css';
  s.textContent = css;
  document.head.appendChild(s);
}
const X = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));

/** Centered modal. Controlled via `open`; render `footer` for actions. */
function Dialog({
  open,
  onClose,
  title,
  subtitle,
  footer = null,
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__backdrop",
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    className: `ro-dialog ${className}`,
    role: "dialog",
    "aria-modal": "true",
    "data-size": size
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__titles"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__title"
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__sub"
  }, subtitle)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ro-dialog__x",
    "aria-label": "Close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(X, null))), /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "ro-dialog__foot"
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/App.jsx
try { (() => {
/* App — composes the console: nav, ⌘K command menu, assign flow, toasts. */
const A = window.RollOpsDesignSystem_3f2f79;
function EmptyScreen({
  icon,
  title,
  note
}) {
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      maxWidth: 520
    }
  }, /*#__PURE__*/React.createElement(A.Callout, {
    tone: "neutral",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": icon
    }),
    title: title
  }, note));
}
function AssignDialog({
  job,
  onClose,
  onConfirm
}) {
  const best = window.RO.drivers.find(d => d.status === 'available') || window.RO.drivers[0];
  const [driver, setDriver] = React.useState(best.name);
  if (!job) return null;
  return /*#__PURE__*/React.createElement(A.Dialog, {
    open: true,
    onClose: onClose,
    title: "Assign job",
    subtitle: `${job.id} · ${job.size} ${job.kind} · ${job.address}`,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(A.Button, {
      variant: "ghost",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement(A.Button, {
      variant: "primary",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "check"
      }),
      onClick: () => onConfirm(job, driver)
    }, "Assign job"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      paddingBottom: 4
    }
  }, /*#__PURE__*/React.createElement(A.SmartSuggest, {
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Assign to ", /*#__PURE__*/React.createElement("b", null, best.truck, " \u2014 ", best.name.split(' ')[0])),
    reason: `Closest available · 0.8 mi · ${best.note.toLowerCase()}`,
    acceptLabel: "Use",
    onAccept: () => setDriver(best.name)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Driver"), /*#__PURE__*/React.createElement(A.Select, {
    value: driver,
    onChange: e => setDriver(e.target.value),
    options: window.RO.drivers.filter(d => d.status !== 'off').map(d => d.name)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Time window"), /*#__PURE__*/React.createElement(A.Select, {
    options: ['8:00–10:00', '10:00–12:00', '1:00–3:00'],
    defaultValue: job.window
  }))), /*#__PURE__*/React.createElement(A.Input, {
    label: "Note for driver",
    placeholder: "Gate code, placement instructions\u2026",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "message-square"
    })
  })));
}
const lbl = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-strong)',
  marginBottom: 6
};
function App() {
  const [nav, setNav] = React.useState('dispatch');
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [q, setQ] = React.useState('');
  const [assignJob, setAssignJob] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  React.useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);
  const fireToast = t => setToast(t);
  const confirmAssign = (job, driver) => {
    setAssignJob(null);
    const truck = (window.RO.drivers.find(d => d.name === driver) || {}).truck || 'a truck';
    fireToast({
      title: `${job.id} assigned to ${truck}`,
      desc: `${driver.split(' ')[0]} notified · routing updated`
    });
  };
  const titles = {
    dispatch: ['Dispatch', "Thursday, June 26 · Eastside Yard"],
    containers: ['Containers', '240 total · 96 in yard'],
    drivers: ['Drivers', '6 on shift'],
    customers: ['Customers', '128 accounts'],
    invoices: ['Invoices', '4 awaiting review'],
    settings: ['Settings', 'Operator · Acme Roll-Offs']
  };
  const looksLikeJob = /\d/.test(q) && q.length > 6;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppShell, {
    nav: nav,
    onNav: setNav,
    title: titles[nav][0],
    subtitle: titles[nav][1],
    onCommand: () => setCmdOpen(true),
    headerActions: /*#__PURE__*/React.createElement(A.Button, {
      variant: "primary",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "plus"
      }),
      onClick: () => setCmdOpen(true)
    }, "New job")
  }, nav === 'dispatch' && /*#__PURE__*/React.createElement(DispatchBoard, {
    onAssign: setAssignJob,
    onWatch: () => setNav('containers')
  }), nav === 'containers' && /*#__PURE__*/React.createElement(ContainersView, null), nav === 'drivers' && /*#__PURE__*/React.createElement(DriversView, null), nav === 'customers' && /*#__PURE__*/React.createElement(CustomersView, null), nav === 'invoices' && /*#__PURE__*/React.createElement(InvoicesView, null), nav === 'settings' && /*#__PURE__*/React.createElement(EmptyScreen, {
    icon: "settings",
    title: "Operator settings",
    note: "Accent color and logo are per-tenant tokens \u2014 swap to rebrand for another operator."
  })), /*#__PURE__*/React.createElement(AssignDialog, {
    job: assignJob,
    onClose: () => setAssignJob(null),
    onConfirm: confirmAssign
  }), /*#__PURE__*/React.createElement(A.CommandMenu, {
    open: cmdOpen,
    onClose: () => setCmdOpen(false),
    value: q,
    onValueChange: setQ,
    aiPreview: looksLikeJob ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(A.Tag, {
      mono: true
    }, "30 yd"), /*#__PURE__*/React.createElement(A.Tag, {
      icon: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "map-pin"
      })
    }, "14 Maple St"), /*#__PURE__*/React.createElement(A.Tag, {
      icon: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "calendar"
      })
    }, "Tomorrow 8:00")) : null,
    sections: looksLikeJob ? [{
      label: 'Create',
      items: [{
        id: 'new',
        icon: /*#__PURE__*/React.createElement("i", {
          "data-lucide": "package-plus"
        }),
        label: 'New delivery — 30 yd to 14 Maple St',
        meta: '↵',
        onSelect: () => {
          setCmdOpen(false);
          setQ('');
          fireToast({
            title: 'Draft job created',
            desc: 'JOB-1190 · review and assign'
          });
        }
      }]
    }] : [{
      label: 'Create',
      items: [{
        id: 'd',
        icon: /*#__PURE__*/React.createElement("i", {
          "data-lucide": "package-plus"
        }),
        label: 'New delivery',
        meta: 'D'
      }, {
        id: 'p',
        icon: /*#__PURE__*/React.createElement("i", {
          "data-lucide": "package-minus"
        }),
        label: 'New pickup',
        meta: 'P'
      }]
    }, {
      label: 'Jump to',
      items: [{
        id: 'c1',
        icon: /*#__PURE__*/React.createElement("i", {
          "data-lucide": "container"
        }),
        label: 'Container RO-2240',
        meta: 'on site',
        onSelect: () => {
          setCmdOpen(false);
          setNav('containers');
        }
      }, {
        id: 'c2',
        icon: /*#__PURE__*/React.createElement("i", {
          "data-lucide": "building-2"
        }),
        label: 'Maple St Builders',
        meta: '4 jobs'
      }]
    }],
    footerHint: looksLikeJob ? 'create job' : 'open'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: 20,
      bottom: 20,
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, toast && /*#__PURE__*/React.createElement(A.Toast, {
    tone: "success",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "circle-check-big"
    }),
    title: toast.title,
    description: toast.desc,
    onClose: () => setToast(null)
  })));
}
function mount() {
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
}
if (window.RollOpsDesignSystem_3f2f79) {
  mount();
} else {
  document.getElementById('root').innerHTML = '<div style="height:100vh;display:flex;align-items:center;justify-content:center;font-family:var(--font-ui);color:var(--text-muted);gap:10px;font-size:14px">Loading RollOps components…</div>';
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/AppShell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* AppShell — sidebar + topbar chrome for the RollOps dispatch console. */
const NS = window.RollOpsDesignSystem_3f2f79;
function NavItem({
  icon,
  label,
  count,
  active,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      height: 36,
      padding: '0 10px',
      border: 'none',
      cursor: 'pointer',
      borderRadius: 'var(--radius-md)',
      textAlign: 'left',
      fontFamily: 'var(--font-ui)',
      fontSize: 14,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      background: active ? 'var(--accent-tint)' : hover ? 'var(--surface-hover)' : 'transparent',
      color: active ? 'var(--text-accent)' : 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    style: {
      width: 17,
      height: 17,
      opacity: active ? 1 : 0.8
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: active ? 'var(--text-accent)' : 'var(--text-subtle)'
    }
  }, count));
}
function AppShell({
  nav,
  onNav,
  title,
  subtitle,
  onCommand,
  headerActions,
  children
}) {
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const items = [{
    id: 'dispatch',
    icon: 'layout-dashboard',
    label: 'Dispatch',
    count: 18
  }, {
    id: 'containers',
    icon: 'container',
    label: 'Containers',
    count: 240
  }, {
    id: 'drivers',
    icon: 'truck',
    label: 'Drivers',
    count: 6
  }, {
    id: 'customers',
    icon: 'building-2',
    label: 'Customers'
  }, {
    id: 'invoices',
    icon: 'receipt',
    label: 'Invoices',
    count: 4
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100vh',
      background: 'var(--canvas)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 234,
      flex: 'none',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '14px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '4px 6px 18px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/acme-ink.svg",
    alt: "Acme Roll-Offs",
    style: {
      height: 48,
      width: 'auto'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 18,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "Acme Roll-Offs"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10.5,
      color: 'var(--text-subtle)',
      letterSpacing: '0.06em',
      marginTop: 1
    }
  }, "ROLLOPS \xB7 DISPATCH"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, items.map(it => /*#__PURE__*/React.createElement(NavItem, _extends({
    key: it.id
  }, it, {
    active: nav === it.id,
    onClick: () => onNav(it.id)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: "settings",
    label: "Settings",
    active: nav === 'settings',
    onClick: () => onNav('settings')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 8px 2px',
      marginTop: 8,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "warehouse",
    style: {
      width: 16,
      height: 16,
      color: 'var(--text-muted)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, "Eastside Yard"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, "42 of 60 containers"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      height: 62,
      flex: 'none',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface)',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '0 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 19,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em',
      lineHeight: 1.1
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      marginTop: 1
    }
  }, subtitle)), /*#__PURE__*/React.createElement("button", {
    onClick: onCommand,
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      height: 36,
      padding: '0 11px',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface)',
      cursor: 'pointer',
      color: 'var(--text-subtle)',
      fontFamily: 'var(--font-ui)',
      fontSize: 13,
      minWidth: 230
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "sparkles",
    style: {
      width: 16,
      height: 16,
      color: 'var(--accent-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, "Describe a job, or search\u2026"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 5,
      padding: '1px 6px',
      background: 'var(--surface-sunken)'
    }
  }, "\u2318K")), headerActions, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 26,
      background: 'var(--border-subtle)'
    }
  }), NS.Avatar ? /*#__PURE__*/React.createElement(NS.Avatar, {
    name: "Avery Cole",
    size: "md"
  }) : null), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children)));
}
Object.assign(window, {
  AppShell
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/ContainersView.jsx
try { (() => {
/* ContainersView — inventory table with status + aging. */
const C = window.RollOpsDesignSystem_3f2f79;
function ContainersView() {
  const [tab, setTab] = React.useState('all');
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const all = window.RO.containers;
  const rows = tab === 'all' ? all : tab === 'yard' ? all.filter(c => c.location.includes('Yard')) : all.filter(c => c.status === 'overdue' || c.days >= 14);
  const cell = {
    padding: '11px 14px',
    fontSize: 13,
    color: 'var(--text-body)',
    borderTop: '1px solid var(--border-subtle)',
    textAlign: 'left'
  };
  const th = {
    padding: '9px 14px',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-caps)',
    color: 'var(--text-subtle)',
    textAlign: 'left',
    background: 'var(--surface-sunken)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(C.Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: 'all',
      label: 'All',
      count: 240
    }, {
      value: 'yard',
      label: 'In yard',
      count: 96
    }, {
      value: 'watch',
      label: 'Watch',
      count: 12
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Container"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Size"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Status"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Location"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Days on site"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Customer"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      width: 44
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, rows.map(c => {
    const [tone, label] = window.RO.contTone[c.status];
    const aging = c.days >= 14;
    return /*#__PURE__*/React.createElement("tr", {
      key: c.id
    }, /*#__PURE__*/React.createElement("td", {
      style: cell
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        color: 'var(--text-strong)'
      }
    }, c.id)), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, /*#__PURE__*/React.createElement(C.Tag, {
      mono: true,
      size: "sm"
    }, c.size)), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, /*#__PURE__*/React.createElement(C.StatusPill, {
      tone: tone,
      size: "sm"
    }, label)), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, c.location), /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        fontFamily: 'var(--font-mono)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: aging ? 'var(--amber-600)' : 'var(--text-body)',
        fontWeight: aging ? 600 : 400
      }
    }, c.days === 0 ? '—' : c.days + 'd', aging && /*#__PURE__*/React.createElement("i", {
      "data-lucide": "eye",
      style: {
        width: 13,
        height: 13,
        marginLeft: 6,
        verticalAlign: '-2px'
      }
    }))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        color: 'var(--text-muted)'
      }
    }, c.customer), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, /*#__PURE__*/React.createElement(C.IconButton, {
      label: "Options",
      size: "sm"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "ellipsis"
    }))));
  })))));
}
Object.assign(window, {
  ContainersView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/ContainersView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/CustomersView.jsx
try { (() => {
/* CustomersView — admin customer accounts. */
const CV = window.RollOpsDesignSystem_3f2f79;
const cvMoney = n => n > 0 ? '$' + n.toLocaleString() : '—';
function CustomersView() {
  const [tab, setTab] = React.useState('all');
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const all = window.RO_ADMIN.customers;
  const rows = tab === 'all' ? all : tab === 'active' ? all.filter(c => c.status === 'active') : all.filter(c => c.status === 'quiet');
  const th = {
    padding: '9px 16px',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-caps)',
    color: 'var(--text-subtle)',
    textAlign: 'left',
    background: 'var(--surface-sunken)'
  };
  const td = {
    padding: '11px 16px',
    fontSize: 13,
    color: 'var(--text-body)',
    borderTop: '1px solid var(--border-subtle)',
    textAlign: 'left'
  };
  const num = {
    ...td,
    fontFamily: 'var(--font-mono)',
    textAlign: 'right'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(CV.Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: 'all',
      label: 'All',
      count: all.length
    }, {
      value: 'active',
      label: 'Active',
      count: all.filter(c => c.status === 'active').length
    }, {
      value: 'quiet',
      label: 'Quiet 90+ days',
      count: all.filter(c => c.status === 'quiet').length
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Customer"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Type"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      textAlign: 'right'
    }
  }, "Active"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      textAlign: 'right'
    }
  }, "Jobs YTD"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Last order"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      textAlign: 'right'
    }
  }, "Balance"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      width: 110
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, rows.map(c => {
    const quiet = c.status === 'quiet';
    return /*#__PURE__*/React.createElement("tr", {
      key: c.id
    }, /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: 'var(--text-strong)',
        fontSize: 13.5
      }
    }, c.name)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        color: 'var(--text-muted)'
      }
    }, c.type), /*#__PURE__*/React.createElement("td", {
      style: num
    }, c.active || '—'), /*#__PURE__*/React.createElement("td", {
      style: num
    }, c.jobsYtd), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6
      }
    }, quiet ? /*#__PURE__*/React.createElement(CV.StatusPill, {
      tone: "warning",
      size: "sm"
    }, c.lastDays, "d ago") : /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12.5
      }
    }, c.lastDays, "d ago"))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...num,
        color: c.balance > 0 ? 'var(--text-strong)' : 'var(--text-subtle)',
        fontWeight: c.balance > 0 ? 600 : 400
      }
    }, cvMoney(c.balance)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, quiet ? /*#__PURE__*/React.createElement(CV.Button, {
      size: "sm",
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "phone-outgoing"
      })
    }, "Win back") : /*#__PURE__*/React.createElement(CV.IconButton, {
      label: "Open"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "chevron-right"
    }))));
  })))));
}
Object.assign(window, {
  CustomersView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/CustomersView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/DispatchBoard.jsx
try { (() => {
/* DispatchBoard — single-screen console dashboard (compact; columns bottom-aligned). */
const D = window.RollOpsDesignSystem_3f2f79;
function kindIcon(kind) {
  return kind === 'Delivery' ? 'package-plus' : kind === 'Pickup' ? 'package-minus' : 'repeat';
}
const cardStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-xs)'
};
const colHead = {
  fontFamily: 'var(--font-display)',
  fontSize: 15,
  fontWeight: 600,
  color: 'var(--text-strong)',
  letterSpacing: '-0.02em'
};
function JobRow({
  job,
  onAssign
}) {
  const [hover, setHover] = React.useState(false);
  const [suggest, setSuggest] = React.useState(false);
  const [assigned, setAssigned] = React.useState(job.driver || null);
  const [tone, label] = window.RO.jobTone[job.status] || ['neutral', job.status];
  const sug = window.RO.drivers.find(d => d.status === 'available') || window.RO.drivers[0];
  const area = job.address.replace(/^[0-9]+\s*/, '');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '8px 14px',
      background: hover ? 'var(--surface-hover)' : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      flex: 'none',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-sunken)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": kindIcon(job.kind),
    style: {
      width: 15,
      height: 15
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, job.customer), /*#__PURE__*/React.createElement(D.StatusPill, {
    tone: tone,
    size: "sm",
    pulse: job.status === 'en_route'
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      marginTop: 1
    }
  }, job.size, " \xB7 ", job.window, " \xB7 ", job.address)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 6
    }
  }, assigned ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(D.Avatar, {
    name: assigned,
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-body)',
      fontWeight: 500
    }
  }, assigned.split(' ')[0])) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(D.Button, {
    size: "sm",
    variant: suggest ? 'subtle' : hover ? 'primary' : 'secondary',
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "sparkles"
    }),
    onClick: () => setSuggest(s => !s)
  }, "Suggest"), /*#__PURE__*/React.createElement(D.IconButton, {
    label: "Assign manually",
    size: "sm",
    onClick: () => onAssign(job)
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "user-plus"
  }))))), suggest && !assigned && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px 10px'
    }
  }, /*#__PURE__*/React.createElement(D.SmartSuggest, {
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Suggest driver: ", /*#__PURE__*/React.createElement("b", null, sug.truck, " \u2014 ", sug.name.split(' ')[0])),
    reason: `Already running near ${area} — same cluster, frees up soon`,
    acceptLabel: "Accept",
    onAccept: () => {
      setAssigned(sug.name);
      setSuggest(false);
    },
    onDismiss: () => setSuggest(false)
  })));
}
function DriverRow({
  d
}) {
  const tone = {
    en_route: ['info', 'En route'],
    available: ['success', 'Available'],
    busy: ['info', 'On site'],
    off: ['neutral', 'Off']
  }[d.status];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      padding: '6px 0',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(D.Avatar, {
    name: d.name,
    status: d.status === 'busy' ? 'busy' : d.status,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, d.truck, " \xB7 ", d.note)), /*#__PURE__*/React.createElement(D.StatusPill, {
    tone: tone[0],
    size: "sm"
  }, tone[1]));
}
function DispatchBoard({
  onAssign,
  onWatch
}) {
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const {
    jobs,
    drivers
  } = window.RO;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      boxSizing: 'border-box',
      padding: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 10,
      flex: 'none'
    }
  }, [['On-time today', '94', '%', '3%', 'up'], ['Active routes', '6', null, null], ['Unassigned', '4', null, null], ['Overdue', '2', null, null]].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      ...cardStyle,
      padding: '9px 12px'
    }
  }, /*#__PURE__*/React.createElement(D.StatReadout, {
    label: s[0],
    value: s[1],
    unit: s[2],
    delta: s[3],
    deltaDir: s[4] || 'up',
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...cardStyle,
      flex: '1.7 1 0',
      minWidth: 0,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 15px',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: colHead
  }, "Today's runs"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-muted)',
      marginTop: 1
    }
  }, "Thu \xB7 Jun 26 \xB7 6 jobs")), /*#__PURE__*/React.createElement(D.IconButton, {
    label: "Filter",
    variant: "secondary",
    size: "sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "sliders-horizontal"
  })), /*#__PURE__*/React.createElement(D.IconButton, {
    label: "Map",
    size: "sm"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "map"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflow: 'auto'
    }
  }, jobs.map(j => /*#__PURE__*/React.createElement(JobRow, {
    key: j.id,
    job: j,
    onAssign: onAssign
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 0',
      minWidth: 0,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(D.WatchInsight, {
    metric: "\u2248 $1,200 idle rental this week",
    ctaLabel: "Review 3 containers",
    onCta: onWatch
  }, /*#__PURE__*/React.createElement("b", null, "3 containers"), " on site past 14 days near ", /*#__PURE__*/React.createElement("b", null, "Eastside"), "."), /*#__PURE__*/React.createElement(D.NudgeCard, {
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "container"
    }),
    metric: "6 idle \xB7 3 unassigned",
    actionLabel: "Hand to office",
    onAction: () => {}
  }, /*#__PURE__*/React.createElement("b", null, "6 cans"), " idle, ", /*#__PURE__*/React.createElement("b", null, "3 jobs"), " need a driver."), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cardStyle,
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      padding: '2px 15px 8px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '9px 0 3px',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      ...colHead,
      fontSize: 14
    }
  }, "Drivers"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-muted)'
    }
  }, "2 available")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflow: 'auto'
    }
  }, drivers.map(d => /*#__PURE__*/React.createElement(DriverRow, {
    key: d.id,
    d: d
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(D.AiLabel, {
    size: "md"
  }, "RollOps Intelligence"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement(AskBlock, null), /*#__PURE__*/React.createElement(D.LeadDraftCard, {
    when: "2:14 AM",
    channel: "text",
    lead: /*#__PURE__*/React.createElement(React.Fragment, null, "Web lead: ", /*#__PURE__*/React.createElement("b", null, "Mike R."), " \u2014 ", /*#__PURE__*/React.createElement("b", null, "20-yd, Snellville"), " next week."),
    draft: "Hi Mike \u2014 a 20-yard in Snellville next week runs $385 for 7 days, delivery included. Want me on the schedule?",
    sendLabel: "Push details to office",
    onSend: () => {},
    onEdit: () => {},
    onDismiss: () => {}
  }))));
}
function AskBlock() {
  const [q, setQ] = React.useState('How many 30-yard cans are out right now?');
  return /*#__PURE__*/React.createElement(D.AskPanel, {
    label: "Ask your data",
    value: q,
    onChange: setQ,
    onAsk: () => {},
    examples: ['How many 30s are out?', 'Overdue containers?', 'Gross this week?']
  }, /*#__PURE__*/React.createElement(D.StatReadout, {
    label: "30-yard cans out",
    value: "14",
    footnote: "of 22 in fleet",
    size: "sm"
  }));
}
Object.assign(window, {
  DispatchBoard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/DispatchBoard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/DriversView.jsx
try { (() => {
/* DriversView — admin driver roster. */
const DV = window.RollOpsDesignSystem_3f2f79;
const dvTone = {
  en_route: ['info', 'En route'],
  available: ['success', 'Available'],
  busy: ['info', 'On site'],
  off: ['neutral', 'Off']
};
const dvPhones = {
  'TRK-12': '(770) 555-0112',
  'TRK-18': '(770) 555-0188',
  'TRK-22': '(770) 555-0122',
  'TRK-07': '(770) 555-0107',
  'TRK-31': '(770) 555-0131'
};
function DriversView() {
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const drivers = window.RO.drivers;
  const jobsFor = name => window.RO.jobs.filter(j => j.driver === name).length;
  const th = {
    padding: '9px 16px',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-caps)',
    color: 'var(--text-subtle)',
    textAlign: 'left',
    background: 'var(--surface-sunken)'
  };
  const td = {
    padding: '11px 16px',
    fontSize: 13,
    color: 'var(--text-body)',
    borderTop: '1px solid var(--border-subtle)',
    textAlign: 'left'
  };
  const stats = [['On shift', String(drivers.filter(d => d.status !== 'off').length)], ['Available', String(drivers.filter(d => d.status === 'available').length)], ['En route', '1'], ['On site', '1']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 14
    }
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: 15,
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement(DV.StatReadout, {
    label: s[0],
    value: s[1],
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '14px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-display)',
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "Roster"), /*#__PURE__*/React.createElement(DV.Button, {
    size: "sm",
    variant: "secondary",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "user-plus"
    })
  }, "Add driver")), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Driver"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Truck"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Status"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Today"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Activity"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      width: 96
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, drivers.map(d => {
    const [tone, label] = dvTone[d.status];
    return /*#__PURE__*/React.createElement("tr", {
      key: d.id
    }, /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(DV.Avatar, {
      name: d.name,
      status: d.status === 'busy' ? 'busy' : d.status,
      size: "md"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 600,
        color: 'var(--text-strong)'
      }
    }, d.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11.5,
        color: 'var(--text-muted)'
      }
    }, dvPhones[d.id] || '(770) 555-0100')))), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement(DV.Tag, {
      mono: true,
      size: "sm"
    }, d.truck)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement(DV.StatusPill, {
      tone: tone,
      size: "sm"
    }, label)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)'
      }
    }, d.status === 'off' ? '—' : `${jobsFor(d.name)} jobs`), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        color: 'var(--text-muted)'
      }
    }, d.note), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(DV.IconButton, {
      label: "Call",
      size: "sm"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "phone"
    })), /*#__PURE__*/React.createElement(DV.IconButton, {
      label: "Message",
      size: "sm"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "message-square"
    })))));
  })))));
}
Object.assign(window, {
  DriversView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/DriversView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/InvoicesView.jsx
try { (() => {
/* InvoicesView — admin invoices. */
const IV = window.RollOpsDesignSystem_3f2f79;
const ivMoney = n => '$' + n.toLocaleString();
function InvoicesView() {
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const inv = window.RO_ADMIN.invoices;
  const tone = window.RO_ADMIN.invoiceTone;
  const awaiting = inv.filter(i => i.status === 'draft').length;
  const outstanding = inv.filter(i => i.status === 'sent' || i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
  const paid = inv.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const th = {
    padding: '9px 16px',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-caps)',
    color: 'var(--text-subtle)',
    textAlign: 'left',
    background: 'var(--surface-sunken)'
  };
  const td = {
    padding: '11px 16px',
    fontSize: 13,
    color: 'var(--text-body)',
    borderTop: '1px solid var(--border-subtle)',
    textAlign: 'left'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 14
    }
  }, [['Awaiting review', String(awaiting)], ['Outstanding', ivMoney(outstanding)], ['Paid this month', ivMoney(paid)]].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: 15,
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement(IV.StatReadout, {
    label: s[0],
    value: s[1],
    mono: i > 0,
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Invoice"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Customer"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Job"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      textAlign: 'right'
    }
  }, "Amount"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Status"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Date"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      width: 130
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, inv.map(i => {
    const [t, label] = tone[i.status];
    const draft = i.status === 'draft';
    return /*#__PURE__*/React.createElement("tr", {
      key: i.id
    }, /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        color: 'var(--text-strong)'
      }
    }, i.id)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: 'var(--text-strong)',
        fontSize: 13
      }
    }, i.customer)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-muted)'
      }
    }, i.job), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)',
        textAlign: 'right',
        color: 'var(--text-strong)',
        fontWeight: 600
      }
    }, ivMoney(i.amount)), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement(IV.StatusPill, {
      tone: t,
      size: "sm"
    }, label)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-muted)'
      }
    }, i.date), /*#__PURE__*/React.createElement("td", {
      style: td
    }, draft ? /*#__PURE__*/React.createElement(IV.Button, {
      size: "sm",
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "send"
      })
    }, "Review & send") : /*#__PURE__*/React.createElement(IV.IconButton, {
      label: "View invoice"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "external-link"
    }))));
  })))));
}
Object.assign(window, {
  InvoicesView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/InvoicesView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/admin-data.js
try { (() => {
/* Admin data for the console — customers + invoices (fictional). */
window.RO_ADMIN = {
  customers: [{
    id: 'cus-maple',
    name: 'Maple St Builders',
    type: 'Commercial',
    active: 2,
    jobsYtd: 41,
    lastDays: 3,
    balance: 470,
    status: 'active'
  }, {
    id: 'cus-cedar',
    name: 'Cedar Reno LLC',
    type: 'Commercial',
    active: 1,
    jobsYtd: 12,
    lastDays: 1,
    balance: 385,
    status: 'active'
  }, {
    id: 'cus-north',
    name: 'Northgate GC',
    type: 'Commercial',
    active: 1,
    jobsYtd: 28,
    lastDays: 5,
    balance: 1240,
    status: 'active'
  }, {
    id: 'cus-harbor',
    name: 'Harbor Demo Co',
    type: 'Commercial',
    active: 1,
    jobsYtd: 19,
    lastDays: 2,
    balance: 0,
    status: 'active'
  }, {
    id: 'cus-lake',
    name: 'Lakeside Homes',
    type: 'Residential',
    active: 1,
    jobsYtd: 4,
    lastDays: 18,
    balance: 0,
    status: 'active'
  }, {
    id: 'cus-rivera',
    name: 'Rivera Roofing',
    type: 'Commercial',
    active: 1,
    jobsYtd: 22,
    lastDays: 4,
    balance: 620,
    status: 'active'
  }, {
    id: 'cus-northside',
    name: 'Northside Builders',
    type: 'Commercial',
    active: 0,
    jobsYtd: 16,
    lastDays: 92,
    balance: 0,
    status: 'quiet'
  }, {
    id: 'cus-snell',
    name: 'Snellville Homes',
    type: 'Residential',
    active: 0,
    jobsYtd: 3,
    lastDays: 140,
    balance: 0,
    status: 'quiet'
  }],
  invoices: [{
    id: 'INV-2044',
    customer: 'Maple St Builders',
    job: 'JOB-1184',
    amount: 470,
    status: 'draft',
    date: 'Jun 26'
  }, {
    id: 'INV-2042',
    customer: 'Northgate GC',
    job: 'JOB-1186',
    amount: 1240,
    status: 'draft',
    date: 'Jun 26'
  }, {
    id: 'INV-2043',
    customer: 'Rivera Roofing',
    job: 'JOB-1189',
    amount: 620,
    status: 'draft',
    date: 'Jun 26'
  }, {
    id: 'INV-2041',
    customer: 'Cedar Reno LLC',
    job: 'JOB-1185',
    amount: 385,
    status: 'sent',
    date: 'Jun 24'
  }, {
    id: 'INV-2038',
    customer: 'Harbor Demo Co',
    job: 'JOB-1180',
    amount: 410,
    status: 'paid',
    date: 'Jun 18'
  }, {
    id: 'INV-2035',
    customer: 'Lakeside Homes',
    job: 'JOB-1140',
    amount: 385,
    status: 'overdue',
    date: 'Jun 02'
  }],
  invoiceTone: {
    draft: ['neutral', 'Draft'],
    sent: ['info', 'Sent'],
    paid: ['success', 'Paid'],
    overdue: ['danger', 'Overdue']
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/admin-data.js", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-console/data.js
try { (() => {
/* Sample dispatch data for the RollOps console kit (fictional). */
window.RO = function () {
  const drivers = [{
    id: 'TRK-12',
    name: 'Marcus Hill',
    truck: 'Truck 12',
    status: 'en_route',
    note: 'Maple St → yard'
  }, {
    id: 'TRK-18',
    name: 'Dee Alvarez',
    truck: 'Truck 18',
    status: 'available',
    note: 'At yard'
  }, {
    id: 'TRK-22',
    name: 'Sam Boone',
    truck: 'Truck 22',
    status: 'busy',
    note: 'On site · Cedar'
  }, {
    id: 'TRK-07',
    name: 'Ray Okafor',
    truck: 'Truck 7',
    status: 'available',
    note: 'At yard'
  }, {
    id: 'TRK-31',
    name: 'Tomas Reyes',
    truck: 'Truck 31',
    status: 'off',
    note: 'Off today'
  }];
  const jobs = [{
    id: 'JOB-1184',
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Maple St Builders',
    address: '14 Maple St',
    window: '8:00–10:00',
    status: 'scheduled',
    driver: null,
    container: null
  }, {
    id: 'JOB-1185',
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Cedar Reno LLC',
    address: '802 Cedar Ave',
    window: '8:30–10:30',
    status: 'en_route',
    driver: 'Marcus Hill',
    container: 'RO-2240'
  }, {
    id: 'JOB-1186',
    kind: 'Swap',
    size: '40 yd',
    customer: 'Northgate GC',
    address: '5 Northgate Blvd',
    window: '9:00–11:00',
    status: 'on_site',
    driver: 'Sam Boone',
    container: 'RO-1180'
  }, {
    id: 'JOB-1187',
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Harbor Demo Co',
    address: '220 Harbor Rd',
    window: '10:00–12:00',
    status: 'scheduled',
    driver: null,
    container: null
  }, {
    id: 'JOB-1188',
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Lakeside Homes',
    address: '77 Lakeside Dr',
    window: '11:00–1:00',
    status: 'overdue',
    driver: null,
    container: 'RO-2091'
  }, {
    id: 'JOB-1189',
    kind: 'Delivery',
    size: '40 yd',
    customer: 'Rivera Roofing',
    address: '9 Birch Ct',
    window: '1:00–3:00',
    status: 'scheduled',
    driver: null,
    container: null
  }];
  const containers = [{
    id: 'RO-2240',
    size: '20 yd',
    status: 'on_site',
    location: '802 Cedar Ave',
    days: 6,
    customer: 'Cedar Reno LLC'
  }, {
    id: 'RO-1180',
    size: '40 yd',
    status: 'on_site',
    location: '5 Northgate Blvd',
    days: 11,
    customer: 'Northgate GC'
  }, {
    id: 'RO-2091',
    size: '20 yd',
    status: 'overdue',
    location: '77 Lakeside Dr',
    days: 18,
    customer: 'Lakeside Homes'
  }, {
    id: 'RO-3050',
    size: '30 yd',
    status: 'available',
    location: 'Eastside Yard',
    days: 0,
    customer: '—'
  }, {
    id: 'RO-3051',
    size: '30 yd',
    status: 'available',
    location: 'Eastside Yard',
    days: 0,
    customer: '—'
  }, {
    id: 'RO-1442',
    size: '40 yd',
    status: 'maintenance',
    location: 'Eastside Yard',
    days: 2,
    customer: '—'
  }, {
    id: 'RO-2210',
    size: '20 yd',
    status: 'on_site',
    location: '12 Birch Ct',
    days: 4,
    customer: 'Rivera Roofing'
  }];
  // status -> StatusPill tone + label
  const jobTone = {
    scheduled: ['neutral', 'Scheduled'],
    en_route: ['info', 'En route'],
    on_site: ['info', 'On site'],
    done: ['success', 'Completed'],
    overdue: ['danger', 'Overdue']
  };
  const contTone = {
    available: ['success', 'Available'],
    on_site: ['info', 'On site'],
    overdue: ['danger', 'Overdue'],
    maintenance: ['warning', 'Maintenance']
  };
  return {
    drivers,
    jobs,
    containers,
    jobTone,
    contTone
  };
}();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-console/data.js", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-mobile/MobileDispatch.jsx
try { (() => {
/* MobileDispatch — the dispatcher's console on a phone. Composes the RollOps
   design system; light surface, touch targets, bottom-sheet assign flow. */
const M = window.RollOpsDesignSystem_3f2f79;
const I = (n, s = 18) => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n,
  style: {
    width: s,
    height: s
  }
});
const kindIcon = k => k === 'Delivery' ? 'package-plus' : k === 'Pickup' ? 'package-minus' : 'repeat';

/* ---- chrome ---------------------------------------------------- */
function Header({
  onSearch
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 16px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/acme-ink.svg",
    alt: "Acme Roll-Offs",
    style: {
      height: 30
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 15,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "Dispatch"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-muted)'
    }
  }, "Thu \xB7 Jun 26 \xB7 Eastside")), /*#__PURE__*/React.createElement(M.Avatar, {
    name: "Avery Cole",
    size: "md"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onSearch,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      width: '100%',
      height: 44,
      marginTop: 12,
      padding: '0 13px',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface)',
      cursor: 'pointer',
      color: 'var(--text-subtle)',
      fontFamily: 'var(--font-ui)',
      fontSize: 14,
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-500)',
      display: 'inline-flex'
    }
  }, I('sparkles', 17)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, "Describe a job, or search\u2026")));
}
function StatStrip() {
  const items = [['On-time', '94', '%', '3%', 'up'], ['Active', '6', null], ['Unassigned', '4', null], ['Overdue', '2', null]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      overflowX: 'auto',
      padding: '0 16px 4px',
      scrollbarWidth: 'none'
    }
  }, items.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 'none',
      minWidth: 116,
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px 13px',
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement(M.StatReadout, {
    label: s[0],
    value: s[1],
    unit: s[2],
    delta: s[3],
    deltaDir: s[4] || 'up',
    size: "sm"
  }))));
}

/* ---- job list -------------------------------------------------- */
function JobCard({
  job,
  onAssign
}) {
  const [tone, label] = window.RO.jobTone[job.status] || ['neutral', job.status];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: 13,
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      flex: 'none',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-sunken)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-muted)'
    }
  }, I(kindIcon(job.kind), 17)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, job.customer), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, job.address)), /*#__PURE__*/React.createElement(M.StatusPill, {
    tone: tone,
    size: "sm",
    pulse: job.status === 'en_route'
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      marginTop: 11
    }
  }, /*#__PURE__*/React.createElement(M.Tag, {
    mono: true,
    size: "sm"
  }, job.size), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-body)'
    }
  }, job.window), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, job.driver ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(M.Avatar, {
    name: job.driver,
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-body)'
    }
  }, job.driver.split(' ')[0])) : /*#__PURE__*/React.createElement(M.Button, {
    size: "sm",
    variant: "primary",
    iconLeft: I('sparkles', 14),
    onClick: () => onAssign(job)
  }, "Assign"))));
}
function DispatchScreen({
  jobs,
  onAssign,
  onWatch
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StatStrip, null), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 0'
    }
  }, /*#__PURE__*/React.createElement(M.WatchInsight, {
    ctaLabel: "Review 3 containers",
    onCta: onWatch
  }, /*#__PURE__*/React.createElement("b", null, "3 containers"), " on site past 14 days near ", /*#__PURE__*/React.createElement("b", null, "Eastside"), ". Scheduling pickups frees yard capacity.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '18px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-display)',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "Today's runs"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, jobs.length, " jobs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      padding: '0 16px'
    }
  }, jobs.map(j => /*#__PURE__*/React.createElement(JobCard, {
    key: j.id,
    job: j,
    onAssign: onAssign
  }))));
}

/* ---- other tabs ------------------------------------------------ */
function ContainersScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 16px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, window.RO.containers.map(c => {
    const [tone, label] = window.RO.contTone[c.status];
    const aging = c.days >= 14;
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        background: 'var(--surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '12px 13px',
        boxShadow: 'var(--shadow-xs)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 15,
        fontWeight: 500,
        color: 'var(--text-strong)'
      }
    }, c.id), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: 'var(--text-muted)'
      }
    }, c.location)), /*#__PURE__*/React.createElement(M.Tag, {
      mono: true,
      size: "sm"
    }, c.size), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 5
      }
    }, /*#__PURE__*/React.createElement(M.StatusPill, {
      tone: tone,
      size: "sm"
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11.5,
        color: aging ? 'var(--amber-600)' : 'var(--text-subtle)',
        fontWeight: aging ? 600 : 400
      }
    }, c.days === 0 ? 'in yard' : c.days + 'd')));
  }));
}
function DriversScreen() {
  const pres = {
    en_route: 'en_route',
    available: 'available',
    busy: 'busy',
    off: 'off'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 16px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, window.RO.drivers.map(d => {
    const tone = {
      en_route: ['info', 'En route'],
      available: ['success', 'Available'],
      busy: ['info', 'On site'],
      off: ['neutral', 'Off']
    }[d.status];
    return /*#__PURE__*/React.createElement("div", {
      key: d.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        background: 'var(--surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '12px 13px',
        boxShadow: 'var(--shadow-xs)'
      }
    }, /*#__PURE__*/React.createElement(M.Avatar, {
      name: d.name,
      status: pres[d.status],
      size: "lg"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        fontWeight: 600,
        color: 'var(--text-strong)'
      }
    }, d.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: 'var(--text-muted)'
      }
    }, d.truck, " \xB7 ", d.note)), /*#__PURE__*/React.createElement(M.StatusPill, {
      tone: tone[0],
      size: "sm"
    }, tone[1]));
  }));
}
function MoreScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px'
    }
  }, /*#__PURE__*/React.createElement(M.Callout, {
    tone: "neutral",
    icon: I('settings', 18),
    title: "More"
  }, "Customers, invoices, reports, and operator settings live here. Accent + logo are per-tenant tokens."));
}

/* ---- bottom sheet: assign ------------------------------------- */
function AssignSheet({
  job,
  onClose,
  onConfirm
}) {
  const best = window.RO.drivers.find(d => d.status === 'available') || window.RO.drivers[0];
  const [driver, setDriver] = React.useState(best.name);
  if (!job) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 70,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(28,25,23,.34)',
      backdropFilter: 'blur(2px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--surface)',
      borderRadius: '20px 20px 0 0',
      padding: '10px 18px 30px',
      boxShadow: 'var(--shadow-xl)',
      animation: 'sheetUp .26s cubic-bezier(0.16,1,0.3,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 4,
      borderRadius: 999,
      background: 'var(--stone-300)',
      margin: '0 auto 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 19,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "Assign job"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      margin: '2px 0 14px'
    }
  }, job.id, " \xB7 ", job.size, " ", job.kind, " \xB7 ", job.address), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13
    }
  }, /*#__PURE__*/React.createElement(M.SmartSuggest, {
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Assign to ", /*#__PURE__*/React.createElement("b", null, best.truck, " \u2014 ", best.name.split(' ')[0])),
    reason: `Closest available · 0.8 mi · ${best.note.toLowerCase()}`,
    acceptLabel: "Use",
    onAccept: () => setDriver(best.name)
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Driver"), /*#__PURE__*/React.createElement(M.Select, {
    value: driver,
    onChange: e => setDriver(e.target.value),
    size: "lg",
    options: window.RO.drivers.filter(d => d.status !== 'off').map(d => d.name)
  })), /*#__PURE__*/React.createElement(M.Input, {
    label: "Note for driver",
    placeholder: "Gate code, placement\u2026",
    iconLeft: I('message-square', 16),
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(M.Button, {
    variant: "secondary",
    size: "lg",
    block: true,
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(M.Button, {
    variant: "primary",
    size: "lg",
    block: true,
    iconLeft: I('check', 16),
    onClick: () => onConfirm(job, driver)
  }, "Assign")))));
}
const lbl = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-strong)',
  marginBottom: 6
};

/* ---- search sheet (AI) ---------------------------------------- */
function SearchSheet({
  onClose,
  onCreate
}) {
  const [q, setQ] = React.useState('30yd to 14 Maple tomorrow 8am');
  const job = /\d/.test(q) && q.trim().length > 6;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 75,
      background: 'var(--canvas)',
      display: 'flex',
      flexDirection: 'column',
      paddingTop: 50
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 14px 12px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-500)',
      display: 'inline-flex'
    }
  }, I('sparkles', 19)), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Describe a job\u2026",
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-ui)',
      fontSize: 17,
      color: 'var(--text-strong)'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--text-muted)',
      fontSize: 15,
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, "Cancel")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14,
      overflow: 'auto'
    }
  }, job && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 13,
      border: '1px solid var(--accent-tint-border)',
      background: 'var(--accent-tint)',
      borderRadius: 'var(--radius-lg)',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-accent)',
      marginBottom: 9
    }
  }, I('sparkles', 13), " Interpreted"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(M.Tag, {
    mono: true
  }, "30 yd"), /*#__PURE__*/React.createElement(M.Tag, {
    icon: I('map-pin', 13)
  }, "14 Maple St"), /*#__PURE__*/React.createElement(M.Tag, {
    icon: I('calendar', 13)
  }, "Tomorrow 8:00"))), job ? /*#__PURE__*/React.createElement(M.Button, {
    variant: "primary",
    size: "lg",
    block: true,
    iconLeft: I('plus', 16),
    onClick: () => onCreate()
  }, "Create delivery \u2014 30 yd to 14 Maple St") : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: 'var(--text-muted)',
      textAlign: 'center',
      padding: '24px 0'
    }
  }, "Type a job in plain English, or search jobs, containers, and customers.")));
}

/* ---- bottom nav ------------------------------------------------ */
function BottomNav({
  tab,
  onTab
}) {
  const items = [['dispatch', 'layout-dashboard', 'Dispatch'], ['containers', 'container', 'Containers'], ['drivers', 'truck', 'Drivers'], ['more', 'menu', 'More']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      display: 'flex',
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--surface)',
      padding: '8px 6px 24px'
    }
  }, items.map(([id, icon, label]) => {
    const on = tab === id;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      onClick: () => onTab(id),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: '4px 0',
        color: on ? 'var(--accent-600)' : 'var(--text-muted)'
      }
    }, I(icon, 21), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-ui)',
        fontSize: 10.5,
        fontWeight: 600
      }
    }, label));
  }));
}

/* ---- app ------------------------------------------------------- */
function MobileDispatch() {
  const [tab, setTab] = React.useState('dispatch');
  const [jobs, setJobs] = React.useState(window.RO.jobs);
  const [assign, setAssign] = React.useState(null);
  const [search, setSearch] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  const confirm = (job, driver) => {
    setAssign(null);
    setJobs(prev => prev.map(j => j.id === job.id ? {
      ...j,
      driver,
      status: 'en_route'
    } : j));
    const truck = (window.RO.drivers.find(d => d.name === driver) || {}).truck || 'a truck';
    setToast({
      title: `${job.id} assigned to ${truck}`,
      desc: `${driver.split(' ')[0]} notified`
    });
  };
  const titles = {
    dispatch: 'Dispatch',
    containers: 'Containers',
    drivers: 'Drivers',
    more: 'More'
  };
  return /*#__PURE__*/React.createElement(IOSDevice, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      background: 'var(--canvas)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      paddingTop: 46,
      paddingBottom: 8
    }
  }, tab === 'dispatch' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    onSearch: () => setSearch(true)
  }), /*#__PURE__*/React.createElement(DispatchScreen, {
    jobs: jobs,
    onAssign: setAssign,
    onWatch: () => setTab('containers')
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 6px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.03em',
      margin: '0 0 10px'
    }
  }, titles[tab])), tab === 'containers' && /*#__PURE__*/React.createElement(ContainersScreen, null), tab === 'drivers' && /*#__PURE__*/React.createElement(DriversScreen, null), tab === 'more' && /*#__PURE__*/React.createElement(MoreScreen, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 12
    }
  })), /*#__PURE__*/React.createElement(BottomNav, {
    tab: tab,
    onTab: setTab
  }), /*#__PURE__*/React.createElement(AssignSheet, {
    job: assign,
    onClose: () => setAssign(null),
    onConfirm: confirm
  }), search && /*#__PURE__*/React.createElement(SearchSheet, {
    onClose: () => setSearch(false),
    onCreate: () => {
      setSearch(false);
      setToast({
        title: 'Draft job created',
        desc: 'JOB-1190 · review and assign'
      });
    }
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 14,
      right: 14,
      bottom: 92,
      zIndex: 80
    }
  }, /*#__PURE__*/React.createElement(M.Toast, {
    tone: "success",
    icon: I('circle-check-big', 20),
    title: toast.title,
    description: toast.desc,
    onClose: () => setToast(null)
  }))));
}
Object.assign(window, {
  MobileDispatch
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-mobile/MobileDispatch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-mobile/data.js
try { (() => {
/* Sample dispatch data for the RollOps console kit (fictional). */
window.RO = function () {
  const drivers = [{
    id: 'TRK-12',
    name: 'Marcus Hill',
    truck: 'Truck 12',
    status: 'en_route',
    note: 'Maple St → yard'
  }, {
    id: 'TRK-18',
    name: 'Dee Alvarez',
    truck: 'Truck 18',
    status: 'available',
    note: 'At yard'
  }, {
    id: 'TRK-22',
    name: 'Sam Boone',
    truck: 'Truck 22',
    status: 'busy',
    note: 'On site · Cedar'
  }, {
    id: 'TRK-07',
    name: 'Ray Okafor',
    truck: 'Truck 7',
    status: 'available',
    note: 'At yard'
  }, {
    id: 'TRK-31',
    name: 'Tomas Reyes',
    truck: 'Truck 31',
    status: 'off',
    note: 'Off today'
  }];
  const jobs = [{
    id: 'JOB-1184',
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Maple St Builders',
    address: '14 Maple St',
    window: '8:00–10:00',
    status: 'scheduled',
    driver: null,
    container: null
  }, {
    id: 'JOB-1185',
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Cedar Reno LLC',
    address: '802 Cedar Ave',
    window: '8:30–10:30',
    status: 'en_route',
    driver: 'Marcus Hill',
    container: 'RO-2240'
  }, {
    id: 'JOB-1186',
    kind: 'Swap',
    size: '40 yd',
    customer: 'Northgate GC',
    address: '5 Northgate Blvd',
    window: '9:00–11:00',
    status: 'on_site',
    driver: 'Sam Boone',
    container: 'RO-1180'
  }, {
    id: 'JOB-1187',
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Harbor Demo Co',
    address: '220 Harbor Rd',
    window: '10:00–12:00',
    status: 'scheduled',
    driver: null,
    container: null
  }, {
    id: 'JOB-1188',
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Lakeside Homes',
    address: '77 Lakeside Dr',
    window: '11:00–1:00',
    status: 'overdue',
    driver: null,
    container: 'RO-2091'
  }, {
    id: 'JOB-1189',
    kind: 'Delivery',
    size: '40 yd',
    customer: 'Rivera Roofing',
    address: '9 Birch Ct',
    window: '1:00–3:00',
    status: 'scheduled',
    driver: null,
    container: null
  }];
  const containers = [{
    id: 'RO-2240',
    size: '20 yd',
    status: 'on_site',
    location: '802 Cedar Ave',
    days: 6,
    customer: 'Cedar Reno LLC'
  }, {
    id: 'RO-1180',
    size: '40 yd',
    status: 'on_site',
    location: '5 Northgate Blvd',
    days: 11,
    customer: 'Northgate GC'
  }, {
    id: 'RO-2091',
    size: '20 yd',
    status: 'overdue',
    location: '77 Lakeside Dr',
    days: 18,
    customer: 'Lakeside Homes'
  }, {
    id: 'RO-3050',
    size: '30 yd',
    status: 'available',
    location: 'Eastside Yard',
    days: 0,
    customer: '—'
  }, {
    id: 'RO-3051',
    size: '30 yd',
    status: 'available',
    location: 'Eastside Yard',
    days: 0,
    customer: '—'
  }, {
    id: 'RO-1442',
    size: '40 yd',
    status: 'maintenance',
    location: 'Eastside Yard',
    days: 2,
    customer: '—'
  }, {
    id: 'RO-2210',
    size: '20 yd',
    status: 'on_site',
    location: '12 Birch Ct',
    days: 4,
    customer: 'Rivera Roofing'
  }];
  // status -> StatusPill tone + label
  const jobTone = {
    scheduled: ['neutral', 'Scheduled'],
    en_route: ['info', 'En route'],
    on_site: ['info', 'On site'],
    done: ['success', 'Completed'],
    overdue: ['danger', 'Overdue']
  };
  const contTone = {
    available: ['success', 'Available'],
    on_site: ['info', 'On site'],
    overdue: ['danger', 'Overdue'],
    maintenance: ['warning', 'Maintenance']
  };
  return {
    drivers,
    jobs,
    containers,
    jobTone,
    contTone
  };
}();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-mobile/data.js", error: String((e && e.message) || e) }); }

// ui_kits/dispatch-mobile/ios-frame.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports (to window): IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard
//
// Usage — wrap your screen content in <IOSDevice> to get the bezel, status bar
// and home indicator (props: title, dark, keyboard):
//
//   <IOSDevice title="Settings">
//     ...your screen content...
//   </IOSDevice>
//   <IOSDevice dark title="Search" keyboard>…</IOSDevice>
/* END USAGE */

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dispatch-mobile/ios-frame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/driver-app/DriverApp.jsx
try { (() => {
/* DriverApp — field-facing route runner. High contrast, large targets. */
const F = window.RollOpsDesignSystem_3f2f79;
function kIcon(kind) {
  return kind === 'Delivery' ? 'package-plus' : kind === 'Pickup' ? 'package-minus' : 'repeat';
}
function SeqBadge({
  stop
}) {
  const done = stop.status === 'done';
  const next = stop.status === 'next';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontSize: 17,
      fontWeight: 700,
      background: done ? 'var(--green-tint)' : next ? 'var(--accent-500)' : 'var(--surface-sunken)',
      color: done ? 'var(--green-600)' : next ? '#fff' : 'var(--text-muted)',
      border: done ? '1px solid var(--green-border)' : 'none'
    }
  }, done ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 20,
      height: 20
    }
  }) : stop.seq);
}
function StopCard({
  stop,
  onOpen
}) {
  const done = stop.status === 'done';
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(stop),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 13,
      width: '100%',
      textAlign: 'left',
      padding: '14px 16px',
      background: 'var(--surface)',
      border: 'none',
      borderTop: '1px solid var(--border-subtle)',
      cursor: 'pointer',
      opacity: done ? 0.6 : 1
    }
  }, /*#__PURE__*/React.createElement(SeqBadge, {
    stop: stop
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, stop.address)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 3
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": kIcon(stop.kind),
    style: {
      width: 14,
      height: 14,
      color: 'var(--text-muted)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-body)',
      fontWeight: 500
    }
  }, stop.kind, " \xB7 ", stop.size), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-muted)',
      marginLeft: 'auto'
    }
  }, stop.window.split('–')[0]))), !done && /*#__PURE__*/React.createElement("i", {
    "data-lucide": "chevron-right",
    style: {
      width: 20,
      height: 20,
      color: 'var(--text-subtle)',
      flex: 'none'
    }
  }));
}
function ListScreen({
  stops,
  onOpen
}) {
  const done = stops.filter(s => s.status === 'done').length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 52,
      minHeight: '100%',
      background: 'var(--surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement(F.Avatar, {
    name: window.RD.driver.name,
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, window.RD.driver.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, window.RD.driver.truck, " \xB7 ", window.RD.date)), /*#__PURE__*/React.createElement(F.IconButton, {
    label: "Menu",
    variant: "secondary",
    size: "lg"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "menu"
  }))), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 34,
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.03em',
      margin: '18px 0 4px'
    }
  }, "Today's route"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(F.ProgressMeter, {
    value: done,
    max: stops.length,
    tone: "success",
    size: "lg"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, done, "/", stops.length))), /*#__PURE__*/React.createElement("div", null, stops.map(s => /*#__PURE__*/React.createElement(StopCard, {
    key: s.seq,
    stop: s,
    onOpen: onOpen
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 40
    }
  }));
}
const STEPS = [{
  key: 'enroute',
  label: 'Start drive',
  icon: 'navigation',
  pill: ['neutral', 'Next stop']
}, {
  key: 'arrived',
  label: "I've arrived",
  icon: 'map-pin',
  pill: ['info', 'En route']
}, {
  key: 'onsite',
  label: 'Mark complete',
  icon: 'check',
  pill: ['info', 'On site']
}];
function DetailScreen({
  stop,
  onBack,
  onComplete
}) {
  const [step, setStep] = React.useState(0);
  const cur = STEPS[step];
  const advance = () => {
    if (step < 2) setStep(step + 1);else onComplete(stop);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 52,
      minHeight: '100%',
      background: 'var(--surface)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 12px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-body)',
      fontFamily: 'var(--font-ui)',
      fontSize: 15,
      fontWeight: 600,
      padding: '8px 6px'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "chevron-left",
    style: {
      width: 20,
      height: 20
    }
  }), " Route")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 18px 0',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(F.StatusPill, {
    tone: cur.pill[0],
    size: "lg",
    pulse: step === 1
  }, cur.pill[1]), /*#__PURE__*/React.createElement(F.Tag, {
    mono: true,
    size: "lg"
  }, stop.size), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      fontWeight: 600
    }
  }, "Stop ", stop.seq)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 28,
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.03em',
      margin: '0 0 4px',
      lineHeight: 1.08
    }
  }, stop.address), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: 'var(--text-body)',
      fontWeight: 500
    }
  }, stop.kind, " \xB7 ", stop.customer), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-subtle)',
      background: 'var(--surface-sunken)',
      height: 132,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
      backgroundSize: '26px 26px',
      opacity: 0.7
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
      color: 'var(--accent-600)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "map-pin",
    style: {
      width: 26,
      height: 26
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-muted)',
      fontWeight: 600
    }
  }, stop.distance, " away"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-subtle)'
    }
  }, "Window"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--text-strong)',
      marginTop: 3
    }
  }, stop.window)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-subtle)'
    }
  }, "Container"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--text-strong)',
      marginTop: 3
    }
  }, stop.container))), step === 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(F.Button, {
    variant: "secondary",
    size: "lg",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "camera"
    })
  }, "Add placement photo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 24px',
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      background: 'var(--surface)'
    }
  }, step < 2 && /*#__PURE__*/React.createElement(F.Button, {
    variant: "ghost",
    size: "lg",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "phone"
    })
  }, "Call ", stop.customer.split(' ')[0]), /*#__PURE__*/React.createElement(F.Button, {
    variant: "primary",
    size: "lg",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": cur.icon
    }),
    onClick: advance
  }, cur.label)));
}
function DriverApp() {
  const [stops, setStops] = React.useState(window.RD.stops);
  const [detail, setDetail] = React.useState(null);
  const [done, setDone] = React.useState(null);
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  const complete = stop => {
    setStops(prev => {
      const i = prev.findIndex(s => s.seq === stop.seq);
      const next = prev.map(s => s.seq === stop.seq ? {
        ...s,
        status: 'done'
      } : s);
      const after = next.find(s => s.status === 'upcoming');
      if (after) after.status = 'next';
      return [...next];
    });
    setDetail(null);
    setDone(stop);
    setTimeout(() => setDone(null), 2600);
  };
  return /*#__PURE__*/React.createElement(IOSDevice, null, /*#__PURE__*/React.createElement("div", {
    "data-surface": "field",
    style: {
      height: '100%',
      background: 'var(--surface)'
    }
  }, detail ? /*#__PURE__*/React.createElement(DetailScreen, {
    stop: detail,
    onBack: () => setDetail(null),
    onComplete: complete
  }) : /*#__PURE__*/React.createElement(ListScreen, {
    stops: stops,
    onOpen: setDetail
  }), done && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 30,
      zIndex: 80
    }
  }, /*#__PURE__*/React.createElement(F.Toast, {
    tone: "success",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "circle-check-big"
    }),
    title: `Stop ${done.seq} complete`,
    description: `${done.address} · dispatch notified`
  }))));
}
Object.assign(window, {
  DriverApp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/driver-app/DriverApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/driver-app/driver-data.js
try { (() => {
/* Sample route for the RollOps driver app kit (fictional). */
window.RD = {
  driver: {
    name: 'Marcus Hill',
    truck: 'Truck 12'
  },
  date: 'Thu · Jun 26',
  stops: [{
    seq: 1,
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Cedar Reno LLC',
    address: '802 Cedar Ave',
    window: '8:00–10:00',
    distance: '0.0 mi',
    status: 'done',
    container: 'RO-2240'
  }, {
    seq: 2,
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Lakeside Homes',
    address: '77 Lakeside Dr',
    window: '8:30–10:30',
    distance: '0.0 mi',
    status: 'done',
    container: 'RO-2091'
  }, {
    seq: 3,
    kind: 'Swap',
    size: '40 yd',
    customer: 'Northgate GC',
    address: '5 Northgate Blvd',
    window: '9:00–11:00',
    distance: '0.8 mi',
    status: 'next',
    container: 'RO-1180'
  }, {
    seq: 4,
    kind: 'Delivery',
    size: '30 yd',
    customer: 'Maple St Builders',
    address: '14 Maple St',
    window: '10:00–12:00',
    distance: '2.4 mi',
    status: 'upcoming',
    container: 'RO-3050'
  }, {
    seq: 5,
    kind: 'Pickup',
    size: '20 yd',
    customer: 'Harbor Demo Co',
    address: '220 Harbor Rd',
    window: '11:00–1:00',
    distance: '3.1 mi',
    status: 'upcoming',
    container: 'RO-2210'
  }, {
    seq: 6,
    kind: 'Delivery',
    size: '40 yd',
    customer: 'Rivera Roofing',
    address: '9 Birch Ct',
    window: '1:00–3:00',
    distance: '4.6 mi',
    status: 'upcoming',
    container: 'RO-3051'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/driver-app/driver-data.js", error: String((e && e.message) || e) }); }

// ui_kits/driver-app/ios-frame.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports (to window): IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard
//
// Usage — wrap your screen content in <IOSDevice> to get the bezel, status bar
// and home indicator (props: title, dark, keyboard):
//
//   <IOSDevice title="Settings">
//     ...your screen content...
//   </IOSDevice>
//   <IOSDevice dark title="Search" keyboard>…</IOSDevice>
/* END USAGE */

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/driver-app/ios-frame.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProgressMeter = __ds_scope.ProgressMeter;

__ds_ns.StatReadout = __ds_scope.StatReadout;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.StatusDot = __ds_scope.StatusDot;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.AiLabel = __ds_scope.AiLabel;

__ds_ns.AskPanel = __ds_scope.AskPanel;

__ds_ns.CommandMenu = __ds_scope.CommandMenu;

__ds_ns.LeadDraftCard = __ds_scope.LeadDraftCard;

__ds_ns.NudgeCard = __ds_scope.NudgeCard;

__ds_ns.SmartSuggest = __ds_scope.SmartSuggest;

__ds_ns.WatchInsight = __ds_scope.WatchInsight;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

})();
