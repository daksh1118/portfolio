import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  ShieldAlert,
  TrendingUp,
  UserCheck,
  Workflow
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { Modal } from '../components/ui/Modal';
import { Panel, StatusBadge } from '../components/ui/Primitives';

export function ProjectDetailsScreen({
  project,
  onBack,
  onOpenProject,
  onShowToast
}: {
  project: ProjectItem;
  onBack: () => void;
  onOpenProject: (projectId: string) => void;
  onShowToast: (msg: string) => void;
}) {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject = currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  const handleLink = (url: string, label: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onShowToast(`${label} for ${project.title} is pending verification in portfolioData.ts.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
          Back to Projects
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleLink(project.githubUrl, 'GitHub Repository')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub Repository
          </button>

          <button
            type="button"
            onClick={() => handleLink(project.liveUrl, 'Live Demo')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              project.liveUrl
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-95'
                : 'border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
            }`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {project.liveUrl ? 'Open Live Demo' : 'Live Demo Pending'}
          </button>
        </div>
      </div>

      {/* Hero Cover + Summary */}
      <Panel className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg-main)]">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  {project.primaryCategory}
                </span>
                <StatusBadge status={project.status} />
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.shortDescription}
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Panel>

      {/* Problem & Proposed Solution */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Panel className="p-5 space-y-2.5">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            01 // Problem Statement
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problemStatement}
          </p>
        </Panel>

        <Panel className="p-5 space-y-2.5">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            02 // Proposed Solution
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.proposedSolution}
          </p>
        </Panel>
      </div>

      {/* Key Features & Individual Contribution */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Panel className="p-5 lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Key Features
            </h2>
          </div>
          <ul className="space-y-2">
            {project.keyFeatures.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5 lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Individual Contribution
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.individualContribution}
          </p>
        </Panel>
      </div>

      {/* Architecture Overview */}
      <Panel className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent)]" />
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            Architecture Overview
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          {project.architectureOverview.summary}
        </p>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {project.architectureOverview.layers.map((layer, idx) => (
            <div
              key={layer.layer}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
            >
              <div className="font-mono text-[10px] text-[var(--accent)] mb-1">
                LAYER 0{idx + 1}
              </div>
              <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                {layer.layer}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      {/* Development Process, Challenges & Results */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Panel className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Workflow className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Development Process
            </h2>
          </div>
          <ol className="space-y-2.5">
            {project.developmentProcess.map((step, i) => (
              <li key={step} className="flex gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <span className="font-mono font-semibold text-[var(--accent)]">0{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Challenges &amp; Solutions
            </h2>
          </div>
          <div className="space-y-3">
            {project.challengesAndSolutions.map((item) => (
              <div
                key={item.challenge}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-xs space-y-1.5"
              >
                <div className="font-semibold text-[var(--text-primary)]">
                  Challenge: <span className="font-normal text-[var(--text-secondary)]">{item.challenge}</span>
                </div>
                <div className="font-semibold text-[var(--accent)]">
                  Solution: <span className="font-normal text-[var(--text-primary)]">{item.solution}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Results &amp; Impact
            </h2>
          </div>
          <ul className="space-y-2">
            {project.resultsAndImpact.map((res) => (
              <li key={res} className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Screenshots & Visual Previews */}
      <Panel className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Project Previews &amp; Screenshots
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            Click image to expand
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.screenshots.map((shot) => (
            <button
              key={shot.caption}
              type="button"
              onClick={() => setLightboxImage(shot)}
              className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-left hover:border-[var(--accent-border)] transition-colors"
            >
              <div className="aspect-[16/9.5] overflow-hidden border-b border-[var(--border)]">
                <img
                  src={shot.src}
                  alt={shot.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-3 text-xs text-[var(--text-secondary)]">{shot.caption}</div>
            </button>
          ))}
        </div>
      </Panel>

      {/* Next / Prev Case Study Switcher */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {prevProject ? (
          <button
            type="button"
            onClick={() => onOpenProject(prevProject.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Prev: {prevProject.title}</span>
          </button>
        ) : (
          <div />
        )}

        {nextProject && (
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
          </button>
        )}
      </div>

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(lightboxImage)}
        onClose={() => setLightboxImage(null)}
        title={project.title}
        subtitle={lightboxImage?.caption}
        maxWidth="max-w-4xl"
      >
        {lightboxImage && (
          <div className="overflow-hidden rounded-xl border border-[var(--border)]">
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full h-auto"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
