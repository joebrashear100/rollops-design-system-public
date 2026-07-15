The default content container — white surface, hairline border, whisper shadow.

```jsx
<Card title="Today's routes" subtitle="6 trucks active"
      actions={<IconButton label="Options"><i data-lucide="ellipsis" /></IconButton>}>
  …
</Card>

<Card flush>{/* table with no body padding */}</Card>
<Card interactive elevated>{/* clickable tile */}</Card>
```

- `flush` for tables/media. `interactive` adds the hover lift. Keep shadows subtle — structure comes from the border.
