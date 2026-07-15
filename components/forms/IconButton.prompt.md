Square icon-only button for toolbars, table-row actions, and headers; `active` gives it the accent-tint selected look.

```jsx
<IconButton label="Filter" variant="secondary"><i data-lucide="sliders-horizontal" /></IconButton>
<IconButton label="More" ><i data-lucide="ellipsis" /></IconButton>
<IconButton label="Map view" active><i data-lucide="map" /></IconButton>
```

- `label` is required — it is the accessible name.
- Use `size="lg"` in the driver app for a 48px target.
