After-hours lead-response assist. AI drafts a quote reply; a person reviews and sends. Never auto-sends.

```jsx
<LeadDraftCard when="2:14 AM" channel="text"
  lead={<>New web lead: <b>Mike R.</b> wants a <b>20-yard in Snellville</b> next week.</>}
  draft="Hi Mike — thanks for reaching out! A 20-yard for Snellville next week runs $385 for 7 days, delivery included. Want me to get you on the schedule?"
  onSend={review} onEdit={edit} onDismiss={dismiss} />
```

- The lead is captured automatically; the reply is **drafted, not sent**. Keep the "Held for … won't send automatically" line. Office sends after review.
