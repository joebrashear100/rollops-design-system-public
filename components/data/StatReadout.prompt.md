Headline metric readout. Space Grotesk + tabular figures by default; `mono` for live equipment data.

```jsx
<StatReadout label="On-time today" value="94" unit="%" delta="3%" deltaDir="up" footnote="vs. 91% last week" />
<StatReadout label="Avg. haul weight" value="6.2" unit="tons" mono size="sm" />
```

- Use for KPIs and dashboard tiles. `delta` colors itself green/red by `deltaDir`.
