/* CustomersView — admin customer accounts. */
const CV = window.RollOpsDesignSystem_3f2f79;
const cvMoney = (n) => (n > 0 ? '$' + n.toLocaleString() : '—');

function CustomersView() {
  const [tab, setTab] = React.useState('all');
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const all = window.RO_ADMIN.customers;
  const rows = tab === 'all' ? all : tab === 'active' ? all.filter((c) => c.status === 'active') : all.filter((c) => c.status === 'quiet');
  const th = { padding: '9px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)', textAlign: 'left', background: 'var(--surface-sunken)' };
  const td = { padding: '11px 16px', fontSize: 13, color: 'var(--text-body)', borderTop: '1px solid var(--border-subtle)', textAlign: 'left' };
  const num = { ...td, fontFamily: 'var(--font-mono)', textAlign: 'right' };

  return (
    <div style={{ padding: 22 }}>
      <div style={{ marginBottom: 14 }}>
        <CV.Tabs value={tab} onChange={setTab} items={[
          { value: 'all', label: 'All', count: all.length },
          { value: 'active', label: 'Active', count: all.filter((c) => c.status === 'active').length },
          { value: 'quiet', label: 'Quiet 90+ days', count: all.filter((c) => c.status === 'quiet').length },
        ]} />
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th style={th}>Customer</th><th style={th}>Type</th>
            <th style={{ ...th, textAlign: 'right' }}>Active</th><th style={{ ...th, textAlign: 'right' }}>Jobs YTD</th>
            <th style={th}>Last order</th><th style={{ ...th, textAlign: 'right' }}>Balance</th><th style={{ ...th, width: 110 }}></th>
          </tr></thead>
          <tbody>
            {rows.map((c) => {
              const quiet = c.status === 'quiet';
              return (
                <tr key={c.id}>
                  <td style={td}><span style={{ fontWeight: 600, color: 'var(--text-strong)', fontSize: 13.5 }}>{c.name}</span></td>
                  <td style={{ ...td, color: 'var(--text-muted)' }}>{c.type}</td>
                  <td style={num}>{c.active || '—'}</td>
                  <td style={num}>{c.jobsYtd}</td>
                  <td style={td}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {quiet
                        ? <CV.StatusPill tone="warning" size="sm">{c.lastDays}d ago</CV.StatusPill>
                        : <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>{c.lastDays}d ago</span>}
                    </span>
                  </td>
                  <td style={{ ...num, color: c.balance > 0 ? 'var(--text-strong)' : 'var(--text-subtle)', fontWeight: c.balance > 0 ? 600 : 400 }}>{cvMoney(c.balance)}</td>
                  <td style={td}>
                    {quiet
                      ? <CV.Button size="sm" variant="secondary" iconLeft={<i data-lucide="phone-outgoing"></i>}>Win back</CV.Button>
                      : <CV.IconButton label="Open"><i data-lucide="chevron-right"></i></CV.IconButton>}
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
Object.assign(window, { CustomersView });
