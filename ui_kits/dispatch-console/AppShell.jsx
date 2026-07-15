/* AppShell — sidebar + topbar chrome for the RollOps dispatch console. */
const NS = window.RollOpsDesignSystem_3f2f79;

function NavItem({ icon, label, count, active, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, width: '100%', height: 36, padding: '0 10px',
        border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-md)', textAlign: 'left',
        fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em',
        background: active ? 'var(--accent-tint)' : hover ? 'var(--surface-hover)' : 'transparent',
        color: active ? 'var(--text-accent)' : 'var(--text-body)',
      }}>
      <i data-lucide={icon} style={{ width: 17, height: 17, opacity: active ? 1 : 0.8 }}></i>
      <span className="ro-side-text" style={{ flex: 1 }}>{label}</span>
      {count != null && (
        <span className="ro-side-text" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: active ? 'var(--text-accent)' : 'var(--text-subtle)' }}>{count}</span>
      )}
    </button>
  );
}

function AppShell({ nav, onNav, title, subtitle, onCommand, headerActions, children }) {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  const items = [
    { id: 'dispatch', icon: 'layout-dashboard', label: 'Dispatch', count: 18 },
    { id: 'containers', icon: 'container', label: 'Containers', count: 240 },
    { id: 'drivers', icon: 'truck', label: 'Drivers', count: 6 },
    { id: 'customers', icon: 'building-2', label: 'Customers' },
    { id: 'invoices', icon: 'receipt', label: 'Invoices', count: 4 },
  ];
  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--canvas)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside className="ro-sidebar" style={{ width: 234, flex: 'none', background: 'var(--surface)', borderRight: '1px solid var(--border-subtle)',
        display: 'flex', flexDirection: 'column', padding: '14px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '4px 6px 18px' }}>
          <img src="../../assets/logo/acme-ink.svg" alt="Acme Roll-Offs" style={{ height: 48, width: 'auto' }} />
          <div className="ro-side-text" style={{ lineHeight: 1.1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>Acme Roll-Offs</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-subtle)', letterSpacing: '0.06em', marginTop: 1 }}>ROLLOPS · DISPATCH</div>
          </div>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map((it) => <NavItem key={it.id} {...it} active={nav === it.id} onClick={() => onNav(it.id)} />)}
        </nav>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavItem icon="settings" label="Settings" active={nav === 'settings'} onClick={() => onNav('settings')} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px 2px', marginTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
            <i data-lucide="warehouse" style={{ width: 16, height: 16, color: 'var(--text-muted)' }}></i>
            <div className="ro-side-text" style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>Eastside Yard</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>42 of 60 containers</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ height: 62, flex: 'none', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface)',
          display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px' }}>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, color: 'var(--text-strong)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>{title}</h1>
            {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{subtitle}</div>}
          </div>
          <button onClick={onCommand} className="ro-cmd" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 9, height: 36, padding: '0 11px',
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', cursor: 'pointer',
            color: 'var(--text-subtle)', fontFamily: 'var(--font-ui)', fontSize: 13, minWidth: 230 }}>
            <i data-lucide="sparkles" style={{ width: 16, height: 16, color: 'var(--accent-500)' }}></i>
            <span style={{ flex: 1, textAlign: 'left' }}>Describe a job, or search…</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', border: '1px solid var(--border-subtle)', borderRadius: 5, padding: '1px 6px', background: 'var(--surface-sunken)' }}>⌘K</span>
          </button>
          {headerActions}
          <div style={{ width: 1, height: 26, background: 'var(--border-subtle)' }}></div>
          {NS.Avatar ? <NS.Avatar name="Avery Cole" size="md" /> : null}
        </header>
        <main style={{ flex: 1, overflow: 'auto' }}>{children}</main>
      </div>
    </div>
  );
}
Object.assign(window, { AppShell });
