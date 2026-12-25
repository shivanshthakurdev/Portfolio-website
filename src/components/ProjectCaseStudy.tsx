import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, ArrowUpRight, Layers, X} from 'lucide-react';
import type {ProjectItem} from '../data/projects';
import {GitHubIcon} from './SocialIcons';

interface ProjectCaseStudyProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (message: string) => void;
  onDiscussProject: (projectTitle: string) => void;
}

export function ProjectCaseStudy({
  project,
  onClose,
  onNotify,
  onDiscussProject,
}: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleLinkAction = (url: string, label: string) => {
    if (!url.trim()) {
      onNotify(`${label} is not linked yet. Update this URL in src/data/projects.ts when ready.`);
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 14, scale: 0.98}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0F1210] shadow-[0_32px_100px_rgba(0,0,0,0.7)]"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.09] bg-[#111412] px-6 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#A3A7A4]">
                  <span className="font-mono text-[#79DCC1] tabular-nums">
                    Case Study {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F5F4F0]/85">{project.status}</span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#F5F4F0]"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-[#A3A7A4] transition-colors hover:border-[#79DCC1]/50 hover:text-[#F5F4F0] shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="overflow-y-auto px-6 py-7 sm:px-9 sm:py-8 space-y-10">
              {/* Preview Banner */}
              <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#141716]">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0D0B]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[#A3A7A4]">
                  <span>{project.imageCaption}</span>
                  <span className="font-mono text-[#79DCC1]">
                    Status: {project.status}
                  </span>
                </div>
              </div>

              {/* 1. Project Overview */}
              <section>
                <h3 className="font-mono text-xs text-[#79DCC1]">
                  01. Project Overview
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F5F4F0]/90 max-w-[68ch]">
                  {project.overview}
                </p>
              </section>

              {/* 2 & 3. Problem & Proposed Solution */}
              <section className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs text-[#79DCC1]">
                    02. Problem Statement
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A7A4]">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs text-[#79DCC1]">
                    03. Proposed Solution
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A7A4]">
                    {project.proposedSolution}
                  </p>
                </div>
              </section>

              {/* 4. How It Works */}
              <section className="border-t border-white/[0.08] pt-8">
                <h3 className="font-mono text-xs text-[#79DCC1]">
                  04. How It Works
                </h3>
                <ol className="mt-4 space-y-3">
                  {project.howItWorks.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A3A7A4]"
                    >
                      <span className="font-mono text-xs text-[#79DCC1] mt-1 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 5. Workflow / Architecture Diagram */}
              <section className="border-t border-white/[0.08] pt-8">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#79DCC1]" aria-hidden="true" />
                  <h3 className="font-mono text-xs text-[#79DCC1]">
                    05. Workflow &amp; Architecture Direction
                  </h3>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architectureNodes.map((node, i) => (
                    <div
                      key={node.step}
                      className="relative rounded-xl border border-white/[0.09] bg-[#141716] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#79DCC1] tabular-nums">
                          {node.step}
                        </span>
                        {i < project.architectureNodes.length - 1 && (
                          <ArrowRight
                            className="hidden lg:block h-3.5 w-3.5 text-[#A3A7A4]/50"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-2.5 text-sm font-medium text-[#F5F4F0]">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A3A7A4]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6 & 7. Technology Stack & Gallery Notes */}
              <section className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs text-[#79DCC1]">
                    06. Technology Stack
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F4F0]/90 font-mono">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs text-[#79DCC1]">
                    07. Screenshots &amp; Demo Gallery
                  </h3>
                  <div className="mt-3 space-y-2">
                    {project.galleryNotes.map((note) => (
                      <p
                        key={note.label}
                        className="text-sm leading-relaxed text-[#A3A7A4]"
                      >
                        <strong className="text-[#F5F4F0] font-medium">
                          {note.label}:
                        </strong>{' '}
                        {note.caption}
                      </p>
                    ))}
                  </div>
                </div>
              </section>

              {/* 8, 9 & 10. Status, Live Demo & GitHub */}
              <section className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-7">
                <div>
                  <p className="font-mono text-xs text-[#A3A7A4]">
                    Project Status
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F4F0]">
                    {project.status}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkAction(project.liveDemoUrl, 'Live demo')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/[0.12] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5F4F0] transition-colors hover:border-[#79DCC1]/50 hover:text-[#79DCC1] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>
                      {project.liveDemoUrl ? 'Live Demo' : 'Live Demo (Pending)'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLinkAction(project.githubUrl, 'GitHub repository')
                    }
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/[0.12] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5F4F0] transition-colors hover:border-[#79DCC1]/50 hover:text-[#79DCC1] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>
                      {project.githubUrl ? 'GitHub Repo' : 'GitHub (Pending)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const title = project.title;
                      onClose();
                      onDiscussProject(title);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#79DCC1] px-4 py-2 text-xs sm:text-sm font-semibold text-[#080A09] transition-colors hover:bg-[#93E6CF] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Ask About This Project</span>
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
