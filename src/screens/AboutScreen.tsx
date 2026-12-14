import { BookOpen, Compass, Cpu, GraduationCap, Lightbulb, MapPin, Target } from 'lucide-react';
import { JOURNEY_TIMELINE, PORTFOLIO_CONFIG } from '../data/portfolioData';
import { Panel, SectionHeader } from '../components/ui/Primitives';

export function AboutScreen() {
  const { personal, education } = PORTFOLIO_CONFIG;

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Screen 02 // Profile Workspace"
        title="About Me"
        description="Background, engineering principles, academic focus, and career direction."
      />

      {/* Profile Header + Biography Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Profile Card */}
        <Panel className="p-5 lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="aspect-square w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
              <img
                src={personal.profileImage}
                alt={personal.profileAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {personal.name}
              </h2>
              <p className="font-mono text-xs text-[var(--accent)] mt-0.5">
                {personal.designation}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{personal.location}</span>
              </div>
            </div>
          </div>

          <dl className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs">
            <div className="flex justify-between gap-3 px-3.5 py-2.5">
              <dt className="text-[var(--text-secondary)]">Degree</dt>
              <dd className="font-semibold text-[var(--text-primary)] text-right">
                {education.degree}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-3.5 py-2.5">
              <dt className="text-[var(--text-secondary)]">Branch</dt>
              <dd className="font-semibold text-[var(--text-primary)] text-right">
                {education.branch}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-3.5 py-2.5">
              <dt className="text-[var(--text-secondary)]">Academic Status</dt>
              <dd className="font-semibold text-[var(--text-primary)] text-right">
                {education.status}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-3.5 py-2.5">
              <dt className="text-[var(--text-secondary)]">CGPA</dt>
              <dd className="font-semibold text-[var(--accent)] text-right">
                {personal.cgpa}
                <span className="block font-normal text-[10px] text-[var(--text-secondary)]">
                  {personal.cgpaNote}
                </span>
              </dd>
            </div>
          </dl>
        </Panel>

        {/* Biography & Philosophy */}
        <div className="space-y-5 lg:col-span-8">
          <Panel className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Biography &amp; Academic Background
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {personal.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[var(--accent)] mb-1.5">
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Development Philosophy</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {personal.philosophy}
              </p>
            </div>
          </Panel>

          {/* Technical & Career Interests */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Panel className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                  Technical Interests
                </h3>
              </div>
              <ul className="space-y-2">
                {personal.technicalInterests.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                  Career Interests
                </h3>
              </div>
              <ul className="space-y-2">
                {personal.careerInterests.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </div>

      {/* Personal Timeline */}
      <Panel className="p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Personal Engineering Timeline
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
            {education.institution}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_TIMELINE.map((milestone) => (
            <div
              key={milestone.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 flex flex-col justify-between gap-2"
            >
              <div>
                <span className="inline-block rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                  {milestone.period}
                </span>
                <h3 className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                  {milestone.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--accent)]">
                  {milestone.subtitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
