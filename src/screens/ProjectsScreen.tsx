import { useMemo, useState } from 'react';
import { ArrowUpRight, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ProjectCategory } from '../types/portfolio';
import { Panel, SectionHeader, StatusBadge } from '../components/ui/Primitives';

type SortOption = 'featured' | 'title' | 'status';

export function ProjectsScreen({
  onOpenProject
}: {
  onOpenProject: (projectId: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const [activeTech, setActiveTech] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const allTechOptions = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Projects' || project.categories.includes(activeCategory);

      const matchesTech =
        activeTech === 'All' || project.technologies.includes(activeTech);

      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTech && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return a.sortOrder - b.sortOrder;
    });
  }, [searchQuery, activeCategory, activeTech, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All Projects');
    setActiveTech('All');
    setSortBy('featured');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Screen 03 // Digital Asset Library"
        title="Project Library"
        description="Explore production deployments, hackathon prototypes, simulation engines, and planned engineering concepts."
        rightSlot={
          <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--accent)]">{filteredProjects.length}</span>
            <span>of {PROJECTS.length} projects</span>
          </div>
        }
      />

      {/* Search, Tech Filter & Sorting Toolbar */}
      <Panel className="p-4 space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, description, or tech..."
              aria-label="Search projects"
              className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] pl-9 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="tech-filter">
              Filter by technology
            </label>
            <div className="relative">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--accent)]" />
              <select
                id="tech-filter"
                value={activeTech}
                onChange={(e) => setActiveTech(e.target.value)}
                className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] pl-8 pr-3 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                {allTechOptions.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech === 'All' ? 'Technology: All' : tech}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="project-sort">
              Sort projects
            </label>
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--accent)]" />
              <select
                id="project-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] pl-8 pr-3 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="featured">Sort: Featured Order</option>
                <option value="title">Sort: Title (A–Z)</option>
                <option value="status">Sort: Status</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Panel>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <Panel className="p-10 text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects match the active search or filter criteria.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)]"
          >
            Reset Filters
          </button>
        </Panel>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent-border)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            >
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="relative aspect-[16/9.5] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-main)] text-left focus-visible:outline-none"
                aria-label={`Open case study for ${project.title}`}
              >
                <img
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {/* Hover detail preview overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-3.5 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="font-mono text-[10px] uppercase text-[#A3E635]">
                    Problem Solved
                  </div>
                  <p className="line-clamp-2 text-xs text-white/95 mt-0.5">
                    {project.problemStatement}
                  </p>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                      {project.primaryCategory}
                    </div>
                    <h2 className="font-display text-lg font-bold text-[var(--text-primary)] mt-0.5">
                      {project.title}
                    </h2>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 mt-1 border-t border-[var(--border)] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    Case Study
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
