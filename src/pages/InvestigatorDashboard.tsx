import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { Topbar, SidebarLink, StatCard, StatusBadge, PriorityBadge } from '../components/SharedComponents';
import { mockCases, mockComplaints, mockTrendData } from '../data/mockData';

const SIDEBAR_LINKS = [
  { icon: '🏠', label: 'Dashboard', to: '/investigator', path: '/investigator' },
  { icon: '📂', label: 'My Cases', to: '/investigator', path: '/investigator' },
  { icon: '🧠', label: 'Threat Intel', to: '/investigator/threat-intel', path: '/investigator/threat-intel' },
  { icon: '📄', label: 'Reports', to: '/investigator/reports', path: '/investigator/reports' },
];

const PIE_COLORS = ['hsl(0,84%,62%)', 'hsl(38,92%,56%)', 'hsl(263,70%,60%)', 'hsl(142,68%,48%)'];
const fraudDist = [
  { name: 'Phishing', value: 40 },
  { name: 'UPI Fraud', value: 30 },
  { name: 'Investment', value: 18 },
  { name: 'Job Scam', value: 12 },
];

const TOOLTIP_STYLE = {
  backgroundColor: 'hsl(222,40%,9%)',
  border: '1px solid hsla(215,30%,25%,0.5)',
  borderRadius: 8,
  color: 'hsl(210,40%,98%)',
  fontSize: '0.8rem',
};

export default function InvestigatorDashboard() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = mockCases.filter(c => {
    const matchStatus = filterStatus === 'ALL' || c.status === filterStatus;
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="app-shell">
      <Topbar portalName="Investigator Portal" userInitials="AK" userLabel="Amit Kumar, Lead Investigator" />

      {/* Sidebar */}
      <nav className="sidebar">
        <div className="sidebar-section-label">Investigation</div>
        {SIDEBAR_LINKS.map(l => (
          <SidebarLink key={l.label} icon={l.icon} label={l.label} to={l.to}
            active={l.path === '/investigator' && location.pathname === '/investigator'} />
        ))}
        <div className="sidebar-section-label" style={{ marginTop: 12 }}>Workspace</div>
        <SidebarLink icon="📊" label="Analytics" />
        <SidebarLink icon="🔔" label="Alerts" />
        <SidebarLink icon="⚙️" label="Settings" />
        <div style={{ flex: 1 }} />
        <SidebarLink icon="🚪" label="Sign Out" to="/login" danger />
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-header">
          <div className="page-header-row">
            <div>
              <div className="breadcrumb">
                <span>CyberTrace</span>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">Investigator Dashboard</span>
              </div>
              <h1 className="page-title">Investigation Dashboard</h1>
              <p className="page-subtitle">Welcome back, Amit Kumar · <span style={{ color: 'var(--warning)' }}>3 critical cases require attention</span></p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/investigator/cases/CT-2026-0112')}>
              🔍 Open Active Case
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="stat-grid">
          <StatCard value="6" label="Active Cases" icon="📂" variant="primary" delta="2 new today" deltaDir="up" />
          <StatCard value="31" label="Pending Complaints" icon="📋" variant="warning" delta="4 critical" deltaDir="up" />
          <StatCard value="1,247" label="IOCs Tracked" icon="🎯" variant="danger" delta="89 added today" deltaDir="up" />
          <StatCard value="74%" label="SLA Compliance" icon="⏱️" variant="success" delta="6% this week" deltaDir="up" />
        </div>

        {/* Charts Row */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">📈 Fraud Complaint Trend</div>
                <div className="card-subtitle">Jan–Jun 2026 · Monthly counts by fraud type</div>
              </div>
              <span className="badge danger">+18% vs last month</span>
            </div>
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="phish" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(0,84%,62%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(0,84%,62%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="upi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(38,92%,56%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(38,92%,56%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(215,30%,25%,0.3)" />
                <XAxis dataKey="month" stroke="hsl(215,20%,45%)" tick={{ fontSize: 11 }} />
                <YAxis stroke="hsl(215,20%,45%)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Area type="monotone" dataKey="phishing" name="Phishing" stroke="hsl(0,84%,62%)" fill="url(#phish)" strokeWidth={2} />
                <Area type="monotone" dataKey="upi" name="UPI Fraud" stroke="hsl(38,92%,56%)" fill="url(#upi)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">🥧 Fraud Type Distribution</div>
                <div className="card-subtitle">Current active cases</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={fraudDist} cx="50%" cy="50%" innerRadius={40} outerRadius={75} paddingAngle={3} dataKey="value">
                    {fraudDist.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {fraudDist.map((d, i) => (
                  <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{d.name}</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.85rem' }}>{d.value}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Complaints Feed */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <div>
              <div className="card-title">📥 Recent Complaint Intake</div>
              <div className="card-subtitle">Auto-triaged and risk-scored · Last 24 hours</div>
            </div>
            <button className="btn btn-secondary btn-sm">View All</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Victim Name</th>
                <th>Fraud Type</th>
                <th>Amount</th>
                <th>Risk Score</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {mockComplaints.map(c => (
                <tr key={c.id} style={{ cursor: 'pointer' }}>
                  <td><span className="mono">{c.id}</span></td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{c.name}</td>
                  <td>{c.fraudType}</td>
                  <td style={{ color: 'var(--warning)', fontWeight: 600 }}>{c.amount}</td>
                  <td>
                    <span className={`badge ${c.riskScore >= 80 ? 'danger' : c.riskScore >= 60 ? 'warning' : 'success'}`}>
                      {c.riskScore}/100
                    </span>
                  </td>
                  <td><StatusBadge status={c.status} /></td>
                  <td style={{ color: 'var(--text-muted)' }}>{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cases Table */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">📂 Investigation Cases</div>
              <div className="card-subtitle">All cases assigned to your portfolio</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <input className="search-input" placeholder="Search cases..." value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)} style={{ width: 200 }} />
            </div>
          </div>

          {/* Status Filters */}
          <div className="toolbar">
            {['ALL', 'NEW', 'TRIAGED', 'UNDER_INVESTIGATION', 'RESOLVED'].map(s => (
              <button key={s}
                className={`btn btn-sm ${filterStatus === s ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilterStatus(s)}
              >
                {s.replace('_', ' ')}
              </button>
            ))}
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Title</th>
                <th>Type</th>
                <th>Complaints</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>SLA</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/investigator/cases/${c.id}`)}>
                  <td><span className="mono" style={{ color: 'var(--primary)' }}>{c.id}</span></td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500, maxWidth: 200 }} className="truncate">{c.title}</td>
                  <td>{c.fraudType}</td>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{c.complaints}</td>
                  <td><PriorityBadge priority={c.priority} /></td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>{c.assignee}</td>
                  <td style={{ color: c.status !== 'RESOLVED' ? 'var(--warning)' : 'var(--text-muted)', fontSize: '0.8rem' }}>{c.sla}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/investigator/cases/${c.id}`); }}>
                      Open →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
