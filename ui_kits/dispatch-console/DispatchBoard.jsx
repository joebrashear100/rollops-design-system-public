/* DispatchBoard — single-screen console dashboard (compact; columns bottom-aligned). */
const D = window.RollOpsDesignSystem_3f2f79;

function kindIcon(kind) { return kind === 'Delivery' ? 'package-plus' : kind === 'Pickup' ? 'package-minus' : 'repeat'; }

const cardStyle = { background: 'var(--surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)' };
const colHead = { fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em' };

function JobRow({ job, onAssign }) {
  const [hover, setHover] = React.useState(false);
  const [suggest, setSuggest] = React.useState(false);
  const [assigned, setAssigned] = React.useState(job.driver || null);
  const [tone, label] = window.RO.jobTone[job.status] || ['neutral', job.status];
  const sug = window.RO.drivers.find((d) => d.status === 'available') || window.RO.drivers[0];
  const area = job.address.replace(/^[0-9]+\s*/, '');
  return (
    <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '8px 14px', background: hover ? 'var(--surface-hover)' : 'transparent' }}>
        <div style={{ width: 28, height: 28, flex: 'none', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          <i data-lucide={kindIcon(job.kind)} style={{ width: 15, height: 15 }}></i>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.customer}</span>
            <D.StatusPill tone={tone} size="sm" pulse={job.status === 'en_route'}>{label}</D.StatusPill>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>{job.size} · {job.window} · {job.address}</div>
        </div>
        <div style={{ flex: 'none', display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
          {assigned
            ? <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <D.Avatar name={assigned} size="sm" />
                <span style={{ fontSize: 12, color: 'var(--text-body)', fontWeight: 500 }}>{assigned.split(' ')[0]}</span>
              </div>
            : <React.Fragment>
                <D.Button size="sm" variant={suggest ? 'subtle' : (hover ? 'primary' : 'secondary')} iconLeft={<i data-lucide="sparkles"></i>} onClick={() => setSuggest((s) => !s)}>Suggest</D.Button>
                <D.IconButton label="Assign manually" size="sm" onClick={() => onAssign(job)}><i data-lucide="user-plus"></i></D.IconButton>
              </React.Fragment>}
        </div>
      </div>
      {suggest && !assigned && (
        <div style={{ padding: '0 14px 10px' }}>
          <D.SmartSuggest title={<React.Fragment>Suggest driver: <b>{sug.truck} — {sug.name.split(' ')[0]}</b></React.Fragment>}
            reason={`Already running near ${area} — same cluster, frees up soon`}
            acceptLabel="Accept" onAccept={() => { setAssigned(sug.name); setSuggest(false); }} onDismiss={() => setSuggest(false)} />
        </div>
      )}
    </div>
  );
}

function DriverRow({ d }) {
  const tone = { en_route: ['info', 'En route'], available: ['success', 'Available'], busy: ['info', 'On site'], off: ['neutral', 'Off'] }[d.status];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <D.Avatar name={d.name} status={d.status === 'busy' ? 'busy' : d.status} size="sm" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>{d.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.truck} · {d.note}</div>
      </div>
      <D.StatusPill tone={tone[0]} size="sm">{tone[1]}</D.StatusPill>
    </div>
  );
}

function DispatchBoard({ onAssign, onWatch }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const { jobs, drivers } = window.RO;
  return (
    <div className="ro-board-root" style={{ height: '100%', boxSizing: 'border-box', padding: 12, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
      {/* KPI tiles */}
      <div className="ro-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 'none' }}>
        {[['On-time today', '94', '%', '3%', 'up'], ['Active routes', '6', null, null], ['Unassigned', '4', null, null], ['Overdue', '2', null, null]].map((s, i) => (
          <div key={i} style={{ ...cardStyle, padding: '9px 12px' }}>
            <D.StatReadout label={s[0]} value={s[1]} unit={s[2]} delta={s[3]} deltaDir={s[4] || 'up'} size="sm" />
          </div>
        ))}
      </div>

      {/* Runs + status rail — flex row: both columns stretch to one height, bottoms level */}
      <div className="ro-board-row" style={{ flex: 1, minHeight: 0, display: 'flex', gap: 12 }}>
        <div style={{ ...cardStyle, flex: '1.7 1 0', minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 15px', flex: 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={colHead}>Today's runs</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 1 }}>Thu · Jun 26 · 6 jobs</div>
            </div>
            <D.IconButton label="Filter" variant="secondary" size="sm"><i data-lucide="sliders-horizontal"></i></D.IconButton>
            <D.IconButton label="Map" size="sm"><i data-lucide="map"></i></D.IconButton>
          </div>
          <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>{jobs.map((j) => <JobRow key={j.id} job={j} onAssign={onAssign} />)}</div>
        </div>

        <div style={{ flex: '1 1 0', minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <D.WatchInsight metric="≈ $1,200 idle rental this week" ctaLabel="Review 3 containers" onCta={onWatch}>
            <b>3 containers</b> on site past 14 days near <b>Eastside</b>.
          </D.WatchInsight>
          <D.NudgeCard icon={<i data-lucide="container"></i>} metric="6 idle · 3 unassigned" actionLabel="Hand to office" onAction={() => {}}>
            <b>6 cans</b> idle, <b>3 jobs</b> need a driver.
          </D.NudgeCard>
          <div style={{ ...cardStyle, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '2px 15px 8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '9px 0 3px', flex: 'none' }}>
              <div style={{ flex: 1, ...colHead, fontSize: 14 }}>Drivers</div>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>2 available</span>
            </div>
            <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>{drivers.map((d) => <DriverRow key={d.id} d={d} />)}</div>
          </div>
        </div>
      </div>

      {/* Intelligence footer band */}
      <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
        <D.AiLabel size="md">RollOps Intelligence</D.AiLabel>
        <div className="ro-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'stretch' }}>
          <AskBlock />
          <D.LeadDraftCard when="2:14 AM" channel="text"
            lead={<React.Fragment>Web lead: <b>Mike R.</b> — <b>20-yd, Snellville</b> next week.</React.Fragment>}
            draft="Hi Mike — a 20-yard in Snellville next week runs $385 for 7 days, delivery included. Want me on the schedule?"
            sendLabel="Push details to office" onSend={() => {}} onEdit={() => {}} onDismiss={() => {}} />
        </div>
      </div>
    </div>
  );
}

function AskBlock() {
  const [q, setQ] = React.useState('How many 30-yard cans are out right now?');
  return (
    <D.AskPanel label="Ask your data" value={q} onChange={setQ} onAsk={() => {}}
      examples={['How many 30s are out?', 'Overdue containers?', 'Gross this week?']}>
      <D.StatReadout label="30-yard cans out" value="14" footnote="of 22 in fleet" size="sm" />
    </D.AskPanel>
  );
}
Object.assign(window, { DispatchBoard });
