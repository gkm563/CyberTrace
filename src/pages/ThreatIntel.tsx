import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, SidebarLink, IOCTypeBadge, SeverityBadge, ConfidenceBar } from '../components/SharedComponents';
import { mockIOCs } from '../data/mockData';

export default function ThreatIntel() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [filterSev, setFilterSev] = useState('ALL');
  const [selectedIOC, setSelectedIOC] = useState<typeof mockIOCs[0] | null>(null);

  const filtered = mockIOCs.filter(ioc => {
    const matchType = filterType === 'ALL' || ioc.type === filterType;
    const matchSev = filterSev === 'ALL' || ioc.severity === filterSev;
    const matchSearch = ioc.value.toLowerCase().includes(searchQuery.toLowerCase()) || ioc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSev && matchSearch;
  });

  return (
    <div className="app-shell">
      <Topbar portalName="Threat Intelligence" userInitials="RM" userLabel="Rahul Mehta, Analyst" />
      <nav className="sidebar">
        <div className="sidebar-section-label">Investigation</div>
        <SidebarLink icon="🏠" label="Dashboard" to="/investigator" />
        <SidebarLink icon="📂" label="My Cases" to="/investigator" />
        <SidebarLink icon="🧠" label="Threat Intel" to="/investigator/threat-intel" active />
        <SidebarLink icon="📄" label="Reports" to="/investigator/reports" />
        <div style={{ flex: 1 }} />
        <SidebarLink icon="🚪" label="Sign Out" to="/login" danger />
      </nav>

      <main className="main-content">
        <div className="page-header">
          <div className="page-header-row">
            <div>
              <div className="breadcrumb">
                <span style={{ cursor: 'pointer', color: 'var(--primary)' }} onClick={() => navigate('/investigator')}>Dashboard</span>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">Threat Intelligence</span>
              </div>
              <h1 className="page-title">IOC Database & Threat Intel</h1>
              <p className="page-subtitle">1,247 active indicators · Updated 2 min ago from PhishTank, VirusTotal, AbuseIPDB</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary btn-sm">⬇️ Export STIX 2.1</button>
              <button className="btn btn-primary btn-sm">+ Add IOC</button>
            </div>
          </div>
        </div>

        {/* Feed Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total IOCs', value: '1,247', color: 'var(--primary)' },
            { label: 'CRITICAL', value: '89', color: 'var(--danger)' },
            { label: 'HIGH', value: '312', color: 'var(--warning)' },
            { label: 'MEDIUM', value: '644', color: 'var(--accent)' },
            { label: 'LOW', value: '202', color: 'var(--success)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ textAlign: 'center', padding: '14px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters + Search */}
        <div className="toolbar">
          <div className="search-wrapper" style={{ flex: '0 0 280px' }}>
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Search IOC value, ID..." value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)} />
          </div>
          {['ALL', 'DOMAIN', 'URL', 'UPI_ID', 'PHONE', 'WALLET', 'IP'].map(t => (
            <button key={t} className={`btn btn-sm ${filterType === t ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilterType(t)}>
              {t === 'ALL' ? 'All Types' : t.replace('_', ' ')}
            </button>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => (
              <button key={s} className={`btn btn-sm ${filterSev === s ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilterSev(s)}>
                {s === 'ALL' ? 'All Severity' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2-1">
          {/* IOC Table */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">🧩 Indicators of Compromise</div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{filtered.length} results</span>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Indicator Value</th>
                  <th>Severity</th>
                  <th>Confidence</th>
                  <th>Cases</th>
                  <th>First Seen</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(ioc => (
                  <tr key={ioc.id} style={{ cursor: 'pointer', background: selectedIOC?.id === ioc.id ? 'var(--primary-glow)' : 'transparent' }}
                    onClick={() => setSelectedIOC(ioc)}>
                    <td><span className="mono" style={{ color: 'var(--primary)' }}>{ioc.id}</span></td>
                    <td><IOCTypeBadge type={ioc.type} /></td>
                    <td>
                      <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                        {ioc.value.length > 30 ? ioc.value.slice(0, 30) + '...' : ioc.value}
                      </span>
                    </td>
                    <td><SeverityBadge severity={ioc.severity} /></td>
                    <td><ConfidenceBar value={ioc.confidence} /></td>
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{ioc.linkedCases}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{ioc.firstSeen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* IOC Detail Panel */}
          <div>
            {selectedIOC ? (
              <div className="card fade-in">
                <div className="card-header">
                  <div className="card-title">🔍 IOC Detail</div>
                  <SeverityBadge severity={selectedIOC.severity} />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 700, wordBreak: 'break-all', marginBottom: 8 }}>
                    {selectedIOC.value}
                  </div>
                  <IOCTypeBadge type={selectedIOC.type} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Confidence Score</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ flex: 1 }} className="progress-bar">
                        <div className={`progress-fill ${selectedIOC.confidence >= 80 ? 'danger' : 'warning'}`}
                          style={{ width: `${selectedIOC.confidence}%` }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: selectedIOC.confidence >= 80 ? 'var(--danger)' : 'var(--warning)' }}>
                        {selectedIOC.confidence}%
                      </span>
                    </div>
                  </div>
                  {[
                    { label: 'IOC ID', value: selectedIOC.id },
                    { label: 'Source Feed', value: selectedIOC.source },
                    { label: 'First Seen', value: selectedIOC.firstSeen },
                    { label: 'Linked Cases', value: `${selectedIOC.linkedCases} cases` },
                  ].map(m => (
                    <div key={m.label}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{m.label}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{m.value}</div>
                    </div>
                  ))}
                </div>
                <div className="divider" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button className="btn btn-danger" style={{ justifyContent: 'center' }}>🚨 Escalate to CERT-In</button>
                  <button className="btn btn-secondary" style={{ justifyContent: 'center' }}>🔗 View Related Cases</button>
                  <button className="btn btn-secondary" style={{ justifyContent: 'center' }}>📋 Add to Watchlist</button>
                  <button className="btn btn-ghost" style={{ justifyContent: 'center' }}>📤 Export STIX</button>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="empty-state">
                  <div className="empty-state-icon">🧩</div>
                  <div className="empty-state-title">Select an IOC</div>
                  <div className="empty-state-desc">Click any indicator in the table to view detailed analysis, source attribution, and linked cases.</div>
                </div>
              </div>
            )}

            {/* Feed Health */}
            <div className="card" style={{ marginTop: 16 }}>
              <div className="card-title" style={{ marginBottom: 14 }}>📡 Feed Health Status</div>
              {[
                { name: 'PhishTank', status: 'ACTIVE', last: '2 min ago' },
                { name: 'VirusTotal', status: 'ACTIVE', last: '5 min ago' },
                { name: 'AbuseIPDB', status: 'ACTIVE', last: '12 min ago' },
                { name: 'crt.sh CT Logs', status: 'ACTIVE', last: '30 min ago' },
                { name: 'Internal Reports', status: 'ACTIVE', last: 'Real-time' },
              ].map(f => (
                <div key={f.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>{f.name}</span>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{f.last}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
