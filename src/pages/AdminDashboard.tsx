import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Topbar, SidebarLink, StatCard, StatusBadge, PriorityBadge } from '../components/SharedComponents';
import { mockUsers, mockAuditLogs, mockCases, mockTakedowns } from '../data/mockData';

type AdminTab = 'overview' | 'users' | 'cases' | 'audit' | 'takedowns' | 'system';

const systemHealth = [
  { service: 'Case Manager API', status: 'ONLINE', uptime: '99.98%', latency: '42ms' },
  { service: 'Evidence Vault', status: 'ONLINE', uptime: '99.99%', latency: '18ms' },
  { service: 'Correlation Engine', status: 'ONLINE', uptime: '99.92%', latency: '220ms' },
  { service: 'AI/ML Pipeline', status: 'ONLINE', uptime: '99.85%', latency: '1.2s' },
  { service: 'Notification Service', status: 'ONLINE', uptime: '99.97%', latency: '12ms' },
  { service: 'Kafka Event Bus', status: 'ONLINE', uptime: '100%', latency: '8ms' },
  { service: 'ElasticSearch', status: 'ONLINE', uptime: '99.90%', latency: '85ms' },
  { service: 'Neo4j Graph DB', status: 'DEGRADED', uptime: '99.40%', latency: '380ms' },
];

const intakeData = [
  { day: 'Mon', complaints: 42 }, { day: 'Tue', complaints: 67 },
  { day: 'Wed', complaints: 55 }, { day: 'Thu', complaints: 88 },
  { day: 'Fri', complaints: 104 }, { day: 'Sat', complaints: 71 },
  { day: 'Sun', complaints: 38 },
];

