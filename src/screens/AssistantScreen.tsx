import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, Send, Sparkles, Trash2, User } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PORTFOLIO_CONFIG,
  PROJECTS,
  VERIFIED_TECH_LIST
} from '../data/portfolioData';
import { ScreenId } from '../types/portfolio';
import { Panel, SectionHeader } from '../components/ui/Primitives';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
  quickLink?: { label: string; run: () => void };
}

const SUGGESTED_QUESTIONS = [
  'What projects has Daksh built?',
  'What are his strongest technical areas?',
  'Tell me about his hackathon achievements.',
  'Which projects involve AI?',
  'How can I contact him?'
];

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function AssistantScreen({
  onNavigate,
  onOpenProject
}: {
  onNavigate: (screen: ScreenId) => void;
  onOpenProject: (projectId: string) => void;
}) {
  const initialGreeting: ChatMessage = {
    id: 'msg-welcome',
    role: 'assistant',
    text: "Hello! I'm the DEVSPACE Portfolio Assistant (running in local placeholder preview mode with no live LLM backend connected). Ask me about Daksh's projects, verified technical stack, hackathons, education, or how to reach him.",
    timestamp: nowTime()
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialGreeting]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const buildReply = (query: string): Omit<ChatMessage, 'id' | 'role' | 'timestamp'> => {
    const q = query.toLowerCase();

    if (q.includes('ai') || q.includes('machine learning') || q.includes('intelligence')) {
      const aiProjects = PROJECTS.filter(
        (p) =>
          p.categories.includes('Artificial Intelligence') ||
          p.categories.includes('Machine Learning')
      );
      return {
        text: `Four of Daksh's projects involve AI or Machine Learning:\n${aiProjects
          .map((p) => `• ${p.title} (${p.status}): ${p.shortDescription}`)
          .join('\n')}`,
        quickLink: { label: 'Inspect LearnLens Case Study', run: () => onOpenProject('learnlens') }
      };
    }

    if (q.includes('project') || q.includes('built') || q.includes('work')) {
      return {
        text: `Daksh has ${PROJECTS.length} documented projects across full-stack, AI, healthcare, 5G simulation, and B2B software:\n${PROJECTS.map(
          (p) => `• ${p.title} [${p.status}] — ${p.primaryCategory}`
        ).join('\n')}`,
        quickLink: { label: 'Open Project Library', run: () => onNavigate('projects') }
      };
    }

    if (q.includes('hackathon') || q.includes('achievement') || q.includes('award') || q.includes('win')) {
      return {
        text: `Daksh has earned podium finishes in two hackathons:\n${ACHIEVEMENTS.map(
          (a) => `• ${a.eventName}: ${a.position} at ${a.institution} (${a.projectName})`
        ).join('\n')}\n\nHe also holds ${CERTIFICATIONS.length} technical certifications including Oracle Cloud & Oracle AI Foundations.`,
        quickLink: { label: 'View Achievements & Credentials', run: () => onNavigate('achievements') }
      };
    }

    if (
      q.includes('skill') ||
      q.includes('stack') ||
      q.includes('tech') ||
      q.includes('strong') ||
      q.includes('language')
    ) {
      const langs = VERIFIED_TECH_LIST.filter((t) => t.category === 'Programming Languages')
        .map((t) => t.name)
        .join(', ');
      const frontend = VERIFIED_TECH_LIST.filter((t) => t.category === 'Frontend Development')
        .map((t) => t.name)
        .join(', ');
      return {
        text: `Daksh's verified technical stack spans ${VERIFIED_TECH_LIST.length} technologies:\n• Languages: ${langs}\n• Frontend: ${frontend}\n• Backend & DBs: FastAPI, REST APIs, Firebase, SQL, MongoDB, Firestore\n• Analytics & Cloud: Power BI, Tableau, Python Data Visualization, Oracle Cloud.`,
        quickLink: { label: 'Explore Tech Stack', run: () => onNavigate('tech-stack') }
      };
    }

    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
      const p = PORTFOLIO_CONFIG.personal;
      return {
        text: `Daksh is based in ${p.location} and is currently "${p.availability}". You can reach him via the Contact Workspace form, LinkedIn, GitHub, or download his resume once uploaded.`,
        quickLink: { label: 'Open Contact Workspace', run: () => onNavigate('contact') }
      };
    }

    if (q.includes('education') || q.includes('college') || q.includes('cgpa') || q.includes('degree')) {
      const e = PORTFOLIO_CONFIG.education;
      return {
        text: `Daksh is pursuing a ${e.degree} in ${e.branch} at ${e.institution} (${e.status}, CGPA: ${e.cgpa}).`,
        quickLink: { label: 'View Education & Certs', run: () => onNavigate('education') }
      };
    }

    return {
      text: `I am currently in offline mock preview mode and answer using verified local portfolio data. Try asking about Daksh's projects, AI work, strongest technical areas, hackathon achievements, education, or contact details.`,
      quickLink: { label: 'Browse Overview Dashboard', run: () => onNavigate('overview') }
    };
  };

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
      timestamp: nowTime()
    };

    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setIsLoading(true);

    window.setTimeout(() => {
      const reply = buildReply(clean);
      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          timestamp: nowTime(),
          quickLink: reply.quickLink
        }
      ]);
      setIsLoading(false);
    }, 420);
  };

  const clearChat = () => {
    setIsLoading(false);
    setMessages([{ ...initialGreeting, timestamp: nowTime() }]);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        eyebrow="Screen 09 // Conversational Explorer"
        title="AI Portfolio Assistant"
        description="Ask questions about Daksh's projects, technical strengths, hackathons, or contact channels."
        rightSlot={
          <button
            type="button"
            onClick={clearChat}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Conversation
          </button>
        }
      />

      <Panel className="overflow-hidden flex flex-col h-[560px]">
        {/* Assistant Profile Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-sidebar)] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                DEVSPACE Assistant
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                Grounded on verified portfolio data
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]">
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            Mock UI Mode · No External AI API Connected
          </span>
        </div>

        {/* Suggested Prompts */}
        <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] bg-[var(--bg-main)]/40 px-4 py-2.5">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] mt-0.5">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-medium'
                      : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {msg.quickLink && (
                    <div className="mt-2.5 pt-2 border-t border-[var(--border)]">
                      <button
                        type="button"
                        onClick={msg.quickLink.run}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        {msg.quickLink.label}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  )}

                  <div
                    className={`mt-1.5 font-mono text-[10px] ${
                      isUser ? 'text-[var(--accent-contrast)]/75' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>

                {isUser && (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] mt-0.5">
                    <User className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Bot className="h-3.5 w-3.5" />
              </span>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                Searching portfolio context...
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(draft);
          }}
          className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg-sidebar)] p-3"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask a question about Daksh's portfolio..."
            aria-label="Ask assistant a question"
            className="h-10 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isLoading}
            aria-label="Send message"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-contrast)] disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </Panel>
    </div>
  );
}
