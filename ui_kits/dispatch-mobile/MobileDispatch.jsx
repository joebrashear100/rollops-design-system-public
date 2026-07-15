/* MobileDispatch — the dispatcher's console on a phone. Composes the RollOps
   design system; light surface, touch targets, bottom-sheet assign flow. */
const M = window.RollOpsDesignSystem_3f2f79;
const I = (n, s = 18) => <i data-lucide={n} style={{ width: s, height: s }}></i>;
const kindIcon = (k) => (k === 'Delivery' ? 'package-plus' : k === 'Pickup' ? 'package-minus' : 'repeat');

/* ---- chrome ---------------------------------------------------- */
function Header({ onSearch }) {
  return (
    <div style={{ padding: '6px 16px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <img src="../../assets/logo/acme-ink.svg" alt="Acme Roll-Offs" style={{ height: 30 }} />
        <div style={{ flex: 1, lineHeight: 1.1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>Dispatch</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Thu · Jun 26 · Eastside</div>
        </div>
        <M.Avatar name="Avery Cole" size="md" />
      </div>
      <button onClick={onSearch} style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', height: 44, marginTop: 12, padding: '0 13px',
        border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', background: 'var(--surface)', cursor: 'pointer',
        color: 'var(--text-subtle)', fontFamily: 'var(--font-ui)', fontSize: 14, boxShadow: 'var(--shadow-xs)' }}>
        <span style={{ color: 'var(--accent-500)', display: 'inline-flex' }}>{I('sparkles', 17)}</span>
        <span style={{ flex: 1, textAlign: 'left' }}>Describe a job, or search…</span>
      </button>
    </div>
  );
}

function StatStrip() {
  const items = [['On-time', '94', '%', '3%', 'up'], ['Active', '6', null], ['Unassigned', '4', null], ['Overdue', '2', null]];
  return (
    <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
      {items.map((s, i) => (
        <div key={i} style={{ flex: 'none', minWidth: 116, background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '12px 13px', boxShadow: 'var(--shadow-xs)' }}>
          <M.StatReadout label={s[0]} value={s[1]} unit={s[2]} delta={s[3]} deltaDir={s[4] || 'up'} size="sm" />
        </div>
      ))}
    </div>
  );
}

/* ---- job list -------------------------------------------------- */
function JobCard({ job, onAssign }) {
  const [tone, label] = window.RO.jobTone[job.status] || ['neutral', job.status];
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 13, boxShadow: 'var(--shadow-xs)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ width: 34, height: 34, flex: 'none', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>{I(kindIcon(job.kind), 17)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.customer}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.address}</div>
        </div>
        <M.StatusPill tone={tone} size="sm" pulse={job.status === 'en_route'}>{label}</M.StatusPill>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 11 }}>
        <M.Tag mono size="sm">{job.size}</M.Tag>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-body)' }}>{job.window}</span>
        <div style={{ marginLeft: 'auto' }}>
          {job.driver
            ? <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><M.Avatar name={job.driver} size="sm" /><span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-body)' }}>{job.driver.split(' ')[0]}</span></div>
            : <M.Button size="sm" variant="primary" iconLeft={I('sparkles', 14)} onClick={() => onAssign(job)}>Assign</M.Button>}
        </div>
      </div>
    </div>
  );
}

function DispatchScreen({ jobs, onAssign, onWatch }) {
  return (
    <>
      <StatStrip />
      <div style={{ padding: '14px 16px 0' }}>
        <M.WatchInsight ctaLabel="Review 3 containers" onCta={onWatch}><b>3 containers</b> on site past 14 days near <b>Eastside</b>. Scheduling pickups frees yard capacity.</M.WatchInsight>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '18px 16px 8px' }}>
        <span style={{ flex: 1, fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>Today's runs</span>
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{jobs.length} jobs</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 16px' }}>
        {jobs.map((j) => <JobCard key={j.id} job={j} onAssign={onAssign} />)}
      </div>
    </>
  );
}

