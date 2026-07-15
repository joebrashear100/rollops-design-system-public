Neutral chip for labels, filters, and identifiers. `mono` renders it in JetBrains Mono for container/equipment IDs.

```jsx
<Tag mono icon={<i data-lucide="container" />}>RO-2240</Tag>
<Tag onRemove={() => removeFilter('overdue')}>Overdue</Tag>
<Tag size="sm">Commercial</Tag>
```

- For status, use StatusPill (tinted). Tag stays neutral.
