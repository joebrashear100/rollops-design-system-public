/* DriversView — admin driver roster. */
const DV = window.RollOpsDesignSystem_3f2f79;
const dvTone = { en_route: ['info', 'En route'], available: ['success', 'Available'], busy: ['info', 'On site'], off: ['neutral', 'Off'] };
const dvPhones = { 'TRK-12': '(770) 555-0112', 'TRK-18': '(770) 555-0188', 'TRK-22': '(770) 555-0122', 'TRK-07': '(770) 555-0107', 'TRK-31': '(770) 555-0131' };

function DriversView() {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const drivers = window.RO.drivers;
  const jobsFor = (name) => window.RO.jobs.filter((j) => j.driver === name).length;
  const th = { padding: '9px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)', textAlign: 'left', background: 'var(--surface-sunken)' };
  const td = { padding: '11px 16px', fontSize: 13, color: 'var(--text-body)', borderTop: '1px solid var(--border-subtle)', textAlign: 'left' };
  const stats = [['On shift', String(drivers.filter((d) => d.status !== 'off').length)], ['Available', String(drivers.filter((d) => d.status === 'available').length)], ['En route', '1'], ['On site', '1']];
  return (
    <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="ro-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 15, boxShadow: 'var(--shadow-xs)' }}>
            <DV.StatReadout label={s[0]} value={s[1]} size="sm" />
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px' }}>
          <div style={{ flex: 1, fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>Roster</div>
          <DV.Button size="sm" variant="secondary" iconLeft={<i data-lucide="user-plus"></i>}>Add driver</DV.Button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th style={th}>Driver</th><th style={th}>Truck</th><th style={th}>Status</th>
            <th style={th}>Today</th><th style={th}>Activity</th><th style={{ ...th, width: 96 }}></th>
          </tr></thead>
          <tbody>
            {drivers.map((d) => {
              const [tone, label] = dvTone[d.status];
              return (
                <tr key={d.id}>
                  <td style={td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <DV.Avatar name={d.name} status={d.status === 'busy' ? 'busy' : d.status} size="md" />
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{d.name}</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>{dvPhones[d.id] || '(770) 555-0100'}</div>
                      </div>
                    </div>
                  </td>
                  <td style={td}><DV.Tag mono size="sm">{d.truck}</DV.Tag></td>
                  <td style={td}><DV.StatusPill tone={tone} size="sm">{label}</DV.StatusPill></td>
                  <td style={{ ...td, fontFamily: 'var(--font-mono)' }}>{d.status === 'off' ? '—' : `${jobsFor(d.name)} jobs`}</td>
                  <td style={{ ...td, color: 'var(--text-muted)' }}>{d.note}</td>
                  <td style={td}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <DV.IconButton label="Call" size="sm"><i data-lucide="phone"></i></DV.IconButton>
                      <DV.IconButton label="Message" size="sm"><i data-lucide="message-square"></i></DV.IconButton>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
Object.assign(window, { DriversView });
