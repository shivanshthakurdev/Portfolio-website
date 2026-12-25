import {motion} from 'framer-motion';
import {Code2, Cpu, TerminalSquare, Workflow} from 'lucide-react';
import {skillCategories} from '../data/content';

const categoryIcons = [Code2, Workflow, TerminalSquare, Cpu];

export function SkillsSection() {
  return (
    <section id="skills" className="section-rule bg-[#080A09]/72 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#79DCC1]">Tech Stack</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
            Tools I{' '}
            <em className="italic font-medium text-[#79DCC1]">Work With.</em>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A3A7A4]">
            Languages, automation platforms, and development tools I use to
            explore ideas and build practical software.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[idx % categoryIcons.length];
            return (
              <motion.div
                key={category.title}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-2xl border border-white/[0.09] bg-[#141716] p-6 transition-colors duration-200 hover:border-[#79DCC1]/35"
              >
                <div className="flex items-center justify-between gap-3">
                  <Icon
                    className="h-4 w-4 text-[#79DCC1] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-[#A3A7A4]/75 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-medium text-[#F5F4F0]">
                  {category.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A7A4]">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                  {category.items.map((tool) => (
                    <li
                      key={tool}
                      className="flex items-center gap-2.5 text-sm text-[#F5F4F0]/90 transition-colors hover:text-[#79DCC1]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#79DCC1]/70 shrink-0"
                      />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
