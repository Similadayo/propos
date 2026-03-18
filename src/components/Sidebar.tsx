export default function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const navItems = [
    { id: 'proposals', label: 'Proposals', icon: '📄' },
    { id: 'reports', label: 'Client Reports', icon: '📊' },
    { id: 'meeting_recaps', label: 'Meeting Recaps', icon: '📝' },
    { id: 'updates', label: 'Client Updates', icon: '✉️' },
  ];

  return (
    <aside className="sidebar">
      <div className="flex-row gap-sm" style={{ marginBottom: '2.5rem', marginTop: '0.5rem' }}>
        <div style={{ 
          width: '32px', height: '32px', 
          background: 'var(--accent-primary)', 
          borderRadius: '8px', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontWeight: 'bold', fontSize: '1.2rem',
          boxShadow: 'var(--shadow-glow)'
        }}>
          P
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 600, letterSpacing: '-0.02em' }}>ProposAI Admin</span>
      </div>

      <div className="text-small" style={{ marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.7 }}>
        Drafting Workflows
      </div>

      <nav className="flex-col gap-sm">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`btn ${activeTab === item.id ? 'btn-outline' : 'btn-ghost'}`}
            style={{ 
              justifyContent: 'flex-start', 
              padding: '0.75rem 1rem',
              borderColor: activeTab === item.id ? 'var(--border-glow)' : 'transparent',
              background: activeTab === item.id ? 'var(--bg-surface-hover)' : 'transparent',
              transition: 'all 0.2s ease'
            }}
          >
            <span style={{ marginRight: '0.5rem', opacity: activeTab === item.id ? 1 : 0.7 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ marginTop: 'auto' }}>
         <div className="glass-panel" style={{ padding: '1.25rem', background: 'rgba(99, 102, 241, 0.05)', borderColor: 'var(--border-glow)' }}>
           <div className="text-sub" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Workspace Limit</div>
           <div className="text-small">12 drafts remaining this month</div>
           <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '0.75rem', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: '40%', height: '100%', background: 'var(--accent-primary)', borderRadius: '2px' }}></div>
           </div>
         </div>
      </div>
    </aside>
  );
}
