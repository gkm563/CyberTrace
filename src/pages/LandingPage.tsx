import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { icon: '🔍', title: 'Intelligent URL Analysis', desc: 'Multi-source reputation scoring, redirect chain tracing, WHOIS & SSL forensics — all in under 5 seconds.' },
  { icon: '🧠', title: 'Complaint Correlation', desc: 'Graph-based AI auto-links UPI IDs, domains, wallets and phone numbers across thousands of complaints.' },
  { icon: '🔐', title: 'Secure Evidence Vault', desc: 'SHA-256 sealed, WORM-locked, EXIF-tagged evidence with full chain-of-custody for court submissions.' },
];

const STATS = [
  { value: '2.4L+', label: 'Complaints Analyzed' },
  { value: '18K+', label: 'Domains Flagged' },
  { value: '98.4%', label: 'Correlation Accuracy' },
  { value: '72h', label: 'Avg Resolution Time' },
];

const ALERTS = [
  { icon: '⚠️', type: 'HIGH RISK', title: 'New Phishing Campaign Active', desc: 'hdfc-offers-today.in is targeting HDFC customers with a credential harvest page. 12 new reports today.', time: '10 min ago' },
  { icon: '🟠', type: 'MEDIUM', title: 'WhatsApp Job Scam Surge', desc: 'Work-from-home job offers linked to UPI payment.refund@yesbank show 7x spike this week.', time: '2 hours ago' },
  { icon: '🪙', type: 'HIGH RISK', title: 'Crypto Wallet Flagged', desc: 'TRX wallet TXz2eKab... linked to ₹8L in victim transfers. Funds partially moved to Binance.', time: '6 hours ago' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-hero">
      {/* NAV */}
      <nav className="landing-nav">
        <div className="topbar-brand">
          <div className="brand-logo">CT</div>
          <div>
            <div className="brand-name">CyberTrace</div>
            <div className="brand-tag">Cyber Investigations Platform</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/track')}>Track Complaint</button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/login')}>Officer Login</button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/report')}>Report a Scam →</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-tag">
          🛡️ Powered by Amroha Police — Cyber Cell
        </div>
        <h1 className="hero-title">
          <span className="brand">CyberTrace</span>
          <span className="tagline-words">Analyze. Correlate. Investigate.</span>
        </h1>
        <p className="hero-description">
          India's first unified cybercrime investigation and threat intelligence platform. File a report, track its progress, and let our AI automatically correlate it to active fraud campaigns.
        </p>
        <div className="hero-cta-row">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/report')}>
            📋 File a Cyber Crime Report
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/track')}>
            🔎 Track My Complaint
          </button>
        </div>

        {/* Feature cards */}
        <div className="hero-feature-grid">
          {FEATURES.map(f => (
            <div key={f.title} className="hero-feature-card">
              <div className="icon">{f.icon}</div>
              <div className="ftitle">{f.title}</div>
              <div className="fdesc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 0,
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '28px 48px',
      }}>
        {STATS.map((s, i) => (
          <div key={s.label} style={{
            textAlign: 'center',
            padding: '0 24px',
            borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 800,
              color: 'var(--primary)',
              letterSpacing: '-0.04em',
            }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* THREAT BULLETINS */}
      <section style={{ padding: '48px', background: 'var(--bg-base)' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
                🚨 Active Threat Bulletins
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>
                Current scam campaigns affecting citizens in your region
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/login')}>View All →</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {ALERTS.map(a => (
              <div key={a.title} style={{
                display: 'flex',
                gap: 16,
                padding: '18px 20px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                transition: 'all var(--transition-base)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-light)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div style={{ fontSize: '1.6rem', lineHeight: 1 }}>{a.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span className={`badge ${a.type.includes('HIGH') ? 'danger' : 'warning'}`}>{a.type}</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{a.title}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{a.desc}</p>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '48px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: 8 }}>
            How CyberTrace Works
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 36 }}>
            From your complaint to an active court-ready investigation in minutes
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { step: '01', icon: '📋', title: 'You Report', desc: 'File a structured complaint with evidence in under 5 minutes.' },
              { step: '02', icon: '🤖', title: 'AI Enriches', desc: 'Our engine auto-extracts IOCs and scores the risk.' },
              { step: '03', icon: '🔗', title: 'System Correlates', desc: 'Graph AI links your report to active fraud campaigns.' },
              { step: '04', icon: '⚖️', title: 'Action Taken', desc: 'Investigators dispatch legal takedown and freeze requests.' },
            ].map(s => (
              <div key={s.step} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '20px 16px',
                textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--primary)', fontWeight: 700, marginBottom: 10, letterSpacing: '0.1em' }}>STEP {s.step}</div>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '60px 48px',
        background: 'linear-gradient(135deg, var(--bg-base), var(--bg-surface))',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
      }}>
        <div className="hero-tag" style={{ display: 'inline-flex', margin: '0 auto 20px' }}>🚨 Time matters in fraud cases</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginBottom: 12 }}>
          Were you scammed online?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: 28 }}>
          The sooner you report, the faster funds can be frozen and criminals traced.
        </p>
        <button className="btn btn-primary btn-lg pulse" onClick={() => navigate('/report')}>
          📋 File a Report Now
        </button>
        <div style={{ marginTop: 20, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Secure · Confidential · Legally admissible
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '24px 48px',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
      }}>
        <div>© 2026 CyberTrace · Amroha Police, Cyber Cell. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href="#" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'var(--text-muted)' }}>Legal Disclaimer</a>
          <a href="#" style={{ color: 'var(--text-muted)' }}>Helpline: 1930</a>
        </div>
      </footer>
    </div>
  );
}
