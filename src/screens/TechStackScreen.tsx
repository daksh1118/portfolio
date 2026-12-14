import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PROJECTS, TECH_CATEGORIES, VERIFIED_TECH_LIST } from '../data/portfolioData';
import { TechCategory } from '../types/portfolio';
import { Panel, SectionHeader } from '../components/ui/Primitives';
import { TechIcon } from '../components/ui/TechIcon';

export function TechStackScreen({
  onOpenProject
}: {
  onOpenProject: (projectId: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TechCategory>('All');
  const [query, setQuery] = useState('');

  const projectMap = useMemo(() => {
    const map = new Map<string, string>();
    PROJECTS.forEach((p) => map.set(p.id, p.title));
    return map;
  }, []);

  const categoriesToRender = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cats = selectedCategory === 'All' ? TECH_CATEGORIES : [selectedCategory];

    return cats
      .map((category) => {
        const items = VERIFIED_TECH_LIST.filter((tech) => {
          if (tech.category !== category) return false;
          if (!q) return true;
          return (
            tech.name.toLowerCase().includes(q) ||
            tech.description.toLowerCase().includes(q) ||
            tech.category.toLowerCase().includes(q)
          );
        });
        return { category, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Screen 05 // Engineering Stack"
        title="Tech Stack"
        description="Verified languages, frameworks, databases, AI tools, and analytics technologies mapped directly to projects."
        rightSlot={
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--accent)]">{VERIFIED_TECH_LIST.length}</span>{' '}
            verified technologies
          </div>
        }
      />

      {/* Filter & Search Panel */}
      <Panel className="p-4 space-y-3">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter technologies (e.g., React, Python, SQL)..."
            aria-label="Filter technologies"
            className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] pl-9 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear technology search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by tech category">
          {(['All', ...TECH_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Panel>

      {/* Grouped Tech Panels */}
      {categoriesToRender.length === 0 ? (
        <Panel className="p-8 text-center text-sm text-[var(--text-secondary)]">
          No technologies match "{query}".
        </Panel>
      ) : (
        <div className="space-y-6">
          {categoriesToRender.map((group) => (
            <section key={group.category} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {group.category}
                </h2>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {group.items.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tech) => (
                  <Panel
                    key={tech.id}
                    className="p-4 flex flex-col justify-between gap-3 hover:border-[var(--accent-border)]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                          <TechIcon iconKey={tech.iconKey} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                            {tech.name}
                          </h3>
                          <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                            {tech.category}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {tech.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[var(--border)]">
                      <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)] mb-1.5">
                        Project Associations
                      </div>
                      {tech.projectIds.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {tech.projectIds.map((pid) => (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => onOpenProject(pid)}
                              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                            >
                              <span>{projectMap.get(pid) || pid}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-[var(--text-secondary)]">
                          Core coursework &amp; certifications
                        </span>
                      )}
                    </div>
                  </Panel>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
