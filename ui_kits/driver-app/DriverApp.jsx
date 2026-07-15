/* DriverApp — field-facing route runner. High contrast, large targets. */
const F = window.RollOpsDesignSystem_3f2f79;

function kIcon(kind) { return kind === 'Delivery' ? 'package-plus' : kind === 'Pickup' ? 'package-minus' : 'repeat'; }

function SeqBadge({ stop }) {
  const done = stop.status === 'done';
  const next = stop.status === 'next';
  return (
    <div style={{
      width: 40, height: 40, flex: 'none', borderRadius: 'var(--radius-full)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
      background: done ? 'var(--green-tint)' : next ? 'var(--accent-500)' : 'var(--surface-sunken)',
      color: done ? 'var(--green-600)' : next ? '#fff' : 'var(--text-muted)',
      border: done ? '1px solid var(--green-border)' : 'none',
    }}>
      {done ? <i data-lucide="check" style={{ width: 20, height: 20 }}></i> : stop.seq}
    </div>
  );
}

function StopCard({ stop, onOpen }) {
  const done = stop.status === 'done';
  return (
    <button onClick={() => onOpen(stop)} style={{
      display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left',
      padding: '14px 16px', background: 'var(--surface)', border: 'none',
      borderTop: '1px solid var(--border-subtle)', cursor: 'pointer', opacity: done ? 0.6 : 1,
    }}>
      <SeqBadge stop={stop} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{stop.address}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
          <i data-lucide={kIcon(stop.kind)} style={{ width: 14, height: 14, color: 'var(--text-muted)' }}></i>
          <span style={{ fontSize: 14, color: 'var(--text-body)', fontWeight: 500 }}>{stop.kind} · {stop.size}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', marginLeft: 'auto' }}>{stop.window.split('–')[0]}</span>
        </div>
      </div>
      {!done && <i data-lucide="chevron-right" style={{ width: 20, height: 20, color: 'var(--text-subtle)', flex: 'none' }}></i>}
    </button>
  );
}

function ListScreen({ stops, onOpen }) {
  const done = stops.filter((s) => s.status === 'done').length;
  return (
    <div style={{ paddingTop: 52, minHeight: '100%', background: 'var(--surface)' }}>
      <div style={{ padding: '8px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <F.Avatar name={window.RD.driver.name} size="lg" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{window.RD.driver.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{window.RD.driver.truck} · {window.RD.date}</div>
          </div>
          <F.IconButton label="Menu" variant="secondary" size="lg"><i data-lucide="menu"></i></F.IconButton>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.03em', margin: '18px 0 4px' }}>Today's route</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <div style={{ flex: 1 }}><F.ProgressMeter value={done} max={stops.length} tone="success" size="lg" /></div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{done}/{stops.length}</span>
        </div>
      </div>
      <div>{stops.map((s) => <StopCard key={s.seq} stop={s} onOpen={onOpen} />)}</div>
      <div style={{ height: 40 }}></div>
    </div>
  );
}

const STEPS = [
  { key: 'enroute', label: 'Start drive', icon: 'navigation', pill: ['neutral', 'Next stop'] },
  { key: 'arrived', label: "I've arrived", icon: 'map-pin', pill: ['info', 'En route'] },
  { key: 'onsite', label: 'Mark complete', icon: 'check', pill: ['info', 'On site'] },
];

function DetailScreen({ stop, onBack, onComplete }) {
  const [step, setStep] = React.useState(0);
  const cur = STEPS[step];
  const advance = () => { if (step < 2) setStep(step + 1); else onComplete(stop); };
  return (
    <div style={{ paddingTop: 52, minHeight: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 12px 0' }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 4, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-body)', fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, padding: '8px 6px' }}>
          <i data-lucide="chevron-left" style={{ width: 20, height: 20 }}></i> Route
        </button>
      </div>
      <div style={{ padding: '6px 18px 0', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <F.StatusPill tone={cur.pill[0]} size="lg" pulse={step === 1}>{cur.pill[1]}</F.StatusPill>
          <F.Tag mono size="lg">{stop.size}</F.Tag>
          <span style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 600 }}>Stop {stop.seq}</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.03em', margin: '0 0 4px', lineHeight: 1.08 }}>{stop.address}</h1>
        <div style={{ fontSize: 16, color: 'var(--text-body)', fontWeight: 500 }}>{stop.kind} · {stop.customer}</div>

        <div style={{ marginTop: 16, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--surface-sunken)', height: 132, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)', backgroundSize: '26px 26px', opacity: 0.7 }}></div>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: 'var(--accent-600)' }}>
            <i data-lucide="map-pin" style={{ width: 26, height: 26 }}></i>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{stop.distance} away</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
          <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)' }}>Window</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 17, fontWeight: 600, color: 'var(--text-strong)', marginTop: 3 }}>{stop.window}</div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', color: 'var(--text-subtle)' }}>Container</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 17, fontWeight: 600, color: 'var(--text-strong)', marginTop: 3 }}>{stop.container}</div>
          </div>
        </div>
        {step === 2 && (
          <div style={{ marginTop: 14 }}>
            <F.Button variant="secondary" size="lg" block iconLeft={<i data-lucide="camera"></i>}>Add placement photo</F.Button>
          </div>
        )}
      </div>

      <div style={{ padding: '12px 16px 24px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--surface)' }}>
        {step < 2 && <F.Button variant="ghost" size="lg" block iconLeft={<i data-lucide="phone"></i>}>Call {stop.customer.split(' ')[0]}</F.Button>}
        <F.Button variant="primary" size="lg" block iconLeft={<i data-lucide={cur.icon}></i>} onClick={advance}>{cur.label}</F.Button>
      </div>
    </div>
  );
}

function DriverApp() {
  const [stops, setStops] = React.useState(window.RD.stops);
  const [detail, setDetail] = React.useState(null);
  const [done, setDone] = React.useState(null);
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });

  const complete = (stop) => {
    setStops((prev) => {
      const i = prev.findIndex((s) => s.seq === stop.seq);
      const next = prev.map((s) => s.seq === stop.seq ? { ...s, status: 'done' } : s);
      const after = next.find((s) => s.status === 'upcoming');
      if (after) after.status = 'next';
      return [...next];
    });
    setDetail(null);
    setDone(stop);
    setTimeout(() => setDone(null), 2600);
  };

  return (
    <IOSDevice>
      <div data-surface="field" style={{ height: '100%', background: 'var(--surface)' }}>
        {detail
          ? <DetailScreen stop={detail} onBack={() => setDetail(null)} onComplete={complete} />
          : <ListScreen stops={stops} onOpen={setDetail} />}
        {done && (
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 30, zIndex: 80 }}>
            <F.Toast tone="success" icon={<i data-lucide="circle-check-big"></i>} title={`Stop ${done.seq} complete`} description={`${done.address} · dispatch notified`} />
          </div>
        )}
      </div>
    </IOSDevice>
  );
}
Object.assign(window, { DriverApp });
