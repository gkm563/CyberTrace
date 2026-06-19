import { useNavigate } from 'react-router-dom';

interface SidebarLinkProps {
  icon: string;
  label: string;
  to?: string;
  active?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export function SidebarLink({ icon, label, to, active, danger, onClick }: SidebarLinkProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) onClick();
    if (to) navigate(to);
  };

  return (
    <div
      className={`sidebar-link ${active ? 'active' : ''} ${danger ? 'danger' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
    >
      <span style={{ fontSize: '16px' }}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

interface TopbarProps {
  portalName: string;
  userInitials?: string;
  userLabel?: string;
  notificationCount?: number;
}

export function Topbar({ portalName, userInitials = 'AK', userLabel = 'Investigator', notificationCount = 3 }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <div className="brand-logo">CT</div>
        <div>
          <div className="brand-name">CyberTrace</div>
          <div className="brand-tag">{portalName}</div>
        </div>
      </div>
      <div className="topbar-actions">
        <div className="topbar-badge" title="Alerts">
          🔔
          {notificationCount > 0 && <span className="dot" />}
        </div>
        <div className="topbar-badge" title="Help">❓</div>
        <div className="user-avatar" title={userLabel}>{userInitials}</div>
      </div>
    </header>
  );
}

interface StatusBadgeProps {
  status: string;
}

const statusMap: Record<string, { variant: string; label: string }> = {
  NEW:                { variant: 'neutral', label: 'New' },
  TRIAGED:            { variant: 'primary', label: 'Triaged' },
  UNDER_INVESTIGATION:{ variant: 'warning', label: 'Investigating' },
  ESC_TO_BANK:        { variant: 'accent', label: 'Esc→Bank' },
  ESC_TO_REGISTRAR:   { variant: 'accent', label: 'Esc→Registrar' },
  RESOLVED:           { variant: 'success', label: 'Resolved' },
  CLOSED:             { variant: 'neutral', label: 'Closed' },
  ACTIVE:             { variant: 'success', label: 'Active' },
  PENDING:            { variant: 'warning', label: 'Pending' },
  SENT:               { variant: 'primary', label: 'Sent' },
  ACKNOWLEDGED:       { variant: 'accent', label: 'Acknowledged' },
  COMPLIED:           { variant: 'success', label: 'Complied' },
  REJECTED:           { variant: 'danger', label: 'Rejected' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusMap[status] ?? { variant: 'neutral', label: status };
  return <span className={`badge ${config.variant}`}>{config.label}</span>;
}

interface PriorityBadgeProps {
  priority: string;
}

const priorityMap: Record<string, string> = {
  CRITICAL: 'danger',
  HIGH: 'warning',
  MEDIUM: 'primary',
  LOW: 'neutral',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const variant = priorityMap[priority] ?? 'neutral';
  return <span className={`badge ${variant}`}>{priority}</span>;
}

interface RiskScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function RiskScore({ score, size = 'md' }: RiskScoreProps) {
  const color = score >= 80 ? 'risk-high' : score >= 50 ? 'risk-medium' : 'risk-low';
  const fontSize = size === 'sm' ? '1.1rem' : size === 'lg' ? '3rem' : '1.8rem';
  return (
    <div className="risk-score">
      <div className={`risk-score-value ${color}`} style={{ fontSize }}>{score}</div>
      <div className="risk-score-label">Risk Score</div>
    </div>
  );
}

interface StatCardProps {
  value: string;
  label: string;
  icon: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  delta?: string;
  deltaDir?: 'up' | 'down';
}

export function StatCard({ value, label, icon, variant = 'primary', delta, deltaDir = 'up' }: StatCardProps) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-header">
        <div className={`stat-icon ${variant}`}>{icon}</div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {delta && <div className={`stat-delta ${deltaDir}`}>{deltaDir === 'up' ? '↑' : '↓'} {delta}</div>}
    </div>
  );
}

interface IOCTypeProps {
  type: string;
}

const iocIcons: Record<string, string> = {
  DOMAIN: '🌐', URL: '🔗', PHONE: '📞', UPI_ID: '💳', WALLET: '🪙', IP: '🖥️', EMAIL: '📧',
};

export function IOCTypeBadge({ type }: IOCTypeProps) {
  const icon = iocIcons[type] ?? '❓';
  return <span className="badge neutral">{icon} {type.replace('_', ' ')}</span>;
}

interface SeverityBadgeProps { severity: string; }

const sevMap: Record<string, string> = { CRITICAL: 'danger', HIGH: 'warning', MEDIUM: 'primary', LOW: 'success' };

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return <span className={`badge ${sevMap[severity] ?? 'neutral'}`}>{severity}</span>;
}

export function ConfidenceBar({ value }: { value: number }) {
  const cls = value >= 80 ? 'danger' : value >= 60 ? 'warning' : 'primary';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div className="progress-bar" style={{ width: 80 }}>
        <div className={`progress-fill ${cls}`} style={{ width: `${value}%` }} />
      </div>
      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', minWidth: 32 }}>{value}%</span>
    </div>
  );
}
