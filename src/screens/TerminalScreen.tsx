import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PORTFOLIO_CONFIG,
  PROJECTS,
  TECH_CATEGORIES,
  VERIFIED_TECH_LIST
} from '../data/portfolioData';
import { ScreenId } from '../types/portfolio';
import { Panel, SectionHeader } from '../components/ui/Primitives';

interface TerminalLine {
  id: string;
  kind: 'command' | 'output' | 'error';
  text: string;
  action?: { label: string; run: () => void };
}

const SUPPORTED_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'achievements',
  'education',
  'github',
  'contact',
  'resume',
  'clear'
];

export function TerminalScreen({
  onNavigate,
  onOpenProject,
  onDownloadResume
}: {
  onNavigate: (screen: ScreenId) => void;
  onOpenProject: (projectId: string) => void;
  onDownloadResume: () => void;
}) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      kind: 'output',
      text: 'DEVSPACE Portfolio Terminal (Simulated Explorer — not an OS shell)'
    },
    {
      id: 'init-2',
      kind: 'output',
      text: 'Type "help" to list supported commands, or click a quick command below.'
    }
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({
        ...l,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${idx}`
      }))
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const [cmd, ...args] = lower.split(/\s+/);

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const headerLine: Omit<TerminalLine, 'id'> = {
      kind: 'command',
      text: `daksh@devspace:~$ ${trimmed}`
    };

    if (cmd === 'help') {
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: [
            'Available commands:',
            '  help           Show this command reference',
            '  about          Display developer profile summary',
            '  skills         List verified technical categories',
            '  projects       List all projects and statuses (or "open <id>")',
            '  achievements   Display hackathon podium finishes',
            '  education      Show degree, CGPA & certifications',
            '  github         Inspect GitHub profile configuration',
            '  contact        Show contact channels & open Contact view',
            '  resume         Check resume availability or trigger download',
            '  clear          Clear terminal output'
          ].join('\n')
        }
      ]);
      return;
    }

    if (cmd === 'about') {
      const p = PORTFOLIO_CONFIG.personal;
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: `${p.name} — ${p.designation}\nLocation: ${p.location}\nStatus: ${p.availability}\n\n${p.intro}`
        },
        {
          kind: 'output',
          text: 'Tip: Inspect full profile details in Screen 02.',
          action: { label: 'Open About Me →', run: () => onNavigate('about') }
        }
      ]);
      return;
    }

    if (cmd === 'skills') {
      const summary = TECH_CATEGORIES.map((cat) => {
        const names = VERIFIED_TECH_LIST.filter((t) => t.category === cat).map((t) => t.name);
        return `• ${cat}: ${names.join(', ')}`;
      }).join('\n');

      appendLines([
        headerLine,
        { kind: 'output', text: summary },
        {
          kind: 'output',
          text: 'Explore project associations per technology:',
          action: { label: 'Open Tech Stack →', run: () => onNavigate('tech-stack') }
        }
      ]);
      return;
    }

    if (cmd === 'projects') {
      const listText = PROJECTS.map(
        (p) => `• [${p.status}] ${p.title} (id: ${p.id}) — ${p.technologies.join(', ')}`
      ).join('\n');
      appendLines([
        headerLine,
        { kind: 'output', text: `${listText}\n\nRun "open <id>" (e.g. "open learnlens") to open a case study.` },
        {
          kind: 'output',
          text: 'Browse with search & filters:',
          action: { label: 'Open Project Library →', run: () => onNavigate('projects') }
        }
      ]);
      return;
    }

    if (cmd === 'open') {
      const targetId = args[0];
      const match = PROJECTS.find((p) => p.id === targetId);
      if (match) {
        appendLines([
          headerLine,
          { kind: 'output', text: `Opening case study for ${match.title}...` }
        ]);
        onOpenProject(match.id);
      } else {
        appendLines([
          headerLine,
          {
            kind: 'error',
            text: `Project "${targetId || ''}" not found. Valid IDs: ${PROJECTS.map((p) => p.id).join(', ')}`
          }
        ]);
      }
      return;
    }

    if (cmd === 'achievements') {
      const achText = ACHIEVEMENTS.map(
        (a) => `• ${a.eventName} — ${a.position} (${a.institution})\n  Project: ${a.projectName}`
      ).join('\n\n');
      appendLines([
        headerLine,
        { kind: 'output', text: achText },
        {
          kind: 'output',
          text: 'Inspect full awards & timeline:',
          action: { label: 'Open Achievements →', run: () => onNavigate('achievements') }
        }
      ]);
      return;
    }

    if (cmd === 'education') {
      const e = PORTFOLIO_CONFIG.education;
      const certs = CERTIFICATIONS.map((c) => `  - ${c.name} (${c.issuer})`).join('\n');
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: `${e.degree} — ${e.branch}\nInstitution: ${e.institution}\nStatus: ${e.status} | CGPA: ${e.cgpa}\n\nCertifications:\n${certs}`
        },
        {
          kind: 'output',
          text: 'Inspect academic & credential cards:',
          action: { label: 'Open Education →', run: () => onNavigate('education') }
        }
      ]);
      return;
    }

    if (cmd === 'github') {
      const url = PORTFOLIO_CONFIG.personal.githubUrl;
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: url
            ? `GitHub Profile: ${url}`
            : `GitHub URL not yet configured (${PORTFOLIO_CONFIG.personal.githubHandlePlaceholder}).\nVerified live project link: https://aws-lemon-pi.vercel.app/`
        }
      ]);
      return;
    }

    if (cmd === 'contact') {
      const p = PORTFOLIO_CONFIG.personal;
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: `Location: ${p.location}\nEmail: ${p.email || p.emailPlaceholder}\nLinkedIn: ${p.linkedinUrl || p.linkedinHandlePlaceholder}`
        },
        {
          kind: 'output',
          text: 'Send a message directly:',
          action: { label: 'Open Contact Workspace →', run: () => onNavigate('contact') }
        }
      ]);
      return;
    }

    if (cmd === 'resume') {
      const r = PORTFOLIO_CONFIG.resume;
      appendLines([
        headerLine,
        {
          kind: 'output',
          text: r.available
            ? `Downloading ${r.downloadFilename} from ${r.filePath}...`
            : `Resume PDF not uploaded yet (${r.lastUpdatedNote}).`
        }
      ]);
      onDownloadResume();
      return;
    }

    appendLines([
      headerLine,
      {
        kind: 'error',
        text: `Command not recognized: "${cmd}". Type "help" for available commands.`
      }
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const next = Math.min(cmdHistory.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = SUPPORTED_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        eyebrow="Screen 08 // Simulated CLI Explorer"
        title="Interactive Terminal"
        description="Explore Daksh's portfolio data through terminal commands. Simulated client-side interface (not an OS shell)."
        rightSlot={
          <button
            type="button"
            onClick={() => setLines([])}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Terminal
          </button>
        }
      />

      {/* Quick Commands */}
      <div className="flex flex-wrap gap-1.5">
        {SUPPORTED_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Panel (always dark terminal contrast for authenticity) */}
      <Panel className="overflow-hidden border-[#29312B] bg-[#0B0D0C] text-[#F5F7F4]">
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-[#29312B] bg-[#101411] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#374239]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#374239]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635]" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#929B93]">
              <TerminalIcon className="h-3.5 w-3.5 text-[#A3E635]" />
              devspace-cli · simulated
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#929B93]">Tab autocomplete · ↑↓ history</span>
        </div>

        {/* Output Buffer */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="h-[430px] overflow-y-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed space-y-3 cursor-text"
        >
          {lines.map((line) => (
            <div key={line.id} className="whitespace-pre-wrap break-words">
              {line.kind === 'command' && (
                <div className="text-[#A3E635] font-semibold">{line.text}</div>
              )}
              {line.kind === 'output' && (
                <div className="text-[#F5F7F4]/90 flex flex-wrap items-center gap-2">
                  <span>{line.text}</span>
                  {line.action && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        line.action!.run();
                      }}
                      className="rounded border border-[#A3E635]/40 bg-[#A3E635]/10 px-2 py-0.5 text-[11px] font-semibold text-[#A3E635] hover:bg-[#A3E635]/20"
                    >
                      {line.action.label}
                    </button>
                  )}
                </div>
              )}
              {line.kind === 'error' && <div className="text-[#F87171]">{line.text}</div>}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Prompt */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[#29312B] bg-[#101411] px-4 py-3 font-mono text-xs sm:text-[13px]"
        >
          <label htmlFor="terminal-cmd-input" className="shrink-0 font-semibold text-[#A3E635]">
            daksh@devspace:~$
          </label>
          <input
            ref={inputRef}
            id="terminal-cmd-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, projects, skills)..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[#F5F7F4] placeholder:text-[#929B93]/60 focus:outline-none"
          />
        </form>
      </Panel>
    </div>
  );
}
