import {motion} from 'framer-motion';
import {processSteps} from '../data/content';

export function ProcessTimeline() {
  return (
    <section id="process" className="section-rule bg-[#0B0E0C]/76 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#79DCC1]">How I Work</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
            From Idea to{' '}
            <em className="italic font-medium text-[#79DCC1]">
              Working Solution.
            </em>
          </h2>
        </div>

        {/* Desktop horizontal timeline / Mobile vertical timeline */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connecting rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-white/[0.1]"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 lg:pl-0"
              >
                {/* Mobile vertical connecting rule */}
                {idx < processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute left-[17px] top-10 -bottom-8 w-px bg-white/[0.1]"
                  />
                )}

                <div className="absolute left-0 top-0 lg:static flex h-9 w-9 items-center justify-center rounded-full border border-[#79DCC1]/45 bg-[#111412] font-mono text-xs text-[#79DCC1] tabular-nums">
                  {step.number}
                </div>

                <h3 className="lg:mt-6 font-serif text-2xl font-medium text-[#F5F4F0]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A3A7A4] max-w-[28ch]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
