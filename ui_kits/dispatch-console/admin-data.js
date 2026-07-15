/* Admin data for the console — customers + invoices (fictional). */
window.RO_ADMIN = {
  customers: [
    { id: 'cus-maple', name: 'Maple St Builders', type: 'Commercial', active: 2, jobsYtd: 41, lastDays: 3, balance: 470, status: 'active' },
    { id: 'cus-cedar', name: 'Cedar Reno LLC', type: 'Commercial', active: 1, jobsYtd: 12, lastDays: 1, balance: 385, status: 'active' },
    { id: 'cus-north', name: 'Northgate GC', type: 'Commercial', active: 1, jobsYtd: 28, lastDays: 5, balance: 1240, status: 'active' },
    { id: 'cus-harbor', name: 'Harbor Demo Co', type: 'Commercial', active: 1, jobsYtd: 19, lastDays: 2, balance: 0, status: 'active' },
    { id: 'cus-lake', name: 'Lakeside Homes', type: 'Residential', active: 1, jobsYtd: 4, lastDays: 18, balance: 0, status: 'active' },
    { id: 'cus-rivera', name: 'Rivera Roofing', type: 'Commercial', active: 1, jobsYtd: 22, lastDays: 4, balance: 620, status: 'active' },
    { id: 'cus-northside', name: 'Northside Builders', type: 'Commercial', active: 0, jobsYtd: 16, lastDays: 92, balance: 0, status: 'quiet' },
    { id: 'cus-snell', name: 'Snellville Homes', type: 'Residential', active: 0, jobsYtd: 3, lastDays: 140, balance: 0, status: 'quiet' },
  ],
  invoices: [
    { id: 'INV-2044', customer: 'Maple St Builders', job: 'JOB-1184', amount: 470, status: 'draft', date: 'Jun 26' },
    { id: 'INV-2042', customer: 'Northgate GC', job: 'JOB-1186', amount: 1240, status: 'draft', date: 'Jun 26' },
    { id: 'INV-2043', customer: 'Rivera Roofing', job: 'JOB-1189', amount: 620, status: 'draft', date: 'Jun 26' },
    { id: 'INV-2041', customer: 'Cedar Reno LLC', job: 'JOB-1185', amount: 385, status: 'sent', date: 'Jun 24' },
    { id: 'INV-2038', customer: 'Harbor Demo Co', job: 'JOB-1180', amount: 410, status: 'paid', date: 'Jun 18' },
    { id: 'INV-2035', customer: 'Lakeside Homes', job: 'JOB-1140', amount: 385, status: 'overdue', date: 'Jun 02' },
  ],
  invoiceTone: { draft: ['neutral', 'Draft'], sent: ['info', 'Sent'], paid: ['success', 'Paid'], overdue: ['danger', 'Overdue'] },
};
