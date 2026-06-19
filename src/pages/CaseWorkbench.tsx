import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, SidebarLink, StatusBadge, PriorityBadge } from '../components/SharedComponents';
import { mockEvidence, caseTimeline, mockTakedowns } from '../data/mockData';

type TabType = 'overview' | 'evidence' | 'graph' | 'crypto' | 'takedowns';

const GRAPH_NODES = [
  { id: 'case', label: 'CASE\nCT-0112', x: 50, y: 50, color: 'hsl(210,100%,56%)', size: 52, type: 'case' },
  { id: 'domain1', label: 'axisbank-\nsecure.xyz', x: 18, y: 24, color: 'hsl(0,84%,62%)', size: 44, type: 'domain' },
  { id: 'upi1', label: 'payment.refund\n@yesbank', x: 80, y: 20, color: 'hsl(38,92%,56%)', size: 40, type: 'upi' },
  { id: 'phone1', label: '+91 80900\n11234', x: 20, y: 76, color: 'hsl(142,68%,48%)', size: 38, type: 'phone' },
  { id: 'wallet1', label: 'TXz2eKab...\nWq82', x: 78, y: 76, color: 'hsl(263,70%,60%)', size: 42, type: 'wallet' },
  { id: 'ip1', label: '103.21\n.90.41', x: 50, y: 18, color: 'hsl(195,85%,55%)', size: 34, type: 'ip' },
];

const GRAPH_EDGES = [
  { from: 'case', to: 'domain1' }, { from: 'case', to: 'upi1' },
  { from: 'case', to: 'phone1' }, { from: 'case', to: 'wallet1' },
  { from: 'domain1', to: 'ip1' }, { from: 'upi1', to: 'wallet1' },
];

const CRYPTO_HOPS = [
  { addr: 'Victim Wallet (ETH)', amount: '2.1 ETH', direction: '→', color: 'var(--text-secondary)' },
  { addr: '0x4aB2...F831 (Intermediary)', amount: '2.0 ETH', direction: '→', color: 'var(--warning)' },
  { addr: 'TXz2eKab1mQ...Wq82 (TRX Convert)', amount: '14,200 USDT', direction: '→', color: 'var(--danger)' },
  { addr: 'Binance Deposit (CEX Tagged)', amount: '14,200 USDT', direction: '⚑', color: 'hsl(263,70%,60%)' },
];

