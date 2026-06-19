// Mock data for CyberTrace — realistic cybercrime intelligence datasets

export const mockCases = [
  { id: 'CT-2026-0112', title: 'Axis Bank Phishing Campaign', status: 'UNDER_INVESTIGATION', priority: 'CRITICAL', assignee: 'Amit Kumar', complaints: 18, created: '2026-06-14', sla: '2026-06-21', fraudType: 'Phishing' },
  { id: 'CT-2026-0089', title: 'WhatsApp Job Offer Scam — Gurgaon', status: 'TRIAGED', priority: 'HIGH', assignee: 'Priya Singh', complaints: 7, created: '2026-06-16', sla: '2026-06-23', fraudType: 'Job Scam' },
  { id: 'CT-2026-0063', title: 'Fake IPO Investment Portal', status: 'NEW', priority: 'HIGH', assignee: 'Unassigned', complaints: 31, created: '2026-06-17', sla: '2026-06-24', fraudType: 'Investment Fraud' },
  { id: 'CT-2026-0051', title: 'UPI Mass Fraud — Duplicate VPA', status: 'RESOLVED', priority: 'MEDIUM', assignee: 'Rahul Mehta', complaints: 5, created: '2026-06-10', sla: '2026-06-17', fraudType: 'UPI Fraud' },
  { id: 'CT-2026-0044', title: 'HDFC Typosquatting Domain Cluster', status: 'ESC_TO_REGISTRAR', priority: 'HIGH', assignee: 'Amit Kumar', complaints: 22, created: '2026-06-09', sla: '2026-06-16', fraudType: 'Typosquatting' },
  { id: 'CT-2026-0039', title: 'Deepfake Video Investment Fraud', status: 'UNDER_INVESTIGATION', priority: 'CRITICAL', assignee: 'Sneha Iyer', complaints: 14, created: '2026-06-08', sla: '2026-06-15', fraudType: 'Deepfake' },
];

export const mockComplaints = [
  { id: 'CMP-78291', name: 'Ranjit Sharma', phone: '+91 98765 43210', fraudType: 'UPI Fraud', amount: '₹45,000', date: '2026-06-18', status: 'TRIAGED', riskScore: 88 },
  { id: 'CMP-78290', name: 'Anita Verma', phone: '+91 87654 32109', fraudType: 'Phishing', amount: '₹12,500', date: '2026-06-18', status: 'NEW', riskScore: 72 },
  { id: 'CMP-78289', name: 'Mohammed Khan', phone: '+91 76543 21098', fraudType: 'Job Scam', amount: '₹8,200', date: '2026-06-17', status: 'NEW', riskScore: 65 },
  { id: 'CMP-78285', name: 'Sunita Patil', phone: '+91 65432 10987', fraudType: 'Investment Fraud', amount: '₹2,80,000', date: '2026-06-17', status: 'UNDER_INVESTIGATION', riskScore: 95 },
  { id: 'CMP-78280', name: 'Deepak Rao', phone: '+91 54321 09876', fraudType: 'Vishing', amount: '₹18,000', date: '2026-06-16', status: 'RESOLVED', riskScore: 45 },
];

export const mockIOCs = [
  { id: 'IOC-3891', type: 'DOMAIN', value: 'axisbank-secure-login.xyz', severity: 'CRITICAL', confidence: 97, source: 'Internal/PhishTank', firstSeen: '2026-06-12', linkedCases: 3 },
  { id: 'IOC-3890', type: 'UPI_ID', value: 'payment.refund@yesbank', severity: 'HIGH', confidence: 89, source: 'Internal Correlation', firstSeen: '2026-06-14', linkedCases: 7 },
  { id: 'IOC-3887', type: 'PHONE', value: '+91 80900 11234', severity: 'HIGH', confidence: 78, source: 'Citizen Reports', firstSeen: '2026-06-10', linkedCases: 5 },
  { id: 'IOC-3885', type: 'WALLET', value: 'TXz2eKab1mQ8uG3Wq82...', severity: 'CRITICAL', confidence: 93, source: 'Blockchain Analytics', firstSeen: '2026-06-09', linkedCases: 4 },
  { id: 'IOC-3883', type: 'IP', value: '103.21.90.41', severity: 'MEDIUM', confidence: 65, source: 'AbuseIPDB', firstSeen: '2026-06-08', linkedCases: 2 },
  { id: 'IOC-3880', type: 'DOMAIN', value: 'hdfc-offers-today.in', severity: 'HIGH', confidence: 85, source: 'crt.sh Monitor', firstSeen: '2026-06-07', linkedCases: 8 },
  { id: 'IOC-3877', type: 'URL', value: 'http://bit.ly/3scam-link', severity: 'MEDIUM', confidence: 71, source: 'VirusTotal', firstSeen: '2026-06-06', linkedCases: 1 },
];

