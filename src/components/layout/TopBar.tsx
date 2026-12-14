import { Briefcase, ChevronRight, Menu, Moon, Search, Settings, Sun } from 'lucide-react';
import { ProjectItem, ScreenId } from '../../types/portfolio';

const SCREEN_TITLES: Record<ScreenId, string> = {
  overview: 'Overview Dashboard',
  about: 'About Me',
  projects: 'Project Library',
  'project-details': 'Case Study',
  'tech-stack': 'Tech Stack',
  achievements: 'Achievements & Education',
  education: 'Education & Certifications',
  wrapped: 'Developer Wrapped',
  terminal: 'Interactive Terminal',
  assistant: 'AI Portfolio Assistant',
  contact: 'Contact Workspace'
};

export function TopBar({
  activeScreen,
  selectedProject,
  onNavigate,
  onOpenMobileMenu,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
  recruiterMode,
  onToggleRecruiterMode,
  onOpenSettings
}: {
  activeScreen: ScreenId;
  selectedProject: ProjectItem | null;
  onNavigate: (screen: ScreenId) => void;
  onOpenMobileMenu: () => void;
  onOpenCommandPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
  onOpenSettings: () => void;
}) {
  const title =
    activeScreen === 'project-details' && selectedProject
      ? selectedProject.title
      : SCREEN_TITLES[activeScreen];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-main)]/90 px-4 sm:px-6 backdrop-blur-md">
      {/* Left: Mobile Menu + Breadcrumbs */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="hidden sm:inline font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            DEVSPACE
          </button>
          <ChevronRight className="hidden sm:inline h-3.5 w-3.5 text-[var(--text-secondary)] shrink-0" />

          {activeScreen === 'project-details' && (
            <>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                Projects
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-[var(--text-secondary)] shrink-0" />
            </>
          )}

          <span className="truncate font-display font-semibold text-[var(--text-primary)]">
            {title}
          </span>
        </nav>
      </div>

      {/* Right: Global Search / Command Palette, Recruiter Mode, Theme, Settings */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 sm:px-3 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="Open command palette and global search"
        >
          <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="hidden sm:inline">Search workspace...</span>
          <kbd className="hidden lg:inline-flex items-center rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onToggleRecruiterMode}
          aria-pressed={recruiterMode}
          className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
            recruiterMode
              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
          title="Simplify navigation and prioritize recruiter essentials"
        >
          <Briefcase className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden md:inline">
            {recruiterMode ? 'Recruiter Mode' : 'Recruiter View'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open workspace settings"
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          title="Settings"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
