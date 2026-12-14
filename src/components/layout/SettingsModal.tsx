import { Briefcase, Download, Moon, PanelLeft, Sun } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioData';
import { Modal } from '../ui/Modal';

export function SettingsModal({
  open,
  onClose,
  theme,
  onToggleTheme,
  recruiterMode,
  onToggleRecruiterMode,
  sidebarCollapsed,
  onToggleSidebarCollapsed,
  onDownloadResume
}: {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebarCollapsed: () => void;
  onDownloadResume: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Workspace Settings"
      subtitle="Customize DEVSPACE appearance, navigation layout, and recruiter view."
      maxWidth="max-w-lg"
    >
      <div className="space-y-3">
        {/* Theme */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Moon className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <Sun className="h-4 w-4 text-[var(--accent)]" />
            )}
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">Color Theme</div>
              <div className="text-xs text-[var(--text-secondary)]">
                Current: {theme === 'dark' ? 'Dark Workspace' : 'Light Workspace'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        {/* Recruiter Mode */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
          <div className="flex items-center gap-3">
            <Briefcase className="h-4 w-4 text-[var(--accent)]" />
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">Recruiter Mode</div>
              <div className="text-xs text-[var(--text-secondary)]">
                Streamlines navigation and highlights resume, projects &amp; credentials.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleRecruiterMode}
            aria-pressed={recruiterMode}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              recruiterMode
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)]'
            }`}
          >
            {recruiterMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        {/* Sidebar Collapse */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
          <div className="flex items-center gap-3">
            <PanelLeft className="h-4 w-4 text-[var(--accent)]" />
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">Sidebar Layout</div>
              <div className="text-xs text-[var(--text-secondary)]">
                Toggle between full navigation and icon-only rail on desktop.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleSidebarCollapsed}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          >
            {sidebarCollapsed ? 'Expand' : 'Collapse'}
          </button>
        </div>

        {/* Resume Status */}
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-sidebar)] p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">Resume Asset</div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {PORTFOLIO_CONFIG.resume.available
                  ? `Ready at ${PORTFOLIO_CONFIG.resume.filePath}`
                  : PORTFOLIO_CONFIG.resume.lastUpdatedNote}
              </div>
            </div>
            <button
              type="button"
              onClick={onDownloadResume}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
