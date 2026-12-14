import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  Rocket,
  RotateCcw,
  Sparkles,
  Trophy,
  X
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PORTFOLIO_CONFIG,
  PROJECTS,
  TECH_CATEGORIES,
  VERIFIED_TECH_LIST
} from '../data/portfolioData';

export function DeveloperWrappedScreen({
  onExit,
  onOpenProject
}: {
  onExit: () => void;
  onOpenProject: (projectId: string) => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);

  const deployedCount = PROJECTS.filter((p) => p.status === 'Deployed').length;
  const inProgressCount = PROJECTS.filter((p) => p.status === 'In Progress').length;
  const plannedCount = PROJECTS.filter((p) => p.status === 'Planned').length;
  const learnLens = PROJECTS.find((p) => p.id === 'learnlens') || PROJECTS[0];

  const slides = [
    {
      id: 'intro',
      kicker: '01 / 07 · Developer Intro',
      icon: Sparkles,
      stat: PORTFOLIO_CONFIG.personal.initials,
      headline: `Hey, I'm ${PORTFOLIO_CONFIG.personal.name}.`,
      body: `${PORTFOLIO_CONFIG.education.degree} student in ${PORTFOLIO_CONFIG.personal.location} building practical full-stack and AI-assisted applications.`,
      chips: [PORTFOLIO_CONFIG.personal.location, PORTFOLIO_CONFIG.personal.cgpa + ' CGPA']
    },
    {
      id: 'tech',
      kicker: '02 / 07 · Technologies Explored',
      icon: Code2,
      stat: String(VERIFIED_TECH_LIST.length),
      headline: `${VERIFIED_TECH_LIST.length} verified technologies across ${TECH_CATEGORIES.length} engineering domains.`,
      body: 'Spanning Java, Python, JavaScript, TypeScript, C, React, FastAPI, SQL, MongoDB, Firebase, Power BI, Tableau, and Oracle Cloud.',
      chips: ['React & TypeScript', 'Python & FastAPI', 'Firebase & SQL', 'Data Visualization']
    },
    {
      id: 'projects',
      kicker: '03 / 07 · Projects Built',
      icon: FolderGit2,
      stat: String(PROJECTS.length),
      headline: `${PROJECTS.length} software projects across AI, Healthcare, 5G, Campus & B2B.`,
      body: `${deployedCount} Deployed · ${inProgressCount} In Progress · ${plannedCount} Planned. Every project status is tracked honestly from concept to production.`,
      chips: PROJECTS.map((p) => p.title)
    },
    {
      id: 'hackathons',
      kicker: '04 / 07 · Hackathon Participation',
      icon: Trophy,
      stat: String(ACHIEVEMENTS.length),
      headline: 'High-velocity building in 24-hour & campus hackathon sprints.',
      body: 'Competed at Gopalan College of Engineering and Management (GCEM Hacks 4.0) and Presidency University, Bengaluru (AWS Student Builder Group).',
      chips: ['24-Hour National Hackathon', 'Architecture & Pitch Deck', 'Accessibility Focus']
    },
    {
      id: 'achievements',
      kicker: '05 / 07 · Major Achievements',
      icon: Award,
      stat: '1st & 2nd',
      headline: `Podium finishes + ${CERTIFICATIONS.length} technical certifications.`,
      body: '1st Place at GCEM Hacks 4.0, 2nd Place at AWS Student Builder Group Hackathon, alongside Oracle Cloud, Oracle AI Foundations, DSA in C, and Kaggle AI.',
      chips: ['GCEM Hacks 4.0 · #1', 'AWS Hackathon · #2', 'Oracle Cloud & AI']
    },
    {
      id: 'flagship',
      kicker: '06 / 07 · Most Significant Project',
      icon: Rocket,
      stat: 'LIVE',
      headline: learnLens.title,
      body: 'An AI-powered accessible learning workspace featuring dyslexia-friendly reading modes, ADHD focus controls, AI summaries, and interactive quizzes—deployed on Vercel.',
      chips: learnLens.technologies,
      actionLabel: 'Inspect LearnLens Case Study',
      liveUrl: learnLens.liveUrl,
      projectId: learnLens.id
    },
    {
      id: 'future',
      kicker: '07 / 07 · Future Development Goals',
      icon: Sparkles,
      stat: 'NEXT',
      headline: 'Scaling into internships, production systems & applied AI.',
      body: `Focused on ${PORTFOLIO_CONFIG.personal.currentlyBuilding.exploring.join(', ')}. ${PORTFOLIO_CONFIG.personal.availability}.`,
      chips: PORTFOLIO_CONFIG.personal.careerInterests
    }
  ];

  const currentSlide = slides[slideIndex];
  const Icon = currentSlide.icon;

  const goNext = () => setSlideIndex((i) => Math.min(slides.length - 1, i + 1));
  const goPrev = () => setSlideIndex((i) => Math.max(0, i - 1));
  const replay = () => setSlideIndex(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-8 relative overflow-hidden">
      {/* Subtle geometric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 15%, var(--accent) 0%, transparent 42%)'
        }}
        aria-hidden="true"
      />

      {/* Top Bar: Progress Segments & Exit */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Developer Wrapped · Recap</span>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          >
            <X className="h-3.5 w-3.5" />
            Exit to Dashboard
          </button>
        </div>

        {/* Clickable progress bar */}
        <div className="grid grid-cols-7 gap-1.5" role="tablist" aria-label="Wrapped slides">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              aria-label={`Slide ${idx + 1}: ${s.kicker}`}
              onClick={() => setSlideIndex(idx)}
              className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden"
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: idx <= slideIndex ? '100%' : '0%',
                  backgroundColor: 'var(--accent)'
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Slide Content */}
      <div className="relative z-10 my-8 flex-1 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <Icon className="h-4 w-4 text-[var(--accent)]" />
              <span>{currentSlide.kicker}</span>
            </div>

            <div className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[var(--accent)]">
              {currentSlide.stat}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-[var(--text-primary)]">
              {currentSlide.headline}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {currentSlide.body}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {currentSlide.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {currentSlide.projectId && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenProject(currentSlide.projectId!)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
                >
                  {currentSlide.actionLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {currentSlide.liveUrl && (
                  <a
                    href={currentSlide.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Live Deployment
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Slide Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={slideIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous
          </button>

          {slideIndex < slides.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Experience
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
          <span>Use ← / → keys</span>
          <span>
            {slideIndex + 1} / {slides.length}
          </span>
        </div>
      </div>
    </div>
  );
}
