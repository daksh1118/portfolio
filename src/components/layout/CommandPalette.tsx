import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bot,
  Briefcase,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Mail,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  TerminalSquare,
  User,
  X
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { ScreenId } from '../../types/portfolio';

interface PaletteAction {
  id: string;
  group: 'Navigation' | 'Projects' | 'Quick Actions';
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenProject,
  onDownloadResume,
  onToggleTheme,
  onToggleRecruiterMode,
  onOpenSettings,
  theme,
  recruiterMode
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenProject: (projectId: string) => void;
  onDownloadResume: () => void;
  onToggleTheme: () => void;
  onToggleRecruiterMode: () => void;
  onOpenSettings: () => void;
  theme: 'dark' | 'light';
  recruiterMode: boolean;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = [
      {
        id: 'nav-overview',
        group: 'Navigation',
        label: 'Open Overview Dashboard',
        hint: 'Screen 01',
        icon: LayoutDashboard,
        keywords: 'home dashboard bento',
        run: () => onNavigate('overview')
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Open About Me',
        hint: 'Screen 02',
        icon: User,
        keywords: 'profile bio timeline',
        run: () => onNavigate('about')
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Open Projects',
        hint: 'Screen 03',
        icon: FolderGit2,
        keywords: 'library portfolio work',
        run: () => onNavigate('projects')
      },
      {
        id: 'nav-tech-stack',
        group: 'Navigation',
        label: 'Open Tech Stack',
        hint: 'Screen 05',
        icon: Cpu,
        keywords: 'skills languages frameworks databases',
        run: () => onNavigate('tech-stack')
      },
      {
        id: 'nav-achievements',
        group: 'Navigation',
        label: 'Open Achievements',
        hint: 'Screen 06',
        icon: Award,
        keywords: 'hackathons gcem aws awards',
        run: () => onNavigate('achievements')
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Open Education & Certifications',
        hint: 'Screen 06',
        icon: GraduationCap,
        keywords: 'degree cgpa college oracle kaggle',
        run: () => onNavigate('education')
      },
      {
        id: 'nav-wrapped',
        group: 'Navigation',
        label: 'Open Developer Wrapped',
        hint: 'Screen 07',
        icon: Sparkles,
        keywords: 'recap story slides',
        run: () => onNavigate('wrapped')
      },
      {
        id: 'nav-terminal',
        group: 'Navigation',
        label: 'Open Terminal',
        hint: 'Screen 08',
        icon: TerminalSquare,
        keywords: 'cli shell commands',
        run: () => onNavigate('terminal')
      },
      {
        id: 'nav-assistant',
        group: 'Navigation',
        label: 'Open AI Assistant',
        hint: 'Screen 09',
        icon: Bot,
        keywords: 'chat bot qa questions',
        run: () => onNavigate('assistant')
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Open Contact',
        hint: 'Screen 10',
        icon: Mail,
        keywords: 'email message linkedin github',
        run: () => onNavigate('contact')
      }
    ];

    const projectActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: `${p.status} · ${p.primaryCategory}`,
      icon: FolderGit2,
      keywords: `${p.shortDescription} ${p.technologies.join(' ')}`,
      run: () => onOpenProject(p.id)
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume',
        hint: 'PDF',
        icon: Download,
        keywords: 'cv pdf download',
        run: onDownloadResume
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        hint: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        keywords: 'dark light theme color',
        run: onToggleTheme
      },
      {
        id: 'act-recruiter',
        group: 'Quick Actions',
        label: recruiterMode ? 'Exit Recruiter Mode' : 'Enable Recruiter Mode',
        hint: 'View',
        icon: Briefcase,
        keywords: 'hiring simplify recruiter',
        run: onToggleRecruiterMode
      },
      {
        id: 'act-settings',
        group: 'Quick Actions',
        label: 'Open Workspace Settings',
        hint: 'Preferences',
        icon: Settings,
        keywords: 'config preferences',
        run: onOpenSettings
      }
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [
    onNavigate,
    onOpenProject,
    onDownloadResume,
    onToggleTheme,
    onToggleRecruiterMode,
    onOpenSettings,
    theme,
    recruiterMode
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-lg)]">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search screens, projects, or actions..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
            aria-label="Search commands and projects"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
              No matching commands or projects found for "{query}".
            </div>
          ) : (
            <ul className="space-y-0.5" role="listbox">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                          }`}
                        />
                        <span className="truncate font-medium">{item.label}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Keyboard hints footer */}
        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-sidebar)] px-4 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>DEVSPACE Palette</span>
        </div>
      </div>
    </div>
  );
}
