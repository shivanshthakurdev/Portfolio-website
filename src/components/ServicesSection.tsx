import {motion} from 'framer-motion';
import {ArrowUpRight, Globe, Plug, Sparkles, Workflow} from 'lucide-react';
import {services, type ServiceItem} from '../data/content';

interface ServicesSectionProps {
  onDiscussService: (topic: string) => void;
}

function getServiceIcon(iconKey: ServiceItem['iconKey']) {
  switch (iconKey) {
    case 'globe':
      return Globe;
    case 'workflow':
      return Workflow;
    case 'sparkles':
      return Sparkles;
    case 'plug':
      return Plug;
  }
}

export function ServicesSection({onDiscussService}: ServicesSectionProps) {
  return (
    <section id="services" className="section-rule bg-[#080A09]/72 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#79DCC1]">Services</p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
              Practical Engineering for{' '}
              <em className="italic font-medium text-[#79DCC1]">
                Modern Operations.
              </em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A7A4]">
            Focused offerings spanning responsive websites, workflow automation,
            AI-assisted systems, and reliable tool integrations.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = getServiceIcon(service.iconKey);
            return (
              <motion.article
                key={service.index}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#141716] p-7 transition-colors duration-200 hover:border-[#79DCC1]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#79DCC1] tabular-nums">
                      Service {service.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111412] text-[#79DCC1] transition-colors group-hover:border-[#79DCC1]/30">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium tracking-[-0.01em] text-[#F5F4F0]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A3A7A4] max-w-[54ch]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/[0.07] pt-5 text-sm text-[#F5F4F0]/85">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[#79DCC1]/75 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onDiscussService(service.whatsappTopic)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#79DCC1] transition-colors hover:text-[#93E6CF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] rounded-sm"
                  >
                    <span>Discuss a Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