const TOOLTIP_STYLE = {
  backgroundColor: 'hsl(222,40%,9%)',
  border: '1px solid hsla(215,30%,25%,0.5)',
  borderRadius: 8,
  color: 'hsl(210,40%,98%)',
  fontSize: '0.8rem',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);
  const [auditSearch, setAuditSearch] = useState('');
  const [chainValid, setChainValid] = useState<boolean | null>(null);
  const [validating, setValidating] = useState(false);

  const handleValidateChain = () => {
    setValidating(true);
    setTimeout(() => { setValidating(false); setChainValid(true); }, 2000);
  };

  const filteredAuditLogs = mockAuditLogs.filter(log =>
    log.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.module.toLowerCase().includes(auditSearch.toLowerCase())
  );

  return (
    <div className="app-shell">
      <Topbar portalName="Admin Portal" userInitials="RP" userLabel="Rajesh Patel, Admin" notificationCount={1} />

      <nav className="sidebar">
        <div className="sidebar-section-label">Admin</div>
        <SidebarLink icon="📊" label="Overview" onClick={() => setActiveTab('overview')} active={activeTab === 'overview'} />
        <SidebarLink icon="👥" label="User Management" onClick={() => setActiveTab('users')} active={activeTab === 'users'} />
        <SidebarLink icon="📂" label="Cases" onClick={() => setActiveTab('cases')} active={activeTab === 'cases'} />
        <SidebarLink icon="📋" label="Audit Logs" onClick={() => setActiveTab('audit')} active={activeTab === 'audit'} />
        <SidebarLink icon="📤" label="Takedowns" onClick={() => setActiveTab('takedowns')} active={activeTab === 'takedowns'} />
        <SidebarLink icon="🖥️" label="System Health" onClick={() => setActiveTab('system')} active={activeTab === 'system'} />
        <div style={{ flex: 1 }} />
        <SidebarLink icon="🔍" label="Investigator View" to="/investigator" />
        <SidebarLink icon="🚪" label="Sign Out" to="/login" danger />
      </nav>

      <main className="main-content">
        <div className="page-header">
          <div className="page-header-row">
            <div>
              <div className="breadcrumb">
                <span>CyberTrace</span>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">Admin Portal</span>
              </div>
              <h1 className="page-title">System Administration</h1>
              <p className="page-subtitle">Platform-wide oversight, user management, and audit compliance</p>
            </div>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="fade-in">
            <div className="stat-grid">
              <StatCard value="14" label="Active Officers" icon="👥" variant="primary" />
              <StatCard value="6" label="Open Cases" icon="📂" variant="warning" delta="2 critical" deltaDir="up" />
              <StatCard value="1,247" label="IOC Records" icon="🎯" variant="danger" />
              <StatCard value="99.9%" label="System Uptime" icon="🖥️" variant="success" />
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
              <div className="card">
                <div className="card-header">
                  <div className="card-title">📅 Weekly Complaint Intake</div>
                  <span className="badge warning">465 this week</span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={intakeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsla(215,30%,25%,0.3)" />
                    <XAxis dataKey="day" stroke="hsl(215,20%,45%)" tick={{ fontSize: 11 }} />
                    <YAxis stroke="hsl(215,20%,45%)" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="complaints" name="Complaints" fill="hsl(210,100%,56%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">🔒 Audit Chain Status</div>
                  {chainValid === true && <span className="badge success">✓ Valid Chain</span>}
                  {chainValid === null && <span className="badge neutral">Not Validated</span>}
                </div>
                <div style={{ padding: '20px 0' }}>
                  <div style={{ textAlign: 'center', marginBottom: 20 }}>
                    <div style={{ fontSize: '3rem', marginBottom: 8 }}>{chainValid ? '✅' : '🔐'}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      {chainValid ? 'All 9,001 audit records verified' : 'Hash-chained audit log integrity check'}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      {chainValid ? 'Zero tamper events detected. Last validated: just now.' : 'Validates SHA-256 chain linkage across all log entries.'}
                    </div>
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={handleValidateChain}
                    disabled={validating}
                  >
                    {validating ? '⏳ Validating 9,001 records...' : '🔍 Validate Audit Chain Integrity'}
                  </button>
                </div>
                <div className="divider" />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>Total Log Entries</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>9,001</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                  <span>Last Entry Time</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Just Now</span>
                </div>
              </div>
            </div>

            {/* Recent Audit */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">📋 Recent Audit Events</div>
                <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('audit')}>View All →</button>
              </div>
              <table className="data-table">
                <thead>
                  <tr><th>ID</th><th>User</th><th>Action</th><th>Module</th><th>IP</th><th>Risk</th><th>Time</th></tr>
                </thead>
                <tbody>
                  {mockAuditLogs.slice(0, 4).map(log => (
                    <tr key={log.id}>
                      <td><span className="mono">{log.id}</span></td>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{log.user}</td>
                      <td><span className="mono" style={{ fontSize: '0.75rem' }}>{log.action}</span></td>
                      <td><span className="badge neutral">{log.module}</span></td>
                      <td><span className="mono" style={{ fontSize: '0.75rem' }}>{log.ip}</span></td>
                      <td>
                        <span className={`badge ${log.risk === 'HIGH' ? 'danger' : log.risk === 'MEDIUM' ? 'warning' : 'neutral'}`}>
                          {log.risk}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="fade-in">
            <div className="toolbar" style={{ marginBottom: 16 }}>
              <div className="search-wrapper" style={{ flex: '0 0 300px' }}>
                <span className="search-icon">🔍</span>
                <input className="search-input" placeholder="Search users..." />
              </div>
              <select className="form-select" style={{ width: 180 }}>
                <option>All Roles</option>
                <option>ADMIN</option>
                <option>LEAD_INVESTIGATOR</option>
                <option>INVESTIGATOR</option>
                <option>ANALYST</option>
              </select>
              <div style={{ marginLeft: 'auto' }}>
                <button className="btn btn-primary btn-sm">+ Invite Officer</button>
              </div>
            </div>
            <div className="card">
              <div className="card-header">
                <div className="card-title">👥 Platform Users</div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{mockUsers.length} users</span>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>MFA</th>
                    <th>Last Login</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(u => (
                    <tr key={u.id}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</td>
                      <td className="mono" style={{ fontSize: '0.78rem' }}>{u.email}</td>
                      <td><span className="badge accent">{u.role.replace('_', ' ')}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{u.department}</td>
                      <td>
                        <span className={`badge ${u.mfa ? 'success' : 'danger'}`}>
                          {u.mfa ? '✓ Enabled' : '✗ Disabled'}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{u.lastLogin}</td>
                      <td><StatusBadge status={u.status} /></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-secondary btn-sm"
                            onClick={() => { setSelectedUser(u); setShowUserModal(true); }}>
                            Edit Role
                          </button>
                          <button className="btn btn-danger btn-sm">Revoke</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CASES TAB */}
        {activeTab === 'cases' && (
          <div className="fade-in">
            <div className="card">
              <div className="card-header">
                <div className="card-title">📂 All Cases — Admin View</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input className="search-input" placeholder="Search cases..." style={{ width: 220 }} />
                  <button className="btn btn-primary btn-sm">+ New Case</button>
                </div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Case ID</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Complaints</th>
                    <th>Assigned To</th>
                    <th>SLA Deadline</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockCases.map(c => (
                    <tr key={c.id}>
                      <td><span className="mono" style={{ color: 'var(--primary)' }}>{c.id}</span></td>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500, maxWidth: 200 }} className="truncate">{c.title}</td>
                      <td><PriorityBadge priority={c.priority} /></td>
                      <td><StatusBadge status={c.status} /></td>
                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{c.complaints}</td>
                      <td>{c.assignee}</td>
                      <td style={{ color: c.status !== 'RESOLVED' ? 'var(--warning)' : 'var(--text-muted)', fontSize: '0.8rem' }}>{c.sla}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/investigator/cases/${c.id}`)}>View</button>
                          <button className="btn btn-secondary btn-sm">Reassign</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* AUDIT LOGS TAB */}
        {activeTab === 'audit' && (
          <div className="fade-in">
            <div className="alert info" style={{ marginBottom: 16 }}>
              <span className="alert-icon">🔐</span>
              <div>
                <div className="alert-title">Immutable Audit Trail</div>
                <div className="alert-body">All entries are SHA-256 hash-chained. Tampering with any entry breaks the chain and is immediately detectable. This log cannot be modified or deleted.</div>
              </div>
            </div>
            <div className="card">
              <div className="card-header">
                <div className="card-title">📋 System Audit Log</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div className="search-wrapper" style={{ width: 280 }}>
                    <span className="search-icon">🔍</span>
                    <input className="search-input" placeholder="Search logs..." value={auditSearch}
                      onChange={e => setAuditSearch(e.target.value)} />
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={handleValidateChain}>
                    {validating ? '⏳ Validating...' : chainValid ? '✅ Chain Valid' : '🔍 Validate Chain'}
                  </button>
                </div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Log ID</th>
                    <th>User</th>
                    <th>Action</th>
                    <th>Module</th>
                    <th>Detail</th>
                    <th>Origin IP</th>
                    <th>Risk</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAuditLogs.map(log => (
                    <tr key={log.id}>
                      <td><span className="mono" style={{ color: 'var(--primary)', fontSize: '0.72rem' }}>{log.id}</span></td>
                      <td style={{ fontWeight: 600, color: log.user === 'Unknown' ? 'var(--danger)' : 'var(--text-primary)' }}>{log.user}</td>
                      <td><span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{log.action}</span></td>
                      <td><span className="badge neutral" style={{ fontSize: '0.65rem' }}>{log.module}</span></td>
                      <td style={{ maxWidth: 200, color: 'var(--text-secondary)', fontSize: '0.78rem' }} className="truncate">{log.detail}</td>
                      <td><span className="mono" style={{ fontSize: '0.72rem', color: log.ip.startsWith('103') ? 'var(--danger)' : 'var(--text-muted)' }}>{log.ip}</span></td>
                      <td>
                        <span className={`badge ${log.risk === 'HIGH' ? 'danger' : log.risk === 'MEDIUM' ? 'warning' : 'neutral'}`}>
                          {log.risk}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAKEDOWNS TAB */}
        {activeTab === 'takedowns' && (
          <div className="fade-in">
            <div className="card">
              <div className="card-header">
                <div className="card-title">📤 All Takedown Requests</div>
                <button className="btn btn-primary btn-sm">+ New Request</button>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Case</th>
                    <th>Target</th>
                    <th>Authority</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Sent</th>
                    <th>Acknowledged</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTakedowns.map(t => (
                    <tr key={t.id}>
                      <td><span className="mono">{t.id}</span></td>
                      <td><span className="mono" style={{ color: 'var(--primary)' }}>{t.caseId}</span></td>
                      <td><span className="mono" style={{ fontSize: '0.78rem' }}>{t.target}</span></td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{t.authority}</td>
                      <td><span className="badge neutral" style={{ fontSize: '0.65rem' }}>{t.type.replace('_', ' ')}</span></td>
                      <td><StatusBadge status={t.status} /></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{t.sent}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{t.acknowledged || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SYSTEM HEALTH TAB */}
        {activeTab === 'system' && (
          <div className="fade-in">
            <div className="stat-grid" style={{ marginBottom: 24 }}>
              <StatCard value="8/8" label="Services Online" icon="✅" variant="success" />
              <StatCard value="99.9%" label="Avg. Uptime" icon="📈" variant="primary" />
              <StatCard value="<200ms" label="P95 API Latency" icon="⚡" variant="success" />
              <StatCard value="0" label="Active Incidents" icon="🚨" variant="success" />
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">🖥️ Microservice Health</div>
                <button className="btn btn-secondary btn-sm">Refresh</button>
              </div>
              <table className="data-table">
                <thead>
                  <tr><th>Service</th><th>Status</th><th>Uptime</th><th>P95 Latency</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {systemHealth.map(s => (
                    <tr key={s.service}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.service}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.status === 'ONLINE' ? 'var(--success)' : 'var(--warning)' }} />
                          <span style={{ fontSize: '0.82rem', color: s.status === 'ONLINE' ? 'var(--success)' : 'var(--warning)' }}>{s.status}</span>
                        </div>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{s.uptime}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: s.latency.includes('380') ? 'var(--warning)' : 'var(--text-secondary)' }}>{s.latency}</td>
                      <td>
                        <button className="btn btn-ghost btn-sm">View Logs</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* User Role Edit Modal */}
      {showUserModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">⚙️ Edit User Role</div>
                <div className="modal-subtitle">{selectedUser.name} · {selectedUser.email}</div>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowUserModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Primary Role</label>
              <select className="form-select" defaultValue={selectedUser.role}>
                <option value="ADMIN">ADMIN</option>
                <option value="LEAD_INVESTIGATOR">LEAD_INVESTIGATOR</option>
                <option value="INVESTIGATOR">INVESTIGATOR</option>
                <option value="ANALYST">ANALYST</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-input" defaultValue={selectedUser.department} />
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
              <input type="checkbox" id="mfaToggle" defaultChecked={selectedUser.mfa} style={{ accentColor: 'var(--primary)' }} />
              <label htmlFor="mfaToggle" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Require MFA</label>
            </div>
            <div className="alert warning">
              <span>⚠️</span>
              <div className="alert-body" style={{ fontSize: '0.78rem' }}>
                Role changes take effect immediately. If the user is currently logged in, their session will be updated within 60 seconds.
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowUserModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowUserModal(false)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
