import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'credentials' | 'mfa'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [portal, setPortal] = useState<'investigator' | 'admin'>('investigator');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('mfa');
    }, 1200);
  };

  const handleMFA = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(portal === 'admin' ? '/admin' : '/investigator');
    }, 1000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--bg-base)',
    }}>
      {/* Left Brand Panel */}
      <div style={{
        width: '45%',
        background: 'linear-gradient(135deg, hsl(222,47%,8%) 0%, hsl(222,47%,4%) 100%)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 48px',
        gap: 40,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative glow */}
        <div style={{
          position: 'absolute', top: -100, left: -100,
          width: 400, height: 400,
          background: 'radial-gradient(circle, hsla(210,100%,56%,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, right: -60,
          width: 300, height: 300,
          background: 'radial-gradient(circle, hsla(263,70%,60%,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{
            width: 80, height: 80,
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            borderRadius: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            fontSize: 36,
            boxShadow: '0 0 40px var(--primary-glow)',
          }}>🛡️</div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
          }}>CyberTrace</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: 8, fontStyle: 'italic' }}>
            Analyze. Correlate. Investigate.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', zIndex: 1 }}>
          {[
            { icon: '🔒', title: 'Zero-Trust Architecture', desc: 'MFA mandatory for all users' },
            { icon: '🔗', title: 'Chain-of-Custody Vault', desc: 'SHA-256 sealed evidence storage' },
            { icon: '🧠', title: 'AI-Powered Correlation', desc: 'Auto-links related fraud cases' },
          ].map(f => (
            <div key={f.title} style={{
              display: 'flex', alignItems: 'flex-start', gap: 12,
              padding: '12px 16px',
              background: 'hsla(222,40%,12%,0.6)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
            }}>
              <span style={{ fontSize: 20 }}>{f.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{f.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.72rem', zIndex: 1 }}>
          🔐 Official use only — Amroha Police, Cyber Cell<br />
          Unauthorized access is a criminal offence.
        </div>
      </div>

      {/* Right Login Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
      }}>
        <div style={{ width: '100%', maxWidth: 440 }} className="fade-in">

          {step === 'credentials' ? (
            <>
              <div style={{ marginBottom: 32 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
                  Welcome Back
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
                  Sign in to access your investigation portal.
                </p>
              </div>

              {/* Portal Selector */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'var(--bg-elevated)', padding: 4, borderRadius: 'var(--radius-md)' }}>
                {(['investigator', 'admin'] as const).map(p => (
                  <button
                    key={p}
                    className={`tab-btn ${portal === p ? 'active' : ''}`}
                    style={{ flex: 1 }}
                    onClick={() => setPortal(p)}
                  >
                    {p === 'investigator' ? '🔍 Investigator' : '⚙️ Admin'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label">Work Email</label>
                  <input
                    className="form-input"
                    type="email"
                    placeholder="amit.kumar@police.gov.in"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input
                    className="form-input"
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="alert info" style={{ marginBottom: 20 }}>
                  <span className="alert-icon">💡</span>
                  <div>
                    <div className="alert-title">Demo Mode</div>
                    <div className="alert-body">Enter any email & password to proceed to MFA step.</div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full btn-lg"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {loading ? '⏳ Verifying...' : '→ Continue to MFA'}
                </button>
              </form>

              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Not an officer? </span>
                <a href="/" style={{ fontSize: '0.82rem' }}>File a complaint as a citizen →</a>
              </div>
            </>
          ) : (
            <>
              <div style={{ marginBottom: 32 }}>
                <div style={{
                  width: 56, height: 56,
                  background: 'var(--primary-glow)',
                  border: '2px solid var(--primary)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  marginBottom: 20,
                }}>🔐</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
                  Two-Factor Auth
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
                  Enter the 6-digit code from your Authenticator app.
                </p>
              </div>

              <form onSubmit={handleMFA}>
                <div className="form-group">
                  <label className="form-label">TOTP Code</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="6-digit code"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    maxLength={6}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', letterSpacing: '0.2em', textAlign: 'center' }}
                    required
                  />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    (Demo: enter any 6 digits)
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {loading ? '⏳ Authenticating...' : '🛡️ Verify & Access Portal'}
                </button>
              </form>

              <button
                className="btn btn-ghost"
                style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
                onClick={() => setStep('credentials')}
              >
                ← Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
