Ambient missed-revenue / idle-asset nudge. Observes quietly and routes the work to a person — never auto-acts on the customer.

```jsx
<NudgeCard icon={<i data-lucide="container" />} metric="≈ 6 idle"
  actionLabel="Hand to office" onAction={assignToOffice}>
  <b>6 cans</b> sitting idle in the yard, and <b>3 jobs</b> today still need a driver.
</NudgeCard>

<NudgeCard icon={<i data-lucide="phone-outgoing" />}
  actionLabel="Draft win-back" owner="your office">
  <b>Northside</b> hasn't ordered in <b>92 days</b>. Worth a follow-up call.
</NudgeCard>
```

- Always phrase the action as handing off to a person (office). Never a silent send. Use `metric` to tie it to turn-time = revenue.
