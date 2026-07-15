The core status language — a soft tinted pill with a leading dot. Never a loud solid badge.

```jsx
<StatusPill tone="success">Available</StatusPill>
<StatusPill tone="info" pulse>En route</StatusPill>
<StatusPill tone="warning">Watch</StatusPill>
<StatusPill tone="danger">Overdue</StatusPill>
<StatusPill tone="neutral">Scheduled</StatusPill>
```

Conventional mapping: neutral = scheduled/idle, info = en-route/on-site, success = available/done, warning = watch, danger = overdue. Use `pulse` only for live movement. One or two words max.
