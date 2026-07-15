Centered modal dialog with backdrop, Escape-to-close, and click-outside dismiss.

```jsx
<Dialog open={open} onClose={close} title="Reassign job"
  subtitle="JOB-1184 · 30 yd · Maple St"
  footer={<>
    <Button variant="ghost" onClick={close}>Cancel</Button>
    <Button onClick={save}>Reassign</Button>
  </>}>
  …form…
</Dialog>
```

- Keep modals focused — one decision. For natural-language entry use CommandMenu instead.
