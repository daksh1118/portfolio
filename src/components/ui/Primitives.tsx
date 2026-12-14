import React from 'react';
import { ProjectStatus } from '../../types/portfolio';

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<ProjectStatus, { bg: string; color: string; dot: string }> = {
    Deployed: {
      bg: 'var(--status-success-bg)',
      color: 'var(--status-success)',
      dot: 'var(--status-success)'
    },
    Completed: {
      bg: 'var(--status-success-bg)',
      color: 'var(--status-success)',
      dot: 'var(--status-success)'
    },
    'In Progress': {
      bg: 'var(--status-warning-bg)',
      color: 'var(--status-warning)',
      dot: 'var(--status-warning)'
    },
    Planned: {
      bg: 'var(--status-info-bg)',
      color: 'var(--status-info)',
      dot: 'var(--status-info)'
    }
  };

  const s = styles[status];

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight border"
      style={{
        backgroundColor: s.bg,
        color: s.color,
        borderColor: 'transparent'
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: s.dot }}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

export function Panel({
  children,
  className = '',
  interactive = false,
  onClick
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}) {
  const baseClass =
    'rounded-xl border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-200';
  const interactiveClass = interactive
    ? ' hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] cursor-pointer'
    : '';

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={`${baseClass}${interactiveClass} ${className}`}
      >
        {children}
      </div>
    );
  }

  return <div className={`${baseClass}${interactiveClass} ${className}`}>{children}</div>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  rightSlot
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
      <div>
        {eyebrow && (
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="flex flex-wrap items-center gap-2">{rightSlot}</div>}
    </div>
  );
}
