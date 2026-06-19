import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SCAM_TYPES = [
  { id: 'phishing', icon: '🎣', label: 'Phishing / Fake Website', desc: 'Fake bank/govt site stealing credentials' },
  { id: 'upi', icon: '💳', label: 'UPI / Bank Fraud', desc: 'Unauthorized UPI transfer or payment' },
  { id: 'job', icon: '💼', label: 'Job Offer Scam', desc: 'Fake job/internship asking for fees' },
  { id: 'investment', icon: '📈', label: 'Investment Fraud', desc: 'Fake IPO/crypto/trading platforms' },
  { id: 'romance', icon: '💔', label: 'Romance Scam', desc: 'Online relationship used to extract money' },
  { id: 'vishing', icon: '📞', label: 'Vishing / Call Fraud', desc: 'Phone call impersonating bank/govt officer' },
  { id: 'crypto', icon: '🪙', label: 'Crypto Fraud', desc: 'Fake cryptocurrency platform or wallet theft' },
  { id: 'social', icon: '📱', label: 'Social Media Scam', desc: 'Fake accounts/messages on WhatsApp, Telegram' },
];

const STEPS = ['Verification', 'Scam Type', 'Incident Details', 'Evidence Upload', 'Review & Submit'];

function generateId() {
  return `CMP-${Math.floor(70000 + Math.random() * 20000)}`;
}

function generateHash() {
  const chars = '0123456789abcdef';
  return Array.from({ length: 64 }, () => chars[Math.floor(Math.random() * 16)]).join('');
}

