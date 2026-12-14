import React from 'react';
import {
  Award,
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Mail,
  Moon,
  Settings,
  Sparkles,
  Sun,
  TerminalSquare,
  User,
  X
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioData';
import { ScreenId } from '../../types/portfolio';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  recruiterEssential?: boolean;
}

const WORKSPACE_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, recruiterEssential: true },
  { id: 'about', label: 'About Me', icon: User, recruiterEssential: true },
  { id: 'projects', label: 'Projects', icon: FolderGit2, recruiterEssential: true },
  { id: 'tech-stack', label: 'Tech Stack', icon: Cpu, recruiterEssential: true }
];

const PROFILE_ITEMS: NavItem[] = [
  { id: 'achievements', label: 'Achievements', icon: Award, recruiterEssential: true },
  { id: 'education', label: 'Education', icon: GraduationCap, recruiterEssential: true },
  { id: 'wrapped', label: 'Developer Wrapped', icon: Sparkles, recruiterEssential: false }
];

const EXPERIENCE_ITEMS: NavItem[] = [
  { id: 'terminal', label: 'Interactive Terminal', icon: TerminalSquare, recruiterEssential: false },
  { id: 'assistant', label: 'AI Assistant', icon: Bot, recruiterEssential: false }
];

function SidebarTooltip({ label, show }: { label: string; show: boolean }) {
  if (!show) return null;
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-full top-1/2 z-40 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-md)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {label}
    </span>
  );
}

export function Sidebar({
  activeScreen,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  theme,
  onToggleTheme,
  recruiterMode,
  onOpenSettings,
  onDownloadResume
}: {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  recruiterMode: boolean;
  onOpenSettings: () => void;
  onDownloadResume: () => void;
}) {
  const isItemActive = (id: ScreenId) => {
    if (id === 'projects' && activeScreen === 'project-details') return true;
    return activeScreen === id;
  };

  const renderGroup = (heading: string, items: NavItem[], isCollapsed: boolean) => {
    const visible = recruiterMode ? items.filter((i) => i.recruiterEssential) : items;
    if (!visible.length) return null;

    return (
      <div className="mb-4">
        {!isCollapsed ? (
          <div className="px-3 pb-1.5 font-mono text-[10px] font-semibold tracking-widest uppercase text-[var(--text-secondary)]">
            {heading}
          </div>
        ) : (
          <div className="mx-3 my-2 h-px bg-[var(--border)]" />
        )}
        <ul className="space-y-0.5 px-2">
          {visible.map((item) => {
            const Icon = item.icon;
            const active = isItemActive(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    onCloseMobile();
                  }}
                  aria-current={active ? 'page' : undefined}
                  aria-label={isCollapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                    isCollapsed ? 'justify-center' : ''
                  } ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                  <SidebarTooltip label={item.label} show={isCollapsed} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  const renderSidebarBody = (isCollapsed: boolean, isMobile = false) => (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-sidebar)] text-[var(--text-primary)]">
      {/* Top Header + Navigation */}
      <div className="flex flex-col min-h-0 flex-1 overflow-y-auto pt-3 pb-4">
        <div
          className={`flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'
          } pb-4 mb-3 border-b border-[var(--border)]`}
        >
          <button
            type="button"
            onClick={() => {
              onNavigate('overview');
              onCloseMobile();
            }}
            className="flex items-center gap-2.5 text-left rounded-lg focus-visible:outline-none"
            aria-label="DEVSPACE Home"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-card)] font-mono text-xs font-bold text-[var(--accent)]">
              DS
            </span>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-1.5">
                  <span>{PORTFOLIO_CONFIG.workspaceName}</span>
                  {recruiterMode && (
                    <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[var(--accent)]">
                      REC
                    </span>
                  )}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
                  daksh.bana · cse
                </div>
              </div>
            )}
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation drawer"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
            )
          )}
        </div>

        {isCollapsed && !isMobile && (
          <div className="px-2 mb-3 flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex h-8 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {recruiterMode && !isCollapsed && (
          <div className="mx-3 mb-4 flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-2 text-[11px] text-[var(--accent)]">
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium leading-tight">Recruiter Mode Active</span>
          </div>
        )}

        <nav aria-label="Workspace navigation">
          {renderGroup('Workspace', WORKSPACE_ITEMS, isCollapsed)}
          {renderGroup('Profile', PROFILE_ITEMS, isCollapsed)}
          {renderGroup('Experience', EXPERIENCE_ITEMS, isCollapsed)}
        </nav>
      </div>

      {/* Bottom Controls & Profile Mini-Card */}
      <div className="border-t border-[var(--border)] px-2 py-3 space-y-1">
        <button
          type="button"
          onClick={() => {
            onNavigate('contact');
            onCloseMobile();
          }}
          aria-current={activeScreen === 'contact' ? 'page' : undefined}
          className={`group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
            isCollapsed ? 'justify-center' : ''
          } ${
            activeScreen === 'contact'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Mail className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Contact</span>}
          <SidebarTooltip label="Contact" show={isCollapsed} />
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
          className={`group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Settings</span>}
          <SidebarTooltip label="Settings" show={isCollapsed} />
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className={`group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 shrink-0" />
          ) : (
            <Moon className="h-4 w-4 shrink-0" />
          )}
          {!isCollapsed && <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>}
          <SidebarTooltip
            label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            show={isCollapsed}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            onDownloadResume();
            onCloseMobile();
          }}
          className={`group relative flex w-full items-center gap-2.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-2 text-sm font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <Download className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Download Resume</span>}
          <SidebarTooltip label="Download Resume" show={isCollapsed} />
        </button>

        {/* Profile Mini-Card */}
        <button
          type="button"
          onClick={() => {
            onNavigate('about');
            onCloseMobile();
          }}
          className={`group relative mt-2 flex w-full items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-2 text-left hover:border-[var(--accent-border)] transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title="View profile"
        >
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]">
            <img
              src={PORTFOLIO_CONFIG.personal.profileImage}
              alt={PORTFOLIO_CONFIG.personal.name}
              className="h-full w-full object-cover"
            />
            <span
              className="absolute bottom-0 right-0 h-2 w-2 rounded-full border border-[var(--bg-card)] bg-[var(--accent)]"
              aria-hidden="true"
            />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                {PORTFOLIO_CONFIG.personal.name}
              </div>
              <div className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
                {PORTFOLIO_CONFIG.personal.location}
              </div>
            </div>
          )}
          <SidebarTooltip label="Daksh Bana — About Me" show={isCollapsed} />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop / Tablet Persistent Sidebar */}
      <aside
        className={`hidden md:flex shrink-0 flex-col border-r border-[var(--border)] transition-[width] duration-200 ${
          collapsed ? 'w-[72px]' : 'w-[245px]'
        }`}
      >
        <div className="sticky top-0 h-screen w-full">{renderSidebarBody(collapsed, false)}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[260px] max-w-[85vw] border-r border-[var(--border)] shadow-[var(--shadow-lg)]">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
