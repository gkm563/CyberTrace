import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, SidebarLink } from '../components/SharedComponents';
import { mockCases } from '../data/mockData';

const SECTIONS = ['Case Summary', 'Evidence Chain', 'IOC Table', 'Financial Trail', 'Conclusion'];

export default function ReportBuilder() {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState('CT-2026-0112');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [activeSection, setActiveSection] = useState('Case Summary');

  const selectedCaseData = mockCases.find(c => c.id === selectedCase);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2200);
  };

  return (
    <div className="app-shell">
      <Topbar portalName="Report Builder" userInitials="AK" />
      <nav className="sidebar">
        <div className="sidebar-section-label">Investigation</div>
        <SidebarLink icon="🏠" label="Dashboard" to="/investigator" />
        <SidebarLink icon="📂" label="My Cases" to="/investigator" />
        <SidebarLink icon="🧠" label="Threat Intel" to="/investigator/threat-intel" />
        <SidebarLink icon="📄" label="Reports" to="/investigator/reports" active />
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
                <span className="breadcrumb-current">Report Builder</span>
              </div>
              <h1 className="page-title">Court-Ready Report Builder</h1>
              <p className="page-subtitle">Generate hash-sealed, digitally signed investigation reports for legal proceedings</p>
            </div>
          </div>
        </div>

        <div className="grid-1-2">
          {/* Config Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <div className="card-title" style={{ marginBottom: 16 }}>⚙️ Report Configuration</div>
              <div className="form-group">
                <label className="form-label">Select Case</label>
                <select className="form-select" value={selectedCase} onChange={e => setSelectedCase(e.target.value)}>
                  {mockCases.map(c => (
                    <option key={c.id} value={c.id}>{c.id} — {c.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Report Type</label>
                <select className="form-select">
                  <option>Full Investigation Report (Court Bundle)</option>
                  <option>Preliminary Triage Report</option>
                  <option>Takedown Evidence Summary</option>
                  <option>Financial Forensics Report</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Export Format</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['PDF', 'DOCX', 'JSON (STIX)'].map(f => (
                    <button key={f} className={`btn btn-sm ${f === 'PDF' ? 'btn-primary' : 'btn-secondary'}`}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Investigator Signature</label>
                <input className="form-input" value="Amit Kumar, Lead Investigator" readOnly />
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '10px 0' }}>
                <input type="checkbox" id="worm" defaultChecked style={{ accentColor: 'var(--primary)' }} />
                <label htmlFor="worm" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Store copy in WORM Evidence Vault
                </label>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '4px 0 14px' }}>
                <input type="checkbox" id="sign" defaultChecked style={{ accentColor: 'var(--primary)' }} />
                <label htmlFor="sign" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Apply SHA-256 digital seal
                </label>
              </div>
              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleGenerate}
                disabled={generating}
              >
                {generating ? '⏳ Generating Report...' : '🤖 Generate AI-Assisted Report'}
              </button>
            </div>

            {/* AI Summary */}
            <div className="card">
              <div className="card-title" style={{ marginBottom: 12 }}>🧠 AI Investigation Assistant</div>
              <div className="alert info" style={{ marginBottom: 14 }}>
                <span>ℹ️</span>
                <div>
                  <div className="alert-body" style={{ fontSize: '0.78rem' }}>
                    AI outputs are advisory only. All content must be reviewed and approved by the lead investigator before inclusion in legal documents.
                  </div>
                </div>
              </div>
              <div style={{ padding: '14px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                <strong style={{ color: 'var(--primary)' }}>Case Summary (AI Draft):</strong><br /><br />
                Case CT-2026-0112 involves a coordinated phishing campaign impersonating Axis Bank. 18 victims reported credential theft via the domain "axisbank-secure-login.xyz" (registered 3 days prior to first report, hosted on AS13335). Stolen funds were routed through UPI VPA payment.refund@yesbank and converted to USDT at a TRC-20 address before being forwarded to a Binance deposit address. The cluster was identified through automated entity correlation across shared phone numbers and UPI IDs...
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>⚠️</span>
                <span>AI-generated draft · Human review required before signing</span>
              </div>
            </div>
          </div>

          {/* Report Preview */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">📋 Report Preview</div>
              {generated && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-success btn-sm" style={{ background: 'var(--success-glow)', color: 'var(--success)', border: '1px solid hsla(142,68%,48%,0.25)' }}>
                    ✅ Approve & Sign
                  </button>
                  <button className="btn btn-secondary btn-sm">⬇️ Download PDF</button>
                </div>
              )}
            </div>

            {!generated && !generating && (
              <div className="empty-state">
                <div className="empty-state-icon">📄</div>
                <div className="empty-state-title">No report generated yet</div>
                <div className="empty-state-desc">Configure the options on the left and click "Generate" to create a court-ready investigation report.</div>
              </div>
            )}

            {generating && (
              <div style={{ padding: '60px 0', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: 20 }}>⏳</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Generating Report...</div>
                {['Compiling case evidence...', 'Running AI summary...', 'Appending chain of custody...', 'Calculating document hash...'].map((step, i) => (
                  <div key={i} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', padding: '4px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--success)' }}>✓</span> {step}
                  </div>
                ))}
              </div>
            )}

            {generated && (
              <div className="fade-in" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {/* Report navigation */}
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 20 }}>
                  {SECTIONS.map(s => (
                    <button key={s} className={`btn btn-sm ${activeSection === s ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setActiveSection(s)}>
                      {s}
                    </button>
                  ))}
                </div>

                {/* Report paper */}
                <div style={{
                  background: 'hsl(0,0%,100%)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '32px',
                  color: '#1a1a2e',
                  fontFamily: 'Georgia, serif',
                }}>
                  <div style={{ textAlign: 'center', borderBottom: '2px solid #1a1a2e', paddingBottom: 16, marginBottom: 20 }}>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#555' }}>AMROHA POLICE — CYBER CRIME CELL</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 6 }}>CYBERCRIME INVESTIGATION REPORT</div>
                    <div style={{ fontSize: '0.8rem', color: '#666', marginTop: 4 }}>Case No: CT-2026-0112 · Classification: CONFIDENTIAL</div>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                      <tbody>
                        {[
                          ['Report Number', 'RPT-2026-0112-001'],
                          ['Case Title', selectedCaseData?.title ?? ''],
                          ['Fraud Category', 'Phishing / Brand Impersonation'],
                          ['Investigating Officer', 'Amit Kumar, Lead Investigator'],
                          ['Date Generated', new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })],
                          ['Document Hash (SHA-256)', '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c...'],
                        ].map(([k, v]) => (
                          <tr key={k as string}>
                            <td style={{ padding: '6px 0', fontWeight: 700, width: '35%', verticalAlign: 'top' }}>{k as string}</td>
                            <td style={{ padding: '6px 8px', color: '#333' }}>{v as string}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={{ borderTop: '1px solid #ccc', paddingTop: 16 }}>
                    <div style={{ fontWeight: 700, marginBottom: 8, fontSize: '0.9rem' }}>1. Case Summary</div>
                    <p style={{ fontSize: '0.82rem', lineHeight: 1.8, color: '#333' }}>
                      This report presents the findings of a cybercrime investigation concerning a coordinated phishing campaign targeting Axis Bank customers. A total of <strong>18 complaints</strong> were received and correlated via the CyberTrace Investigation Platform. The perpetrators registered a typosquatted domain (axisbank-secure-login.xyz) three days before the first report and deployed a credential-harvesting interface visually identical to the Axis Bank net-banking portal. Stolen credentials were subsequently used to authorize fraudulent UPI transfers totalling an estimated <strong>₹8.4 Lakhs</strong>...
                    </p>
                  </div>
                  <div style={{ marginTop: 24, textAlign: 'center', fontSize: '0.7rem', color: '#888', borderTop: '1px solid #ccc', paddingTop: 12 }}>
                    This document is digitally sealed. SHA-256: 2cf24dba...9824 · Any modification invalidates this seal.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
