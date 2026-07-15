Primary action control — accent-filled `primary`, bordered `secondary`, low-emphasis `ghost`/`subtle`, and `danger`; use for any clickable action.

```jsx
<Button variant="primary" iconLeft={<i data-lucide="plus" />}>New job</Button>
<Button variant="secondary">Reassign</Button>
<Button variant="ghost" size="sm">Cancel</Button>
<Button variant="danger" loading>Removing…</Button>
```

- One `primary` per region; pair with `secondary`/`ghost` for supporting actions.
- `size="lg"` hits the 44px touch target — use it in the driver app.
- `iconLeft`/`iconRight` accept any node; pass Lucide icons. `loading` shows a spinner and disables.
- `href` renders an `<a>` with identical styling.
