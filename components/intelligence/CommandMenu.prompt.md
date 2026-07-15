The natural-language command palette — open with ⌘K, type a job in plain English, show the parsed result via `aiPreview`.

```jsx
<CommandMenu open={open} onClose={close} value={q} onValueChange={setQ}
  aiPreview={<>
    <Tag mono>30 yd</Tag><Tag icon={<i data-lucide="map-pin" />}>14 Maple St</Tag>
    <Tag icon={<i data-lucide="calendar" />}>Tomorrow 8:00</Tag>
  </>}
  sections={[
    {label:'Create', items:[{id:'job', icon:<i data-lucide="plus" />, label:'New delivery — 30 yd to 14 Maple St', meta:'↵'}]},
    {label:'Jump to', items:[{id:'c', icon:<i data-lucide="container" />, label:'Container RO-2240', meta:'on site'}]},
  ]} />
```

- Quiet by default — the sparkle + accent are the only AI signal. Parsing/LLM call lives in your app; the component just renders the result.
