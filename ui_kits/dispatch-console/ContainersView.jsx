/* ContainersView — inventory table with status + aging. */
const C = window.RollOpsDesignSystem_3f2f79;

function ContainersView() {
  const [tab, setTab] = React.useState('all');
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const all = window.RO.containers;
  const rows = tab === 'all' ? all : tab === 'yard' ? all.filter(c => c.location.includes('Yard')) : all.filter(c => c.status === 'overdue' || c.days >= 14);
  const cell = { padding: '11px 14px', fontSize: 13, color: 'var(--text-body)', borderTop: '1px solid var(--border-subtle)', textAlign: 'left' };
  const th = { padding: '9px 14px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)', textAlign: 'left', background: 'var(--surface-sunken)' };
  return (
    <div style={{ padding: 22 }}>
      <div style={{ marginBottom: 14 }}>
        <C.Tabs value={tab} onChange={setTab} items={[
          { value: 'all', label: 'All', count: 240 },
          { value: 'yard', label: 'In yard', count: 96 },
          { value: 'watch', label: 'Watch', count: 12 },
        ]} />
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th style={th}>Container</th><th style={th}>Size</th><th style={th}>Status</th>
            <th style={th}>Location</th><th style={th}>Days on site</th><th style={th}>Customer</th><th style={{ ...th, width: 44 }}></th>
          </tr></thead>
          <tbody>
            {rows.map((c) => {
              const [tone, label] = window.RO.contTone[c.status];
              const aging = c.days >= 14;
              return (
                <tr key={c.id}>
                  <td style={cell}><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--text-strong)' }}>{c.id}</span></td>
                  <td style={cell}><C.Tag mono size="sm">{c.size}</C.Tag></td>
                  <td style={cell}><C.StatusPill tone={tone} size="sm">{label}</C.StatusPill></td>
                  <td style={cell}>{c.location}</td>
                  <td style={{ ...cell, fontFamily: 'var(--font-mono)' }}>
                    <span style={{ color: aging ? 'var(--amber-600)' : 'var(--text-body)', fontWeight: aging ? 600 : 400 }}>
                      {c.days === 0 ? '—' : c.days + 'd'}{aging && <i data-lucide="eye" style={{ width: 13, height: 13, marginLeft: 6, verticalAlign: '-2px' }}></i>}
                    </span>
                  </td>
                  <td style={{ ...cell, color: 'var(--text-muted)' }}>{c.customer}</td>
                  <td style={cell}><C.IconButton label="Options" size="sm"><i data-lucide="ellipsis"></i></C.IconButton></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
Object.assign(window, { ContainersView });
