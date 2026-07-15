Single-line text field with optional label, icons, prefix/suffix addons, validation, and a `mono` mode for IDs and readouts.

```jsx
<Input label="Customer" placeholder="Search or add…" iconLeft={<i data-lucide="search" />} />
<Input label="Container" mono placeholder="RO-0000" />
<Input label="Weight" suffix="tons" mono defaultValue="6.2" />
<Input label="PO number" error="Required for this account" />
```

- `mono` switches to JetBrains Mono with tabular figures — use for container IDs, weights, distances.
- `error` shows the message and turns the field red; `hint` is the neutral helper.
- `size="lg"` for the driver app.
