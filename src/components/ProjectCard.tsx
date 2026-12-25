import {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight, BookOpen, Layers} from 'lucide-react';
import type {ProjectItem} from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onViewProject: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
  onViewProject,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const reverse = index % 2 === 1;

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141716] transition-colors duration-200 hover:border-white/[0.18]"
    >
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Visual Preview Side */}
        <div
          className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] lg:col-span-6 overflow-hidden bg-[#0D100E] ${
            reverse ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#111412] px-6 text-center">
              <Layers className="h-7 w-7 text-[#79DCC1]/70 mb-3" aria-hidden="true" />
              <p className="font-serif text-lg text-[#F5F4F0]">{project.title}</p>
              <p className="mt-1 text-xs text-[#A3A7A4]">{project.categoryLabel}</p>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080A09]/85 via-[#080A09]/35 to-transparent"
          />
          <p className="absolute inset-x-4 bottom-3 text-[11px] text-[#F5F4F0]/80">
            {project.imageCaption}
          </p>
        </div>

        {/* Content Side */}
        <div
          className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 ${
            reverse ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            {/* Clean unboxed metadata separated by typographic dots */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A3A7A4]">
              <span className="font-mono text-[#79DCC1] tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F5F4F0]/80">{project.status}</span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.2] tracking-[-0.015em] text-[#F5F4F0]">
              {project.title}
            </h3>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A3A7A4] max-w-[54ch]">
              {project.shortDescription}
            </p>

            {/* Unboxed technology stack line */}
            <div className="mt-6 border-t border-white/[0.07] pt-4">
              <p className="text-xs font-mono text-[#A3A7A4]/90 leading-relaxed">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#79DCC1] px-4 py-2 text-xs sm:text-sm font-semibold text-[#080A09] transition-colors hover:bg-[#93E6CF] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>View Case Study</span>
            </button>

            <button
              type="button"
              onClick={() => onViewProject(project)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-transparent px-4 py-2 text-xs sm:text-sm font-medium text-[#F5F4F0] transition-colors hover:border-[#79DCC1]/50 hover:text-[#79DCC1] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
