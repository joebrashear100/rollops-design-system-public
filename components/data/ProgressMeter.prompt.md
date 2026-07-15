Horizontal fill meter for capacity, route completion, and utilization.

```jsx
<ProgressMeter label="Yard capacity" value={42} max={60} valueText="42 / 60" showValue />
<ProgressMeter value={88} tone="warning" size="sm" />
```

- Switch `tone` to warning/danger as the value nears the limit.