export const mockUsers = [
  { id: 'USR-001', name: 'Amit Kumar', email: 'amit.kumar@police.gov.in', role: 'LEAD_INVESTIGATOR', department: 'Cyber Cell Delhi', status: 'ACTIVE', lastLogin: '2026-06-19 09:32', mfa: true },
  { id: 'USR-002', name: 'Priya Singh', email: 'priya.singh@police.gov.in', role: 'INVESTIGATOR', department: 'Cyber Cell UP', status: 'ACTIVE', lastLogin: '2026-06-19 08:15', mfa: true },
  { id: 'USR-003', name: 'Rahul Mehta', email: 'rahul.mehta@police.gov.in', role: 'ANALYST', department: 'Threat Intel Unit', status: 'ACTIVE', lastLogin: '2026-06-18 17:45', mfa: false },
  { id: 'USR-004', name: 'Sneha Iyer', email: 'sneha.iyer@police.gov.in', role: 'INVESTIGATOR', department: 'Cyber Cell Karnataka', status: 'ACTIVE', lastLogin: '2026-06-19 10:00', mfa: true },
  { id: 'USR-005', name: 'Rajesh Patel', email: 'r.patel@police.gov.in', role: 'ADMIN', department: 'IT Security', status: 'ACTIVE', lastLogin: '2026-06-19 09:00', mfa: true },
];

export const mockAuditLogs = [
  { id: 'ALG-9001', user: 'Amit Kumar', action: 'EVIDENCE_EXPORTED', module: 'EvidenceVault', detail: 'Exported bundle for case CT-2026-0112', ip: '10.0.1.42', time: '2026-06-19 10:18', risk: 'LOW' },
  { id: 'ALG-9000', user: 'Priya Singh', action: 'CASE_UPDATED', module: 'CaseManager', detail: 'Status changed NEW→TRIAGED for CT-2026-0089', ip: '10.0.1.58', time: '2026-06-19 09:55', risk: 'LOW' },
  { id: 'ALG-8999', user: 'Unknown', action: 'LOGIN_FAILED_MFA', module: 'Auth', detail: 'MFA failed 3 times. Session locked.', ip: '103.21.90.41', time: '2026-06-19 09:44', risk: 'HIGH' },
  { id: 'ALG-8998', user: 'Rajesh Patel', action: 'USER_ROLE_MODIFIED', module: 'AdminPanel', detail: 'Role changed for USR-003 to ANALYST', ip: '10.0.0.5', time: '2026-06-19 09:30', risk: 'MEDIUM' },
  { id: 'ALG-8997', user: 'Rahul Mehta', action: 'IOC_SEARCH', module: 'ThreatIntel', detail: 'Searched for "axisbank-secure-login.xyz"', ip: '10.0.1.71', time: '2026-06-19 09:12', risk: 'LOW' },
  { id: 'ALG-8996', user: 'Sneha Iyer', action: 'EVIDENCE_ACCESSED', module: 'EvidenceVault', detail: 'Opened Evidence EVD-4412 (screenshot_scam)', ip: '10.0.1.82', time: '2026-06-19 08:59', risk: 'LOW' },
];

export const mockTrendData = [
  { month: 'Jan', phishing: 120, upi: 89, investment: 34, job: 45 },
  { month: 'Feb', phishing: 145, upi: 110, investment: 52, job: 61 },
  { month: 'Mar', phishing: 130, upi: 98, investment: 61, job: 58 },
  { month: 'Apr', phishing: 178, upi: 134, investment: 79, job: 72 },
  { month: 'May', phishing: 210, upi: 160, investment: 88, job: 95 },
  { month: 'Jun', phishing: 240, upi: 185, investment: 102, job: 118 },
];

