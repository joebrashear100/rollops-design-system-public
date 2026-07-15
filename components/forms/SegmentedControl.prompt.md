Inline single-select for 2–4 short options — view toggles, time ranges, office/field. Controlled via `value`/`onChange`.

```jsx
<SegmentedControl
  value={view} onChange={setView}
  options={[
    {value:'list', label:'List', icon:<i data-lucide="list" />},
    {value:'map',  label:'Map',  icon:<i data-lucide="map" />},
  ]}
/>
```

- Keep labels to one word. Icons optional. For many/long options use Select.
