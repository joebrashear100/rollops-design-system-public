One-tap smart-assign suggestion — a quiet accent-tinted row with one confident action and a visible reason.

```jsx
<SmartSuggest
  title={<>Assign to <b>Truck 12 — Marcus</b></>}
  reason="Closest available · 0.8 mi · finishing nearby job at 9:25"
  onAccept={assign} onDismiss={hide} />
```

- Always include `reason` (builds trust) and `onDismiss` (never force it). One suggestion at a time.
