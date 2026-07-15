/* Sample dispatch data for the RollOps console kit (fictional). */
window.RO = (function () {
  const drivers = [
    { id: 'TRK-12', name: 'Marcus Hill', truck: 'Truck 12', status: 'en_route', note: 'Maple St → yard' },
    { id: 'TRK-18', name: 'Dee Alvarez', truck: 'Truck 18', status: 'available', note: 'At yard' },
    { id: 'TRK-22', name: 'Sam Boone', truck: 'Truck 22', status: 'busy', note: 'On site · Cedar' },
    { id: 'TRK-07', name: 'Ray Okafor', truck: 'Truck 7', status: 'available', note: 'At yard' },
    { id: 'TRK-31', name: 'Tomas Reyes', truck: 'Truck 31', status: 'off', note: 'Off today' },
  ];
  const jobs = [
    { id: 'JOB-1184', kind: 'Delivery', size: '30 yd', customer: 'Maple St Builders', address: '14 Maple St', window: '8:00–10:00', status: 'scheduled', driver: null, container: null },
    { id: 'JOB-1185', kind: 'Pickup', size: '20 yd', customer: 'Cedar Reno LLC', address: '802 Cedar Ave', window: '8:30–10:30', status: 'en_route', driver: 'Marcus Hill', container: 'RO-2240' },
    { id: 'JOB-1186', kind: 'Swap', size: '40 yd', customer: 'Northgate GC', address: '5 Northgate Blvd', window: '9:00–11:00', status: 'on_site', driver: 'Sam Boone', container: 'RO-1180' },
    { id: 'JOB-1187', kind: 'Delivery', size: '30 yd', customer: 'Harbor Demo Co', address: '220 Harbor Rd', window: '10:00–12:00', status: 'scheduled', driver: null, container: null },
    { id: 'JOB-1188', kind: 'Pickup', size: '20 yd', customer: 'Lakeside Homes', address: '77 Lakeside Dr', window: '11:00–1:00', status: 'overdue', driver: null, container: 'RO-2091' },
    { id: 'JOB-1189', kind: 'Delivery', size: '40 yd', customer: 'Rivera Roofing', address: '9 Birch Ct', window: '1:00–3:00', status: 'scheduled', driver: null, container: null },
  ];
  const containers = [
    { id: 'RO-2240', size: '20 yd', status: 'on_site', location: '802 Cedar Ave', days: 6, customer: 'Cedar Reno LLC' },
    { id: 'RO-1180', size: '40 yd', status: 'on_site', location: '5 Northgate Blvd', days: 11, customer: 'Northgate GC' },
    { id: 'RO-2091', size: '20 yd', status: 'overdue', location: '77 Lakeside Dr', days: 18, customer: 'Lakeside Homes' },
    { id: 'RO-3050', size: '30 yd', status: 'available', location: 'Eastside Yard', days: 0, customer: '—' },
    { id: 'RO-3051', size: '30 yd', status: 'available', location: 'Eastside Yard', days: 0, customer: '—' },
    { id: 'RO-1442', size: '40 yd', status: 'maintenance', location: 'Eastside Yard', days: 2, customer: '—' },
    { id: 'RO-2210', size: '20 yd', status: 'on_site', location: '12 Birch Ct', days: 4, customer: 'Rivera Roofing' },
  ];
  // status -> StatusPill tone + label
  const jobTone = { scheduled: ['neutral', 'Scheduled'], en_route: ['info', 'En route'], on_site: ['info', 'On site'], done: ['success', 'Completed'], overdue: ['danger', 'Overdue'] };
  const contTone = { available: ['success', 'Available'], on_site: ['info', 'On site'], overdue: ['danger', 'Overdue'], maintenance: ['warning', 'Maintenance'] };
  return { drivers, jobs, containers, jobTone, contTone };
})();
