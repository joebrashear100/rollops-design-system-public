/* Sample route for the RollOps driver app kit (fictional). */
window.RD = {
  driver: { name: 'Marcus Hill', truck: 'Truck 12' },
  date: 'Thu · Jun 26',
  stops: [
    { seq: 1, kind: 'Delivery', size: '30 yd', customer: 'Cedar Reno LLC', address: '802 Cedar Ave', window: '8:00–10:00', distance: '0.0 mi', status: 'done', container: 'RO-2240' },
    { seq: 2, kind: 'Pickup', size: '20 yd', customer: 'Lakeside Homes', address: '77 Lakeside Dr', window: '8:30–10:30', distance: '0.0 mi', status: 'done', container: 'RO-2091' },
    { seq: 3, kind: 'Swap', size: '40 yd', customer: 'Northgate GC', address: '5 Northgate Blvd', window: '9:00–11:00', distance: '0.8 mi', status: 'next', container: 'RO-1180' },
    { seq: 4, kind: 'Delivery', size: '30 yd', customer: 'Maple St Builders', address: '14 Maple St', window: '10:00–12:00', distance: '2.4 mi', status: 'upcoming', container: 'RO-3050' },
    { seq: 5, kind: 'Pickup', size: '20 yd', customer: 'Harbor Demo Co', address: '220 Harbor Rd', window: '11:00–1:00', distance: '3.1 mi', status: 'upcoming', container: 'RO-2210' },
    { seq: 6, kind: 'Delivery', size: '40 yd', customer: 'Rivera Roofing', address: '9 Birch Ct', window: '1:00–3:00', distance: '4.6 mi', status: 'upcoming', container: 'RO-3051' },
  ],
};
