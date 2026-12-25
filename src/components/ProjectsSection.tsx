import {useMemo, useState} from 'react';
import {
  projectFilterOptions,
  projects,
  type ProjectFilter,
  type ProjectItem,
} from '../data/projects';
import {ProjectCard} from './ProjectCard';

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
  onNotify: (message: string) => void;
}

export function ProjectsSection({
  onOpenCaseStudy,
  onNotify,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.filterTags.includes(activeFilter));
  }, [activeFilter]);

  const handleViewProject = (project: ProjectItem) => {
    if (project.liveDemoUrl.trim()) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenCaseStudy(project);
    onNotify('Live URL is pending — opened the project overview and architecture notes instead.');
  };

  return (
    <section id="projects" className="section-rule bg-[#0B0E0C]/76 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#79DCC1]">Selected Work</p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
              Things I&apos;ve{' '}
              <em className="italic font-medium text-[#79DCC1]">Built.</em>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A3A7A4]">
              Some ideas, some experiments, and some solutions built to solve
              real problems.
            </p>
          </div>

          {/* Interactive Filter Segmented Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.09] bg-[#111412] p-1"
          >
            {projectFilterOptions.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] ${
                    isSelected
                      ? 'bg-[#79DCC1] text-[#080A09] font-semibold'
                      : 'text-[#A3A7A4] hover:text-[#F5F4F0]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenCaseStudy={onOpenCaseStudy}
              onViewProject={handleViewProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