export default function ComplaintWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [scamType, setScamType] = useState('');
  const [form, setForm] = useState({
    victimName: '',
    incidentDate: '',
    amount: '',
    narrative: '',
    suspectPhone: '',
    suspectUPI: '',
    suspectURL: '',
    suspectWallet: '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [complaintId] = useState(generateId());
  const [fileHash] = useState(generateHash());
  const [submitting, setSubmitting] = useState(false);

  const handleSendOTP = () => {
    if (phone.length >= 10) setOtpSent(true);
  };

  const handleVerify = () => {
    if (otp.length === 6) setStep(1);
  };

  const handleDropFiles = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...dropped]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1800);
  };

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
        <nav className="landing-nav">
          <div className="topbar-brand">
            <div className="brand-logo">CT</div>
            <div><div className="brand-name">CyberTrace</div><div className="brand-tag">Citizen Portal</div></div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')}>← Home</button>
        </nav>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div className="receipt-card fade-in" style={{ maxWidth: 540, width: '100%' }}>
            <div className="receipt-icon">✅</div>
            <div className="receipt-title">Report Submitted Successfully</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '8px 0 16px', lineHeight: 1.6 }}>
              Your complaint has been received and is being processed. Save your complaint ID below.
            </div>
            <div className="receipt-id">{complaintId}</div>
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>📁 Evidence Fingerprint (SHA-256):</div>
              <div className="receipt-hash">{fileHash}</div>
            </div>
            <div className="alert success" style={{ marginTop: 20, textAlign: 'left' }}>
              <span className="alert-icon">🔒</span>
              <div>
                <div className="alert-title">Chain of Custody Established</div>
                <div className="alert-body">Your evidence has been cryptographically sealed and stored in our WORM vault. This reference hash can be cited in court proceedings.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={() => navigate('/track')}>📍 Track My Complaint</button>
              <button className="btn btn-secondary" onClick={() => navigate('/')}>← Back to Home</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
      <nav className="landing-nav">
        <div className="topbar-brand">
          <div className="brand-logo">CT</div>
          <div><div className="brand-name">CyberTrace</div><div className="brand-tag">Citizen Portal</div></div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')}>← Home</button>
      </nav>

      <div style={{ flex: 1, padding: '40px 24px' }}>
        <div className="wizard-container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
              Report a Cyber Crime
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>
              Secure, confidential, and submitted directly to the Cyber Cell.
            </p>
          </div>

          {/* Wizard Steps */}
          <div className="wizard-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`wizard-step ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                <div className="step-circle">
                  {i < step ? '✓' : i + 1}
                </div>
                <div className="step-label">{s}</div>
              </div>
            ))}
          </div>

          <div className="wizard-form fade-in">
            {/* STEP 0: Verification */}
            {step === 0 && (
              <>
                <div className="wizard-form-title">📱 Verify Your Mobile Number</div>
                <div className="wizard-form-subtitle">We'll send a one-time password to confirm your identity.</div>
                <div className="form-group">
                  <label className="form-label">Mobile Number</label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <input className="form-input" type="tel" placeholder="+91 98765 43210"
                      value={phone} onChange={e => setPhone(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <button className="btn btn-primary" onClick={handleSendOTP} disabled={phone.length < 10}>
                      {otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  </div>
                </div>
                {otpSent && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Enter OTP</label>
                      <input className="form-input" type="text" placeholder="6-digit OTP"
                        value={otp} onChange={e => setOtp(e.target.value)}
                        maxLength={6}
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', letterSpacing: '0.15em', textAlign: 'center' }}
                      />
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Demo: enter any 6 digits</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                      <button className="btn btn-primary" onClick={handleVerify} disabled={otp.length < 6}>
                        Verify & Continue →
                      </button>
                    </div>
                  </>
                )}
              </>
            )}

            {/* STEP 1: Scam Type */}
            {step === 1 && (
              <>
                <div className="wizard-form-title">🎯 What type of scam occurred?</div>
                <div className="wizard-form-subtitle">Select the category that best describes your situation.</div>
                <div className="scam-type-grid">
                  {SCAM_TYPES.map(t => (
                    <div key={t.id}
                      className={`scam-type-card ${scamType === t.id ? 'selected' : ''}`}
                      onClick={() => setScamType(t.id)}
                    >
                      <span className="icon">{t.icon}</span>
                      <div>
                        <div className="label">{t.label}</div>
                        <div className="desc">{t.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
                  <button className="btn btn-primary" onClick={() => setStep(2)} disabled={!scamType}>Next →</button>
                </div>
              </>
            )}

            {/* STEP 2: Incident Details */}
            {step === 2 && (
              <>
                <div className="wizard-form-title">📝 Incident Details</div>
                <div className="wizard-form-subtitle">Tell us what happened. All information is kept strictly confidential.</div>
                <div className="form-group">
                  <label className="form-label">Your Full Name</label>
                  <input className="form-input" placeholder="As per Aadhaar" value={form.victimName}
                    onChange={e => setForm(f => ({ ...f, victimName: e.target.value }))} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Incident Date</label>
                    <input className="form-input" type="date" value={form.incidentDate}
                      onChange={e => setForm(f => ({ ...f, incidentDate: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Amount Lost (₹)</label>
                    <input className="form-input" type="number" placeholder="e.g., 45000" value={form.amount}
                      onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Describe what happened</label>
                  <textarea className="form-textarea" rows={4} placeholder="Please describe in detail how the fraud occurred..." value={form.narrative}
                    onChange={e => setForm(f => ({ ...f, narrative: e.target.value }))} />
                </div>
                <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '14px 16px', marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: 12 }}>🎯 Suspect Identifiers (provide any you know)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Suspect Phone</label>
                      <input className="form-input" placeholder="+91 XXXXXX XXXX" value={form.suspectPhone}
                        onChange={e => setForm(f => ({ ...f, suspectPhone: e.target.value }))} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Suspect UPI ID</label>
                      <input className="form-input" placeholder="name@bank" value={form.suspectUPI}
                        onChange={e => setForm(f => ({ ...f, suspectUPI: e.target.value }))} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Suspect Website URL</label>
                      <input className="form-input" placeholder="https://..." value={form.suspectURL}
                        onChange={e => setForm(f => ({ ...f, suspectURL: e.target.value }))} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Crypto Wallet Address</label>
                      <input className="form-input" placeholder="BTC/ETH/TRX address" value={form.suspectWallet}
                        onChange={e => setForm(f => ({ ...f, suspectWallet: e.target.value }))} />
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn btn-primary" onClick={() => setStep(3)}>Next →</button>
                </div>
              </>
            )}

            {/* STEP 3: Evidence Upload */}
            {step === 3 && (
              <>
                <div className="wizard-form-title">📎 Upload Evidence</div>
                <div className="wizard-form-subtitle">Screenshots, chat exports, PDFs. Files are encrypted and hash-sealed automatically.</div>
                <div
                  className={`drop-zone ${dragging ? 'active' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDropFiles}
                  onClick={() => document.getElementById('fileInput')?.click()}
                >
                  <div className="drop-zone-icon">📁</div>
                  <div className="drop-zone-text">Drag & drop files here, or click to browse</div>
                  <div className="drop-zone-hint">PNG, JPG, PDF, TXT, EML, MSG · Max 50MB per file</div>
                  <input id="fileInput" type="file" multiple accept="image/*,.pdf,.txt,.eml,.msg"
                    style={{ display: 'none' }} onChange={handleFileChange} />
                </div>

                {files.length > 0 && (
                  <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {files.map((f, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 14px',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)',
                      }}>
                        <span>📄</span>
                        <span style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{f.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{(f.size / 1024).toFixed(0)} KB</span>
                        <span className="badge success">Queued</span>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setFiles(files.filter((_, j) => j !== i))}>✕</button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="alert info" style={{ marginTop: 16 }}>
                  <span className="alert-icon">🔒</span>
                  <div>
                    <div className="alert-title">Encrypted Evidence Vault</div>
                    <div className="alert-body">All uploaded files are AES-256 encrypted, SHA-256 fingerprinted, and stored in Write-Once storage. Only assigned investigators can access them.</div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn btn-primary" onClick={() => setStep(4)}>Review Report →</button>
                </div>
              </>
            )}

            {/* STEP 4: Review & Submit */}
            {step === 4 && (
              <>
                <div className="wizard-form-title">✅ Review Your Report</div>
                <div className="wizard-form-subtitle">Please confirm the details below before submitting.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: 'Phone', value: phone },
                    { label: 'Scam Type', value: SCAM_TYPES.find(t => t.id === scamType)?.label ?? scamType },
                    { label: 'Name', value: form.victimName || '—' },
                    { label: 'Incident Date', value: form.incidentDate || '—' },
                    { label: 'Amount Lost', value: form.amount ? `₹${form.amount}` : '—' },
                    { label: 'Suspect Phone', value: form.suspectPhone || '—' },
                    { label: 'Suspect UPI', value: form.suspectUPI || '—' },
                    { label: 'Suspect URL', value: form.suspectURL || '—' },
                    { label: 'Evidence Files', value: `${files.length} file(s) attached` },
                  ].map(row => (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>{row.label}</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontFamily: row.label.includes('UPI') || row.label.includes('URL') ? 'var(--font-mono)' : 'inherit' }}>{row.value}</span>
                    </div>
                  ))}
                  {form.narrative && (
                    <div style={{ padding: '10px 0' }}>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>Incident Description</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{form.narrative}</div>
                    </div>
                  )}
                </div>
                <div className="alert warning" style={{ marginTop: 16 }}>
                  <span className="alert-icon">⚖️</span>
                  <div>
                    <div className="alert-title">Legal Declaration</div>
                    <div className="alert-body">By submitting, I declare that the information provided is true and accurate to the best of my knowledge. Filing a false report is a punishable offence.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(3)}>← Back</button>
                  <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={submitting}>
                    {submitting ? '⏳ Submitting...' : '🚀 Submit Report'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
