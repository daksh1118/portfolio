import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Wrench
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  JOURNEY_TIMELINE,
  PORTFOLIO_CONFIG,
  PROJECTS,
  VERIFIED_TECH_LIST
} from '../data/portfolioData';
import { ScreenId } from '../types/portfolio';
import { Panel, StatusBadge } from '../components/ui/Primitives';

export function OverviewScreen({
  onNavigate,
  onOpenProject,
  onDownloadResume,
  onShowToast,
  recruiterMode
}: {
  onNavigate: (screen: ScreenId) => void;
  onOpenProject: (projectId: string) => void;
  onDownloadResume: () => void;
  onShowToast: (msg: string) => void;
  recruiterMode: boolean;
}) {
  const { personal, education } = PORTFOLIO_CONFIG;
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const activeProject =
    PROJECTS.find((p) => p.id === personal.currentlyBuilding.activeProjectId) || PROJECTS[0];

  const languages = VERIFIED_TECH_LIST.filter((t) => t.category === 'Programming Languages').map(
    (t) => t.name
  );
  const frameworks = VERIFIED_TECH_LIST.filter(
    (t) => t.category === 'Frontend Development' || t.category === 'Backend Development'
  )
    .slice(0, 5)
    .map((t) => t.name);
  const databases = VERIFIED_TECH_LIST.filter((t) => t.category === 'Databases').map((t) => t.name);

  const handleExternalOrPlaceholder = (url: string, label: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onShowToast(`${label} URL is pending setup in src/data/portfolioData.ts.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Recruiter Mode Highlight Strip */}
      {recruiterMode && (
        <Panel className="border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Recruiter Brief · Focused Overview</span>
              </div>
              <p className="text-sm text-[var(--text-primary)]">
                <strong>{personal.name}</strong> — {education.degree} ({education.branch}),{' '}
                {education.institution} · CGPA <strong>{personal.cgpa}</strong> · 2x Hackathon
                Podium Winner.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                Contact Daksh
              </button>
            </div>
          </div>
        </Panel>
      )}

      {/* Hero Workspace Panel */}
      <Panel className="relative overflow-hidden p-6 sm:p-8">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {personal.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {personal.location}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                {personal.designation}
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-sm font-medium text-[var(--accent)]">
                {personal.greeting}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.12] text-[var(--text-primary)]">
                {personal.headline}
              </h1>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {personal.intro}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-95 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => handleExternalOrPlaceholder(personal.githubUrl, 'GitHub')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </button>

              <button
                type="button"
                onClick={() => handleExternalOrPlaceholder(personal.linkedinUrl, 'LinkedIn')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </button>
            </div>
          </div>

          {/* Compact Workspace Telemetry */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 shrink-0 lg:w-52">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Projects
              </div>
              <div className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                {PROJECTS.length} Tracked
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Hackathons
              </div>
              <div className="mt-0.5 font-display text-lg font-bold text-[var(--accent)]">
                1st &amp; 2nd Place
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                CGPA
              </div>
              <div className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                {personal.cgpa}
              </div>
            </div>
          </div>
        </div>
      </Panel>

      {/* Bento Dashboard Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 1. Featured Projects (7 cols) */}
        <Panel className="p-5 lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Featured Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
            >
              All {PROJECTS.length} projects
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-left hover:border-[var(--accent-border)] transition-all"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-main)]">
                  <img
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                        {project.title}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>
                    <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Panel>

        {/* Right Stack: Currently Building + Technical Snapshot (5 cols) */}
        <div className="space-y-5 lg:col-span-5">
          {/* 2. Currently Building */}
          <Panel
            interactive
            onClick={() => onOpenProject(activeProject.id)}
            className="p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Currently Building
                </h2>
              </div>
              <StatusBadge status={activeProject.status} />
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 mb-3.5">
              <div className="font-mono text-[11px] text-[var(--accent)] mb-1">ACTIVE PROJECT</div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {activeProject.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {personal.currentlyBuilding.focus}
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                Exploring Now
              </div>
              <div className="flex flex-wrap gap-1.5">
                {personal.currentlyBuilding.exploring.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-sidebar)] px-2 py-1 text-[11px] text-[var(--text-primary)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Panel>

          {/* 3. Technical Snapshot */}
          <Panel
            interactive
            onClick={() => onNavigate('tech-stack')}
            className="p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Technical Snapshot
                </h2>
              </div>
              <span className="font-mono text-xs text-[var(--accent)] flex items-center gap-1">
                Explore stack <ArrowRight className="h-3 w-3" />
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)] mb-1.5">
                  Languages
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)] mb-1.5">
                  Frameworks &amp; APIs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)] mb-1.5">
                  Databases
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {databases.map((db) => (
                    <span
                      key={db}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {db}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
        </div>

        {/* 4. Achievements (4 cols) */}
        <Panel
          interactive
          onClick={() => onNavigate('achievements')}
          className="p-5 lg:col-span-4"
        >
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Achievements
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--accent)]">
              {ACHIEVEMENTS.length} Wins · {CERTIFICATIONS.length} Certs
            </span>
          </div>

          <div className="space-y-2.5">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {ach.eventName}
                  </span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    {ach.position}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {ach.projectName} · {ach.institution}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        {/* 5. Developer Journey (4 cols) */}
        <Panel
          interactive
          onClick={() => onNavigate('about')}
          className="p-5 lg:col-span-4"
        >
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Developer Journey
              </h2>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
          </div>

          <div className="space-y-3 border-l border-[var(--border-strong)] pl-3.5 ml-1.5">
            {JOURNEY_TIMELINE.slice(0, 3).map((step) => (
              <div key={step.id} className="relative">
                <span
                  className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                  {step.period}
                </div>
                <div className="text-xs font-semibold text-[var(--text-primary)]">{step.title}</div>
                <div className="text-[11px] text-[var(--text-secondary)] line-clamp-1">
                  {step.subtitle}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* 6. Quick Links & Experiences (4 cols) */}
        <Panel className="p-5 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Quick Links
                </h2>
              </div>
              {!recruiterMode && (
                <button
                  type="button"
                  onClick={() => onNavigate('wrapped')}
                  className="font-mono text-xs text-[var(--accent)] hover:underline"
                >
                  Open Wrapped →
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleExternalOrPlaceholder(personal.githubUrl, 'GitHub')}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                  GitHub
                </span>
                <ExternalLink className="h-3 w-3 text-[var(--text-secondary)]" />
              </button>

              <button
                type="button"
                onClick={() => handleExternalOrPlaceholder(personal.linkedinUrl, 'LinkedIn')}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  LinkedIn
                </span>
                <ExternalLink className="h-3 w-3 text-[var(--text-secondary)]" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Resume
                </span>
                <ArrowRight className="h-3 w-3 text-[var(--text-secondary)]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Email
                </span>
                <ArrowRight className="h-3 w-3 text-[var(--text-secondary)]" />
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Verified live showcase</span>
            <a
              href="https://aws-lemon-pi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[var(--accent)] hover:underline"
            >
              LearnLens Live
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </Panel>
      </div>
    </div>
  );
}
