Underline tab bar for switching views within a page. Controlled via `value`/`onChange`.

```jsx
<Tabs value={tab} onChange={setTab} items={[
  {value:'jobs', label:'Jobs', count:18},
  {value:'containers', label:'Containers', count:240},
  {value:'drivers', label:'Drivers', count:6},
]} />
```

- Counts render in mono. For top-level app sections use the sidebar, not Tabs.