export default function CaseWorkbench() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showTakedownModal, setShowTakedownModal] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<typeof mockEvidence[0] | null>(null);

  return (
    <div className="app-shell">
      <Topbar portalName="Case Workbench" userInitials="AK" />

      {/* Sidebar */}
      <nav className="sidebar">
        <div className="sidebar-section-label">Navigation</div>
        <SidebarLink icon="← " label="Back to Dashboard" to="/investigator" />
        <SidebarLink icon="📂" label="My Cases" to="/investigator" />
        <SidebarLink icon="🧠" label="Threat Intel" to="/investigator/threat-intel" />
        <SidebarLink icon="📄" label="Reports" to="/investigator/reports" />
        <div style={{ flex: 1 }} />
        <SidebarLink icon="🚪" label="Sign Out" to="/login" danger />
      </nav>

      <main className="main-content">
        {/* Case Header */}
        <div className="page-header">
          <div className="page-header-row">
            <div>
              <div className="breadcrumb">
                <span style={{ cursor: 'pointer', color: 'var(--primary)' }} onClick={() => navigate('/investigator')}>Dashboard</span>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">CT-2026-0112</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
                <h1 className="page-title" style={{ fontSize: '1.4rem' }}>Axis Bank Phishing Campaign</h1>
                <span className="badge danger">CRITICAL</span>
                <span className="badge warning">INVESTIGATING</span>
              </div>
              <p className="page-subtitle">18 correlated complaints · Assigned: Amit Kumar · SLA expires: 21 Jun 2026</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowTakedownModal(true)}>📤 Route Takedown</button>
              <button className="btn btn-primary" onClick={() => navigate('/investigator/reports')}>📄 Generate Report</button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {[
            { id: 'overview', label: '📋 Overview' },
            { id: 'evidence', label: '🗂️ Evidence Vault' },
            { id: 'graph', label: '🔗 Correlation Graph' },
            { id: 'crypto', label: '🪙 Crypto Forensics' },
            { id: 'takedowns', label: '📤 Takedowns' },
          ].map(t => (
            <button key={t.id} className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id as TabType)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="fade-in">
            <div className="grid-2-1">
              {/* Left: Timeline + Risk */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">📅 Investigation Timeline</div>
                  </div>
                  <div className="timeline">
                    {caseTimeline.map((e, i) => (
                      <div key={i} className="timeline-item">
                        <div className={`timeline-dot ${e.type}`}>{e.icon}</div>
                        <div className="timeline-content">
                          <div className="timeline-title">{e.title}</div>
                          <div className="timeline-meta">{e.meta}</div>
                          <div className="timeline-desc">{e.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Risk + IOC Summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div className="card-title" style={{ marginBottom: 16 }}>🎯 Threat Risk Score</div>
                  <div style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--danger)', lineHeight: 1 }}>97</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>out of 100</div>
                  <div className="badge danger" style={{ marginTop: 12 }}>CRITICAL RISK</div>
                  <div className="divider" />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}>
                    {[
                      { label: 'Domain Age', score: 3, note: '3 days old (NRD)' },
                      { label: 'SSL Certificate', score: 60, note: 'Let\'s Encrypt (Free)' },
                      { label: 'Phishing Feeds', score: 98, note: 'PhishTank: Confirmed' },
                      { label: 'Form Analysis', score: 95, note: 'Password field detected' },
                    ].map(s => (
                      <div key={s.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{s.label}</span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{s.note}</span>
                        </div>
                        <div className="progress-bar">
                          <div className={`progress-fill ${s.score >= 80 ? 'danger' : s.score >= 50 ? 'warning' : 'success'}`}
                            style={{ width: `${s.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <div className="card-title" style={{ marginBottom: 14 }}>🧩 Extracted IOCs</div>
                  {[
                    { type: 'DOMAIN', value: 'axisbank-secure-login.xyz', score: 97 },
                    { type: 'UPI', value: 'payment.refund@yesbank', score: 89 },
                    { type: 'IP', value: '103.21.90.41', score: 65 },
                    { type: 'WALLET', value: 'TXz2eKab...Wq82', score: 93 },
                  ].map(ioc => (
                    <div key={ioc.value} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span className="badge neutral" style={{ fontSize: '0.65rem' }}>{ioc.type}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-primary)' }}>{ioc.value}</span>
                      </div>
                      <span className={`badge ${ioc.score >= 80 ? 'danger' : 'warning'}`}>{ioc.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EVIDENCE VAULT TAB */}
        {activeTab === 'evidence' && (
          <div className="fade-in">
            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">🗂️ Evidence Files</div>
                  <button className="btn btn-secondary btn-sm">+ Upload</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {mockEvidence.map(ev => (
                    <div key={ev.id}
                      style={{
                        padding: '12px 14px',
                        background: selectedEvidence?.id === ev.id ? 'var(--primary-glow)' : 'var(--bg-elevated)',
                        border: `1px solid ${selectedEvidence?.id === ev.id ? 'var(--primary-border)' : 'var(--border)'}`,
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)',
                      }}
                      onClick={() => setSelectedEvidence(ev)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                          {ev.type === 'IMAGE' ? '🖼️' : ev.type === 'PDF' ? '📄' : '📝'} {ev.name}
                        </span>
                        <span className="badge neutral">{ev.size}</span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                        SHA-256: {ev.sha256}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        Uploaded by {ev.uploadedBy} · {ev.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evidence Detail Panel */}
              <div>
                {selectedEvidence ? (
                  <div className="card fade-in">
                    <div className="card-header">
                      <div className="card-title">🔍 Evidence Analysis</div>
                      <button className="btn btn-secondary btn-sm">⬇️ Export</button>
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>{selectedEvidence.name}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                      {[
                        { label: 'Evidence ID', value: selectedEvidence.id },
                        { label: 'File Type', value: selectedEvidence.type },
                        { label: 'File Size', value: selectedEvidence.size },
                        { label: 'Upload Date', value: selectedEvidence.date },
                        { label: 'Uploaded By', value: selectedEvidence.uploadedBy },
                      ].map(m => (
                        <div key={m.label}>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{m.label}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="divider" />
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>SHA-256 Hash</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-secondary)', padding: '8px 10px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', wordBreak: 'break-all' }}>
                        {selectedEvidence.sha256}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>🤖 OCR Extracted Text</div>
                      <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '12px 14px', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                        "{selectedEvidence.ocr}"
                      </div>
                    </div>
                    <div className="alert info" style={{ marginTop: 14 }}>
                      <span className="alert-icon">🔒</span>
                      <div>
                        <div className="alert-title" style={{ fontSize: '0.8rem' }}>Chain of Custody Active</div>
                        <div className="alert-body" style={{ fontSize: '0.75rem' }}>This access has been logged in the immutable audit trail.</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="card">
                    <div className="empty-state">
                      <div className="empty-state-icon">📂</div>
                      <div className="empty-state-title">Select an evidence file</div>
                      <div className="empty-state-desc">Click any evidence file to view its details, OCR text, and metadata.</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CORRELATION GRAPH TAB */}
        {activeTab === 'graph' && (
          <div className="fade-in">
            <div className="grid-1-2">
              <div className="card">
                <div className="card-title" style={{ marginBottom: 14 }}>🔍 Graph Legend</div>
                {[
                  { color: 'hsl(210,100%,56%)', label: 'Case Node' },
                  { color: 'hsl(0,84%,62%)', label: 'Domain / URL' },
                  { color: 'hsl(38,92%,56%)', label: 'UPI ID / Bank' },
                  { color: 'hsl(142,68%,48%)', label: 'Phone Number' },
                  { color: 'hsl(263,70%,60%)', label: 'Crypto Wallet' },
                  { color: 'hsl(195,85%,55%)', label: 'IP Address' },
                ].map(l => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 14, height: 14, borderRadius: '50%', background: l.color, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{l.label}</span>
                  </div>
                ))}
                <div className="divider" />
                <div className="card-title" style={{ marginBottom: 12 }}>📊 Cluster Stats</div>
                {[
                  { label: 'Total Nodes', value: '6' },
                  { label: 'Total Edges', value: '6' },
                  { label: 'Linked Complaints', value: '18' },
                  { label: 'Unique Victims', value: '15' },
                  { label: 'Confidence', value: '97%' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s.label}</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</span>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">🕸️ Entity Correlation Graph</div>
                  <span className="badge success">Live · Powered by Neo4j</span>
                </div>
                <div className="graph-canvas" style={{ height: 400, position: 'relative' }}>
                  {/* SVG Lines first (behind nodes) */}
                  <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}>
                    {GRAPH_EDGES.map(edge => {
                      const from = GRAPH_NODES.find(n => n.id === edge.from);
                      const to = GRAPH_NODES.find(n => n.id === edge.to);
                      if (!from || !to) return null;
                      return (
                        <line key={`${edge.from}-${edge.to}`}
                          x1={`${from.x}%`} y1={`${from.y}%`}
                          x2={`${to.x}%`} y2={`${to.y}%`}
                          stroke="hsla(215,30%,35%,0.5)" strokeWidth={1.5}
                          strokeDasharray={edge.from === 'case' ? 'none' : '4,4'}
                        />
                      );
                    })}
                  </svg>
                  {/* Nodes */}
                  {GRAPH_NODES.map(node => (
                    <div key={node.id}
                      className="node-viz"
                      style={{
                        left: `${node.x}%`, top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                        width: node.size, height: node.size,
                        background: node.color + '33',
                        border: `2px solid ${node.color}`,
                        '--node-glow': node.color + '44',
                        zIndex: 1,
                        flexDirection: 'column',
                        textAlign: 'center',
                        lineHeight: 1.1,
                        padding: 4,
                      } as React.CSSProperties}
                      title={node.label}
                    >
                      <span style={{ fontSize: '0.55rem', color: node.color, fontWeight: 700, whiteSpace: 'pre-wrap', textAlign: 'center' }}>
                        {node.label.split('\n')[0]}
                      </span>
                    </div>
                  ))}
                  <div style={{ position: 'absolute', bottom: 10, right: 10, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    Force-directed graph · Click nodes to explore
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CRYPTO FORENSICS TAB */}
        {activeTab === 'crypto' && (
          <div className="fade-in">
            <div className="alert warning" style={{ marginBottom: 20 }}>
              <span className="alert-icon">🪙</span>
              <div>
                <div className="alert-title">Fund Flow Trace — TRX Wallet TXz2eKab...Wq82</div>
                <div className="alert-body">14,200 USDT detected moving toward Binance deposit address. Exchange freeze request recommended immediately.</div>
              </div>
            </div>

            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-title" style={{ marginBottom: 20 }}>💸 Transaction Hop Analysis</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {CRYPTO_HOPS.map((hop, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                    <div style={{
                      flex: 1,
                      padding: '16px 18px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: i === 0 ? 'var(--radius-md) var(--radius-md) 0 0' : i === CRYPTO_HOPS.length - 1 ? '0 0 var(--radius-md) var(--radius-md)' : '0',
                      borderTop: i > 0 ? 'none' : '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 36, height: 36,
                          borderRadius: '50%',
                          background: hop.color + '22',
                          border: `2px solid ${hop.color}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0, fontSize: 16,
                        }}>
                          {hop.direction === '⚑' ? '🏦' : i === 0 ? '👤' : '🔄'}
                        </div>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 600 }}>{hop.addr}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3 }}>Hop {i + 1}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: hop.color, fontSize: '0.95rem' }}>{hop.amount}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3 }}>
                          {hop.direction === '⚑' ? '🔴 Freeze Recommended' : `${hop.direction} Forwarded`}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-title" style={{ marginBottom: 16 }}>⚡ Freeze Request Actions</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <button className="btn btn-danger" style={{ justifyContent: 'center' }}>
                  🔴 Generate Binance Freeze Request
                </button>
                <button className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                  📊 Download Transaction Report
                </button>
                <button className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                  🔗 Trace Next Hop
                </button>
                <button className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                  📤 Export to STIX 2.1
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAKEDOWNS TAB */}
        {activeTab === 'takedowns' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-primary)' }}>Abuse & Takedown Requests</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>Dispatched to registrars, banks, and CERT-In</div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => setShowTakedownModal(true)}>+ New Request</button>
            </div>
            <div className="card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Request ID</th>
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
                      <td><span className="mono" style={{ color: 'var(--primary)' }}>{t.target}</span></td>
                      <td style={{ color: 'var(--text-secondary)' }}>{t.authority}</td>
                      <td><span className="badge neutral">{t.type.replace('_', ' ')}</span></td>
                      <td>
                        <StatusBadge status={t.status} />
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{t.sent}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{t.acknowledged || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Takedown Modal */}
      {showTakedownModal && (
        <div className="modal-overlay" onClick={() => setShowTakedownModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">📤 Generate Takedown Request</div>
                <div className="modal-subtitle">This will prepare a legally-compliant abuse report for dispatch.</div>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowTakedownModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Target Entity</label>
              <select className="form-select">
                <option>axisbank-secure-login.xyz (DOMAIN)</option>
                <option>payment.refund@yesbank (UPI ID)</option>
                <option>103.21.90.41 (IP Address)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Authority / Recipient</label>
              <select className="form-select">
                <option>GoDaddy Abuse Desk</option>
                <option>CERT-In</option>
                <option>Yes Bank Fraud Desk</option>
                <option>Cloudflare Abuse</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Request Type</label>
              <select className="form-select">
                <option>DOMAIN_SUSPENSION</option>
                <option>VPA_FREEZE</option>
                <option>IP_REPORT</option>
                <option>HOSTING_TAKEDOWN</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notes / Justification</label>
              <textarea className="form-textarea" rows={3} placeholder="Cite case number, evidence IDs, and legal grounds..." />
            </div>
            <div className="alert warning">
              <span className="alert-icon">⚖️</span>
              <div>
                <div className="alert-title" style={{ fontSize: '0.82rem' }}>Lawful Action Only</div>
                <div className="alert-body" style={{ fontSize: '0.75rem' }}>This creates a formal request to the responsible third party. CyberTrace does not directly disable any external system.</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowTakedownModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowTakedownModal(false)}>🚀 Dispatch Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
