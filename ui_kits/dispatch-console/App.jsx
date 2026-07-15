/* App — composes the console: nav, ⌘K command menu, assign flow, toasts. */
const A = window.RollOpsDesignSystem_3f2f79;

function EmptyScreen({ icon, title, note }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return (
    <div style={{ padding: 22, maxWidth: 520 }}>
      <A.Callout tone="neutral" icon={<i data-lucide={icon}></i>} title={title}>{note}</A.Callout>
    </div>
  );
}

function AssignDialog({ job, onClose, onConfirm }) {
  const best = window.RO.drivers.find((d) => d.status === 'available') || window.RO.drivers[0];
  const [driver, setDriver] = React.useState(best.name);
  if (!job) return null;
  return (
    <A.Dialog open onClose={onClose} title="Assign job" subtitle={`${job.id} · ${job.size} ${job.kind} · ${job.address}`}
      footer={<>
        <A.Button variant="ghost" onClick={onClose}>Cancel</A.Button>
        <A.Button variant="primary" iconLeft={<i data-lucide="check"></i>} onClick={() => onConfirm(job, driver)}>Assign job</A.Button>
      </>}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 4 }}>
        <A.SmartSuggest title={<>Assign to <b>{best.truck} — {best.name.split(' ')[0]}</b></>}
          reason={`Closest available · 0.8 mi · ${best.note.toLowerCase()}`} acceptLabel="Use"
          onAccept={() => setDriver(best.name)} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={lbl}>Driver</label>
            <A.Select value={driver} onChange={(e) => setDriver(e.target.value)}
              options={window.RO.drivers.filter(d => d.status !== 'off').map((d) => d.name)} />
          </div>
          <div>
            <label style={lbl}>Time window</label>
            <A.Select options={['8:00–10:00', '10:00–12:00', '1:00–3:00']} defaultValue={job.window} />
          </div>
        </div>
        <A.Input label="Note for driver" placeholder="Gate code, placement instructions…" iconLeft={<i data-lucide="message-square"></i>} />
      </div>
    </A.Dialog>
  );
}
const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', marginBottom: 6 };

function App() {
  const [nav, setNav] = React.useState('dispatch');
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [q, setQ] = React.useState('');
  const [assignJob, setAssignJob] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmdOpen((o) => !o); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  React.useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3200); return () => clearTimeout(t); }, [toast]);

  const fireToast = (t) => setToast(t);
  const confirmAssign = (job, driver) => {
    setAssignJob(null);
    const truck = (window.RO.drivers.find((d) => d.name === driver) || {}).truck || 'a truck';
    fireToast({ title: `${job.id} assigned to ${truck}`, desc: `${driver.split(' ')[0]} notified · routing updated` });
  };

  const titles = {
    dispatch: ['Dispatch', "Thursday, June 26 · Eastside Yard"],
    containers: ['Containers', '240 total · 96 in yard'],
    drivers: ['Drivers', '6 on shift'],
    customers: ['Customers', '128 accounts'],
    invoices: ['Invoices', '4 awaiting review'],
    settings: ['Settings', 'Operator · Acme Roll-Offs'],
  };
  const looksLikeJob = /\d/.test(q) && q.length > 6;

  return (
    <>
      <AppShell nav={nav} onNav={setNav} title={titles[nav][0]} subtitle={titles[nav][1]} onCommand={() => setCmdOpen(true)}
        headerActions={<A.Button variant="primary" iconLeft={<i data-lucide="plus"></i>} onClick={() => setCmdOpen(true)}>New job</A.Button>}>
        {nav === 'dispatch' && <DispatchBoard onAssign={setAssignJob} onWatch={() => setNav('containers')} />}
        {nav === 'containers' && <ContainersView />}
        {nav === 'drivers' && <DriversView />}
        {nav === 'customers' && <CustomersView />}
        {nav === 'invoices' && <InvoicesView />}
        {nav === 'settings' && <EmptyScreen icon="settings" title="Operator settings" note="Accent color and logo are per-tenant tokens — swap to rebrand for another operator." />}
      </AppShell>

      <AssignDialog job={assignJob} onClose={() => setAssignJob(null)} onConfirm={confirmAssign} />

      <A.CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} value={q} onValueChange={setQ}
        aiPreview={looksLikeJob ? <>
          <A.Tag mono>30 yd</A.Tag>
          <A.Tag icon={<i data-lucide="map-pin"></i>}>14 Maple St</A.Tag>
          <A.Tag icon={<i data-lucide="calendar"></i>}>Tomorrow 8:00</A.Tag>
        </> : null}
        sections={looksLikeJob ? [
          { label: 'Create', items: [{ id: 'new', icon: <i data-lucide="package-plus"></i>, label: 'New delivery — 30 yd to 14 Maple St', meta: '↵', onSelect: () => { setCmdOpen(false); setQ(''); fireToast({ title: 'Draft job created', desc: 'JOB-1190 · review and assign' }); } }] },
        ] : [
          { label: 'Create', items: [
            { id: 'd', icon: <i data-lucide="package-plus"></i>, label: 'New delivery', meta: 'D' },
            { id: 'p', icon: <i data-lucide="package-minus"></i>, label: 'New pickup', meta: 'P' },
          ] },
          { label: 'Jump to', items: [
            { id: 'c1', icon: <i data-lucide="container"></i>, label: 'Container RO-2240', meta: 'on site', onSelect: () => { setCmdOpen(false); setNav('containers'); } },
            { id: 'c2', icon: <i data-lucide="building-2"></i>, label: 'Maple St Builders', meta: '4 jobs' },
          ] },
        ]}
        footerHint={looksLikeJob ? 'create job' : 'open'} />

      <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 100, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {toast && <A.Toast tone="success" icon={<i data-lucide="circle-check-big"></i>} title={toast.title} description={toast.desc} onClose={() => setToast(null)} />}
      </div>
    </>
  );
}
function mount() {
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
if (window.RollOpsDesignSystem_3f2f79) {
  mount();
} else {
  document.getElementById('root').innerHTML =
    '<div style="height:100vh;display:flex;align-items:center;justify-content:center;font-family:var(--font-ui);color:var(--text-muted);gap:10px;font-size:14px">Loading RollOps components…</div>';
}
