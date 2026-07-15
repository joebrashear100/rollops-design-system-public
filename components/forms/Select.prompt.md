Styled native `<select>` with the DS chevron; keyboard- and mobile-friendly.

```jsx
<Select placeholder="Choose truck" options={['Truck 12', 'Truck 18', 'Truck 22']} />
<Select options={[{value:'20', label:'20 yd'}, {value:'30', label:'30 yd'}, {value:'40', label:'40 yd'}]} defaultValue="30" />
```

- Prefer for short, known sets. For search/long lists use a command menu pattern instead.