/* ---- other tabs ------------------------------------------------ */
function ContainersScreen() {
  return (
    <div style={{ padding: '6px 16px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
      {window.RO.containers.map((c) => {
        const [tone, label] = window.RO.contTone[c.status];
        const aging = c.days >= 14;
        return (
          <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 11, background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '12px 13px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 500, color: 'var(--text-strong)' }}>{c.id}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.location}</div>
            </div>
            <M.Tag mono size="sm">{c.size}</M.Tag>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
              <M.StatusPill tone={tone} size="sm">{label}</M.StatusPill>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: aging ? 'var(--amber-600)' : 'var(--text-subtle)', fontWeight: aging ? 600 : 400 }}>{c.days === 0 ? 'in yard' : c.days + 'd'}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DriversScreen() {
  const pres = { en_route: 'en_route', available: 'available', busy: 'busy', off: 'off' };
  return (
    <div style={{ padding: '6px 16px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
      {window.RO.drivers.map((d) => {
        const tone = { en_route: ['info', 'En route'], available: ['success', 'Available'], busy: ['info', 'On site'], off: ['neutral', 'Off'] }[d.status];
        return (
          <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 11, background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '12px 13px', boxShadow: 'var(--shadow-xs)' }}>
            <M.Avatar name={d.name} status={pres[d.status]} size="lg" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' }}>{d.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{d.truck} · {d.note}</div>
            </div>
            <M.StatusPill tone={tone[0]} size="sm">{tone[1]}</M.StatusPill>
          </div>
        );
      })}
    </div>
  );
}

function MoreScreen() {
  return (
    <div style={{ padding: '14px 16px' }}>
      <M.Callout tone="neutral" icon={I('settings', 18)} title="More">Customers, invoices, reports, and operator settings live here. Accent + logo are per-tenant tokens.</M.Callout>
    </div>
  );
}

/* ---- bottom sheet: assign ------------------------------------- */
function AssignSheet({ job, onClose, onConfirm }) {
  const best = window.RO.drivers.find((d) => d.status === 'available') || window.RO.drivers[0];
  const [driver, setDriver] = React.useState(best.name);
  if (!job) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(28,25,23,.34)', backdropFilter: 'blur(2px)' }} />
      <div style={{ position: 'relative', background: 'var(--surface)', borderRadius: '20px 20px 0 0', padding: '10px 18px 30px', boxShadow: 'var(--shadow-xl)', animation: 'sheetUp .26s cubic-bezier(0.16,1,0.3,1)' }}>
        <div style={{ width: 38, height: 4, borderRadius: 999, background: 'var(--stone-300)', margin: '0 auto 14px' }} />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>Assign job</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', margin: '2px 0 14px' }}>{job.id} · {job.size} {job.kind} · {job.address}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <M.SmartSuggest title={<>Assign to <b>{best.truck} — {best.name.split(' ')[0]}</b></>} reason={`Closest available · 0.8 mi · ${best.note.toLowerCase()}`} acceptLabel="Use" onAccept={() => setDriver(best.name)} />
          <div>
            <label style={lbl}>Driver</label>
            <M.Select value={driver} onChange={(e) => setDriver(e.target.value)} size="lg" options={window.RO.drivers.filter((d) => d.status !== 'off').map((d) => d.name)} />
          </div>
          <M.Input label="Note for driver" placeholder="Gate code, placement…" iconLeft={I('message-square', 16)} size="lg" />
          <div style={{ display: 'flex', gap: 10, marginTop: 2 }}>
            <M.Button variant="secondary" size="lg" block onClick={onClose}>Cancel</M.Button>
            <M.Button variant="primary" size="lg" block iconLeft={I('check', 16)} onClick={() => onConfirm(job, driver)}>Assign</M.Button>
          </div>
        </div>
      </div>
    </div>
  );
}
const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', marginBottom: 6 };

/* ---- search sheet (AI) ---------------------------------------- */
function SearchSheet({ onClose, onCreate }) {
  const [q, setQ] = React.useState('30yd to 14 Maple tomorrow 8am');
  const job = /\d/.test(q) && q.trim().length > 6;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 75, background: 'var(--canvas)', display: 'flex', flexDirection: 'column', paddingTop: 50 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px 12px', borderBottom: '1px solid var(--border-subtle)' }}>
        <span style={{ color: 'var(--accent-500)', display: 'inline-flex' }}>{I('sparkles', 19)}</span>
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Describe a job…" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 17, color: 'var(--text-strong)' }} />
        <button onClick={onClose} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
      </div>
      <div style={{ padding: 14, overflow: 'auto' }}>
        {job && (
          <div style={{ padding: 13, border: '1px solid var(--accent-tint-border)', background: 'var(--accent-tint)', borderRadius: 'var(--radius-lg)', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-accent)', marginBottom: 9 }}>{I('sparkles', 13)} Interpreted</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <M.Tag mono>30 yd</M.Tag><M.Tag icon={I('map-pin', 13)}>14 Maple St</M.Tag><M.Tag icon={I('calendar', 13)}>Tomorrow 8:00</M.Tag>
            </div>
          </div>
        )}
        {job
          ? <M.Button variant="primary" size="lg" block iconLeft={I('plus', 16)} onClick={() => onCreate()}>Create delivery — 30 yd to 14 Maple St</M.Button>
          : <div style={{ fontSize: 13.5, color: 'var(--text-muted)', textAlign: 'center', padding: '24px 0' }}>Type a job in plain English, or search jobs, containers, and customers.</div>}
      </div>
    </div>
  );
}

/* ---- bottom nav ------------------------------------------------ */
function BottomNav({ tab, onTab }) {
  const items = [['dispatch', 'layout-dashboard', 'Dispatch'], ['containers', 'container', 'Containers'], ['drivers', 'truck', 'Drivers'], ['more', 'menu', 'More']];
  return (
    <div style={{ flex: 'none', display: 'flex', borderTop: '1px solid var(--border-subtle)', background: 'var(--surface)', padding: '8px 6px 24px' }}>
      {items.map(([id, icon, label]) => {
        const on = tab === id;
        return (
          <button key={id} onClick={() => onTab(id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px 0', color: on ? 'var(--accent-600)' : 'var(--text-muted)' }}>
            {I(icon, 21)}
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600 }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---- app ------------------------------------------------------- */
function MobileDispatch() {
  const [tab, setTab] = React.useState('dispatch');
  const [jobs, setJobs] = React.useState(window.RO.jobs);
  const [assign, setAssign] = React.useState(null);
  const [search, setSearch] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  React.useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); }, [toast]);

  const confirm = (job, driver) => {
    setAssign(null);
    setJobs((prev) => prev.map((j) => j.id === job.id ? { ...j, driver, status: 'en_route' } : j));
    const truck = (window.RO.drivers.find((d) => d.name === driver) || {}).truck || 'a truck';
    setToast({ title: `${job.id} assigned to ${truck}`, desc: `${driver.split(' ')[0]} notified` });
  };
  const titles = { dispatch: 'Dispatch', containers: 'Containers', drivers: 'Drivers', more: 'More' };

  return (
    <IOSDevice>
      <div style={{ position: 'relative', height: '100%', background: 'var(--canvas)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflow: 'auto', paddingTop: 46, paddingBottom: 8 }}>
          {tab === 'dispatch'
            ? <><Header onSearch={() => setSearch(true)} /><DispatchScreen jobs={jobs} onAssign={setAssign} onWatch={() => setTab('containers')} /></>
            : <div style={{ padding: '8px 16px 6px' }}><h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.03em', margin: '0 0 10px' }}>{titles[tab]}</h1></div>}
          {tab === 'containers' && <ContainersScreen />}
          {tab === 'drivers' && <DriversScreen />}
          {tab === 'more' && <MoreScreen />}
          <div style={{ height: 12 }} />
        </div>
        <BottomNav tab={tab} onTab={setTab} />

        <AssignSheet job={assign} onClose={() => setAssign(null)} onConfirm={confirm} />
        {search && <SearchSheet onClose={() => setSearch(false)} onCreate={() => { setSearch(false); setToast({ title: 'Draft job created', desc: 'JOB-1190 · review and assign' }); }} />}
        {toast && (
          <div style={{ position: 'absolute', left: 14, right: 14, bottom: 92, zIndex: 80 }}>
            <M.Toast tone="success" icon={I('circle-check-big', 20)} title={toast.title} description={toast.desc} onClose={() => setToast(null)} />
          </div>
        )}
      </div>
    </IOSDevice>
  );
}
Object.assign(window, { MobileDispatch });
