import { useEffect, useState } from 'react';
import { Award, Calendar, ExternalLink, FileBadge2, GraduationCap, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  JOURNEY_TIMELINE,
  PORTFOLIO_CONFIG
} from '../data/portfolioData';
import { AchievementItem, CertificationItem } from '../types/portfolio';
import { Modal } from '../components/ui/Modal';
import { Panel, SectionHeader } from '../components/ui/Primitives';

export function AchievementsEducationScreen({
  initialSection = 'all',
  onOpenProject
}: {
  initialSection?: 'all' | 'achievements' | 'education';
  onOpenProject: (projectId: string) => void;
}) {
  const [filterTab, setFilterTab] = useState<'all' | 'achievements' | 'education'>(initialSection);
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    setFilterTab(initialSection);
  }, [initialSection]);

  const { education } = PORTFOLIO_CONFIG;
  const showAchievements = filterTab === 'all' || filterTab === 'achievements';
  const showEducation = filterTab === 'all' || filterTab === 'education';

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Screen 06 // Recognition & Credentials"
        title="Achievements & Education"
        description="Hackathon wins, undergraduate Computer Science foundation, and technical certifications."
        rightSlot={
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'education', label: 'Education & Certs' }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  filterTab === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Achievements Section */}
      {showAchievements && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Hackathon Awards &amp; Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {ACHIEVEMENTS.map((ach) => (
              <Panel
                key={ach.id}
                className="p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-border)]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                          {ach.eventName}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">{ach.institution}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                      {ach.position}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {ach.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <span className="block font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                        Project
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {ach.projectName}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <span className="block font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                        Date
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                        <Calendar className="h-3 w-3 text-[var(--accent)]" />
                        {ach.date}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)]">
                  {ach.projectId ? (
                    <button
                      type="button"
                      onClick={() => onOpenProject(ach.projectId!)}
                      className="font-mono text-xs text-[var(--accent)] hover:underline"
                    >
                      Open {ach.projectName} Case Study →
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {ach.focusArea}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedAchievement(ach)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                  >
                    View Credential
                  </button>
                </div>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {/* Education & Timeline Section */}
      {showEducation && (
        <section className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Academic Education
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <Panel className="p-5 lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[var(--accent)]">{education.status}</div>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                      {education.degree}
                    </h3>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {education.branch}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {education.institution}{' '}
                      <span className="opacity-75">({education.institutionNote})</span>
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 text-right">
                    <div className="font-mono text-[10px] uppercase text-[var(--accent)]">CGPA</div>
                    <div className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {education.cgpa}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    Academic Highlights
                  </div>
                  <ul className="space-y-1.5">
                    {education.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>

              {/* Vertical Milestone Timeline */}
              <Panel className="p-5 lg:col-span-5">
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)] mb-4">
                  Academic &amp; Engineering Timeline
                </h3>
                <div className="space-y-4 border-l border-[var(--border-strong)] pl-4 ml-1.5">
                  {JOURNEY_TIMELINE.map((m) => (
                    <div key={m.id} className="relative">
                      <span
                        className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-card)] bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                        {m.period}
                      </div>
                      <div className="text-xs font-bold text-[var(--text-primary)]">{m.title}</div>
                      <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        {m.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FileBadge2 className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <Panel
                  key={cert.id}
                  className="p-4 flex flex-col justify-between gap-3 hover:border-[var(--accent-border)]"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <FileBadge2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {cert.name}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--border)] text-xs">
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {cert.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                    >
                      View Details
                    </button>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Achievement Credential Modal */}
      <Modal
        open={Boolean(selectedAchievement)}
        onClose={() => setSelectedAchievement(null)}
        title={selectedAchievement?.eventName || 'Achievement'}
        subtitle={
          selectedAchievement
            ? `${selectedAchievement.position} · ${selectedAchievement.institution}`
            : undefined
        }
      >
        {selectedAchievement && (
          <div className="space-y-4">
            {selectedAchievement.supportingImage && (
              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-main)]">
                <img
                  src={selectedAchievement.supportingImage}
                  alt={`${selectedAchievement.eventName} project preview`}
                  className="w-full h-auto"
                />
              </div>
            )}

            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
              <p>{selectedAchievement.description}</p>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-xs">
                <strong className="text-[var(--text-primary)]">Contribution: </strong>
                {selectedAchievement.contribution}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              {selectedAchievement.credentialUrl ? (
                <a
                  href={selectedAchievement.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Supporting Project URL
                </a>
              ) : (
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  Certificate / verification URL pending upload in portfolioData.ts
                </span>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Certification Modal */}
      <Modal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.name || 'Certification'}
        subtitle={selectedCert?.issuer}
      >
        {selectedCert && (
          <div className="space-y-4 text-sm">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--text-secondary)]">Issuing Organization</span>
                <span className="font-semibold text-[var(--text-primary)]">{selectedCert.issuer}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[var(--text-secondary)]">Completion Date</span>
                <span className="font-mono text-[var(--text-primary)]">{selectedCert.date}</span>
              </div>
            </div>

            {selectedCert.notes && (
              <p className="text-xs text-[var(--text-secondary)]">{selectedCert.notes}</p>
            )}

            <div className="flex justify-end">
              {selectedCert.credentialUrl ? (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verify Credential
                </a>
              ) : (
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  No external credential URL configured yet.
                </span>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
