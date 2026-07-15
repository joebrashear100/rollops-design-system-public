/* InvoicesView — admin invoices. */
const IV = window.RollOpsDesignSystem_3f2f79;
const ivMoney = (n) => '$' + n.toLocaleString();

function InvoicesView() {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const inv = window.RO_ADMIN.invoices;
  const tone = window.RO_ADMIN.invoiceTone;
  const awaiting = inv.filter((i) => i.status === 'draft').length;
  const outstanding = inv.filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
  const paid = inv.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const th = { padding: '9px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)', textAlign: 'left', background: 'var(--surface-sunken)' };
  const td = { padding: '11px 16px', fontSize: 13, color: 'var(--text-body)', borderTop: '1px solid var(--border-subtle)', textAlign: 'left' };

  return (
    <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="ro-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[['Awaiting review', String(awaiting)], ['Outstanding', ivMoney(outstanding)], ['Paid this month', ivMoney(paid)]].map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 15, boxShadow: 'var(--shadow-xs)' }}>
            <IV.StatReadout label={s[0]} value={s[1]} mono={i > 0} size="sm" />
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th style={th}>Invoice</th><th style={th}>Customer</th><th style={th}>Job</th>
            <th style={{ ...th, textAlign: 'right' }}>Amount</th><th style={th}>Status</th><th style={th}>Date</th><th style={{ ...th, width: 130 }}></th>
          </tr></thead>
          <tbody>
            {inv.map((i) => {
              const [t, label] = tone[i.status];
              const draft = i.status === 'draft';
              return (
                <tr key={i.id}>
                  <td style={td}><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--text-strong)' }}>{i.id}</span></td>
                  <td style={td}><span style={{ fontWeight: 600, color: 'var(--text-strong)', fontSize: 13 }}>{i.customer}</span></td>
                  <td style={{ ...td, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{i.job}</td>
                  <td style={{ ...td, fontFamily: 'var(--font-mono)', textAlign: 'right', color: 'var(--text-strong)', fontWeight: 600 }}>{ivMoney(i.amount)}</td>
                  <td style={td}><IV.StatusPill tone={t} size="sm">{label}</IV.StatusPill></td>
                  <td style={{ ...td, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{i.date}</td>
                  <td style={td}>
                    {draft
                      ? <IV.Button size="sm" variant="secondary" iconLeft={<i data-lucide="send"></i>}>Review &amp; send</IV.Button>
                      : <IV.IconButton label="View invoice"><i data-lucide="external-link"></i></IV.IconButton>}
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
Object.assign(window, { InvoicesView });
