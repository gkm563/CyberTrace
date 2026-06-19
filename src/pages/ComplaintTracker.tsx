import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DEMO_COMPLAINTS = [
  { id: 'CMP-78291', status: 'UNDER_INVESTIGATION', type: 'UPI Fraud', date: '2026-06-18', updates: [
    { date: '18 Jun 09:12', label: 'Complaint Received', detail: 'Your report has been received and assigned complaint number CMP-78291.', type: 'success' },
    { date: '18 Jun 09:18', label: 'AI Triage Complete', detail: 'Automated enrichment extracted: Suspect UPI payment.refund@yesbank — Risk score: 88/100.', type: 'primary' },
    { date: '18 Jun 11:30', label: 'Under Investigation', detail: 'Assigned to Lead Investigator Amit Kumar. Case cluster identified with 6 linked complaints.', type: 'warning' },
  ]},
  { id: 'CMP-78220', status: 'RESOLVED', type: 'Phishing', date: '2026-06-10', updates: [
    { date: '10 Jun 14:00', label: 'Complaint Received', detail: 'Your report has been received.', type: 'success' },
    { date: '11 Jun 10:00', label: 'Domain Flagged', detail: 'Phishing domain confirmed by multiple threat feeds.', type: 'warning' },
    { date: '13 Jun 09:00', label: 'Takedown Initiated', detail: 'Abuse report dispatched to registrar. Takedown request acknowledged.', type: 'primary' },
    { date: '14 Jun 17:00', label: 'Domain Suspended', detail: 'Registrar has suspended the phishing domain. Case marked resolved.', type: 'success' },
  ]},
];

const statusVariant: Record<string, string> = {
  UNDER_INVESTIGATION: 'warning',
  RESOLVED: 'success',
  NEW: 'neutral',
  TRIAGED: 'primary',
};

export default function ComplaintTracker() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<typeof DEMO_COMPLAINTS[0] | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    const result = DEMO_COMPLAINTS.find(c => c.id.toLowerCase() === query.trim().toLowerCase());
    if (result) { setFound(result); setNotFound(false); }
    else { setFound(null); setNotFound(true); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
      <nav className="landing-nav">
        <div className="topbar-brand">
          <div className="brand-logo">CT</div>
          <div><div className="brand-name">CyberTrace</div><div className="brand-tag">Complaint Tracker</div></div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/report')}>File New Report</button>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')}>← Home</button>
        </div>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: 640 }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔎</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
              Track Your Complaint
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
              Enter your Complaint ID to check the latest investigation status.
            </p>
          </div>

          {/* Search */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            <input
              className="form-input"
              style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: '1rem', letterSpacing: '0.05em' }}
              placeholder="e.g., CMP-78291"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary" onClick={handleSearch}>Search →</button>
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 28 }}>
            Demo: try <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>CMP-78291</code> or <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>CMP-78220</code>
          </div>

          {notFound && (
            <div className="alert danger">
              <span className="alert-icon">❌</span>
              <div>
                <div className="alert-title">Complaint Not Found</div>
                <div className="alert-body">No complaint found with ID "{query}". Please check the ID and try again, or file a new complaint.</div>
              </div>
            </div>
          )}

          {found && (
            <div className="fade-in">
              {/* Summary Card */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: 700, fontSize: '1.1rem' }}>{found.id}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: 4 }}>Filed: {found.date}</div>
                  </div>
                  <span className={`badge ${statusVariant[found.status] ?? 'neutral'}`} style={{ fontSize: '0.85rem', padding: '5px 12px' }}>
                    {found.status.replace('_', ' ')}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Fraud Type</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: 4 }}>{found.type}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Updates</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: 4 }}>{found.updates.length} activity logs</div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="card">
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>
                  📋 Investigation Timeline
                </div>
                <div className="timeline">
                  {found.updates.map((u, i) => (
                    <div key={i} className="timeline-item">
                      <div className={`timeline-dot ${u.type}`}>
                        {u.type === 'success' ? '✓' : u.type === 'warning' ? '!' : '→'}
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title">{u.label}</div>
                        <div className="timeline-meta">{u.date}</div>
                        <div className="timeline-desc">{u.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notice */}
              <div className="alert info" style={{ marginTop: 16 }}>
                <span className="alert-icon">💬</span>
                <div>
                  <div className="alert-title">Need to add more evidence?</div>
                  <div className="alert-body">Call the Cyber Cell helpline at <strong>1930</strong> and quote your Complaint ID. Our officers are available 24/7.</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
