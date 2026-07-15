Ask-your-data — plain-English queries over the operation. Controlled; you run the query and render the answer as children.

```jsx
<AskPanel
  value={q} onChange={setQ} onAsk={run} loading={loading}
  examples={[
    'How many 30-yard cans are out right now?',
    'Which containers are overdue?',
    "What did I gross this week?",
    "Which customers haven't ordered in 90 days?",
  ]}>
  <StatReadout label="30-yard cans out" value="14" footnote="of 22 in fleet" />
</AskPanel>
```

- Lives both in the ⌘K command bar (Ask mode) and as a dedicated panel. Seed `examples` with the operator's real questions so the demo rings true.