export const mockEvidence = [
  { id: 'EVD-4421', name: 'screenshot_axis_phish.png', type: 'IMAGE', size: '1.2 MB', sha256: '2cf24dba5fb0a30e26e83b2ac5b9e29e...', uploadedBy: 'Amit Kumar', date: '2026-06-19', ocr: 'Login to your Axis Bank account via secure link axisbank-secure-login.xyz' },
  { id: 'EVD-4419', name: 'whatsapp_chat_export.txt', type: 'TEXT', size: '45 KB', sha256: '785d6b412ea2c99a6d0f1e4832c6ab...', uploadedBy: 'Priya Singh', date: '2026-06-18', ocr: 'Congratulations! You have been selected for a work-from-home job. Pay ₹5000 registration fee to start...' },
  { id: 'EVD-4415', name: 'bank_statement_victim.pdf', type: 'PDF', size: '380 KB', sha256: 'ab12de34cd56ef78ab12de34cd56ef...', uploadedBy: 'Citizen Upload', date: '2026-06-17', ocr: 'Debit ₹45,000 to UPI payment.refund@yesbank on 15-Jun-2026' },
  { id: 'EVD-4410', name: 'scam_domain_screenshot.png', type: 'IMAGE', size: '2.1 MB', sha256: 'fc93ab12ef34bc56de78fa90bc12ef...', uploadedBy: 'Rahul Mehta', date: '2026-06-17', ocr: 'HDFC Bank — Login to NetBanking at hdfc-offers-today.in' },
];

export const mockTakedowns = [
  { id: 'TKD-221', caseId: 'CT-2026-0112', target: 'axisbank-secure-login.xyz', authority: 'GoDaddy Abuse Desk', type: 'DOMAIN_SUSPENSION', status: 'ACKNOWLEDGED', sent: '2026-06-15', acknowledged: '2026-06-16' },
  { id: 'TKD-220', caseId: 'CT-2026-0044', target: 'hdfc-offers-today.in', authority: 'Directi Abuse Desk', type: 'DOMAIN_SUSPENSION', status: 'COMPLIED', sent: '2026-06-12', acknowledged: '2026-06-13' },
  { id: 'TKD-218', caseId: 'CT-2026-0089', target: 'payment.refund@yesbank', authority: 'Yes Bank Fraud Desk', type: 'VPA_FREEZE', status: 'PENDING', sent: '2026-06-17', acknowledged: '' },
  { id: 'TKD-215', caseId: 'CT-2026-0051', target: '103.21.90.41', authority: 'CERT-In', type: 'IP_REPORT', status: 'SENT', sent: '2026-06-11', acknowledged: '' },
];

export const caseTimeline = [
  { type: 'primary', icon: '📥', title: 'Case Created', meta: '14 Jun 2026 · 09:12 · System', desc: '18 complaints auto-correlated via shared UPI ID. Cluster threshold exceeded.' },
  { type: 'warning', icon: '🔍', title: 'Triage Started', meta: '14 Jun 2026 · 10:30 · Amit Kumar', desc: 'Assigned to Lead Investigator. URL enrichment triggered on axisbank-secure-login.xyz.' },
  { type: 'danger', icon: '⚠️', title: 'High-Risk IOC Confirmed', meta: '15 Jun 2026 · 11:45 · System', desc: 'Domain confirmed as phishing by PhishTank and VirusTotal. Risk Score: 97/100.' },
  { type: 'success', icon: '📤', title: 'Takedown Request Sent', meta: '15 Jun 2026 · 14:20 · Amit Kumar', desc: 'Abuse report dispatched to GoDaddy Abuse Desk. Submission ID: GD-2026-8821.' },
  { type: 'primary', icon: '✅', title: 'Takedown Acknowledged', meta: '16 Jun 2026 · 09:00 · GoDaddy', desc: 'Registrar confirmed receipt. Expected resolution within 24 hours.' },
];
