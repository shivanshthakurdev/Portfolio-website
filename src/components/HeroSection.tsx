import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, ArrowUpRight, Mail} from 'lucide-react';
import {siteConfig, socialLinks} from '../data/portfolioConfig';
import {TerminalWindow} from './TerminalWindow';
import {GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon} from './SocialIcons';

interface HeroSectionProps {
  onWhatsAppClick: (topic?: string) => void;
  onEmailClick: () => void;
  onResumeClick: () => void;
}

export function HeroSection({
  onWhatsAppClick,
  onEmailClick,
  onResumeClick,
}: HeroSectionProps) {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % siteConfig.heroRotatingLines.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden hero-atmosphere pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Hierarchy */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="mb-5 text-sm font-medium text-[#79DCC1] tracking-[0.01em]">
              {siteConfig.availabilityLabel}
            </p>

            <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.15rem)] font-medium leading-[1.09] tracking-[-0.02em] text-[#F5F4F0] text-balance">
              Building{' '}
              <em className="italic font-medium text-[#79DCC1]">
                Digital Experiences
              </em>{' '}
              &amp; Intelligent{' '}
              <em className="italic font-medium text-[#79DCC1]">
                Automations.
              </em>
            </h1>

            {/* Subtle rotating focus line */}
            <div className="mt-5 h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={siteConfig.heroRotatingLines[lineIndex]}
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
                  className="font-mono text-sm text-[#F5F4F0]/90 tracking-[0.01em]"
                >
                  {siteConfig.heroRotatingLines[lineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#A3A7A4]">
              {siteConfig.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#79DCC1] px-6 py-2.5 text-sm font-semibold text-[#080A09] transition-colors duration-200 hover:bg-[#93E6CF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A09]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onWhatsAppClick()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#111412] px-6 py-2.5 text-sm font-medium text-[#F5F4F0] transition-colors duration-200 hover:border-[#79DCC1]/55 hover:text-[#79DCC1] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#79DCC1]" />
                <span>Let&apos;s Talk</span>
              </button>
            </div>

            {/* Social Links & Resume */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-[#A3A7A4]">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#79DCC1] whitespace-nowrap shrink-0"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile (opens in new tab)"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#79DCC1] whitespace-nowrap shrink-0"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#79DCC1] whitespace-nowrap shrink-0"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <button
                type="button"
                onClick={onEmailClick}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#79DCC1] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </button>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#79DCC1] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Compact Side Portrait + Interactive Developer Terminal */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Compact Portrait Card on First View */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.1] bg-[#0D100E]/90 p-3 backdrop-blur-sm shadow-[0_14px_40px_rgba(0,0,0,0.4)]">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#79DCC1]/30 bg-[#141716]">
                <img
                  src={siteConfig.profilePhoto}
                  alt="Portrait of Shivansh"
                  className="h-full w-full object-cover object-[76%_20%]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg font-medium leading-tight text-[#F5F4F0]">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#A3A7A4]">
                  Automation Engineer &amp; Web Developer
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[#79DCC1] truncate">
                  {socialLinks.email}
                </p>
              </div>
            </div>

            <div className="flex-1">
              <TerminalWindow />
            </div>
          </motion.div>
        </div>

        {/* Clean Discipline Row Below Split */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-mono text-[#79DCC1]">01</p>
            <p className="mt-1.5 text-sm font-medium text-[#F5F4F0]">
              Web Development
            </p>
            <p className="mt-1 text-sm text-[#A3A7A4]">
              Responsive websites, landing pages, and clean interfaces.
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#79DCC1]">02</p>
            <p className="mt-1.5 text-sm font-medium text-[#F5F4F0]">
              Business Automation
            </p>
            <p className="mt-1 text-sm text-[#A3A7A4]">
              n8n workflows, WhatsApp flows, and API connections.
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#79DCC1]">03</p>
            <p className="mt-1.5 text-sm font-medium text-[#F5F4F0]">
              AI Solutions
            </p>
            <p className="mt-1 text-sm text-[#A3A7A4]">
              Practical AI assistants built around real operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
