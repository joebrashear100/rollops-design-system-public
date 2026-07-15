Inline contextual message — soft tinted surface with a full hairline border. Use for empty states, confirmations, and non-blocking warnings.

```jsx
<Callout tone="warning" icon={<i data-lucide="clock" />} title="3 containers past 14 days">
  Review and schedule pickups to free up inventory.
</Callout>
```

- Tones match StatusPill. Pass `actions` for buttons. For transient events use Toast; for AI nudges use WatchInsight.
