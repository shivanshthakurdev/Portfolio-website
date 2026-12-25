import {motion} from 'framer-motion';
import {ArrowUpRight, Mail} from 'lucide-react';
import {socialLinks} from '../data/portfolioConfig';
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './SocialIcons';

interface ContactSectionProps {
  onWhatsAppClick: (topic?: string) => void;
  onEmailClick: () => void;
}

export function ContactSection({
  onWhatsAppClick,
  onEmailClick,
}: ContactSectionProps) {
  return (
    <section id="contact" className="section-rule bg-[#080A09]/72 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="text-center"
        >
          <p className="text-xs font-mono text-[#79DCC1]">Contact</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
            Have a Project in{' '}
            <em className="italic font-medium text-[#79DCC1]">Mind?</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-sm sm:text-base leading-relaxed text-[#A3A7A4]">
            Let&apos;s turn your idea into something useful. Reach out directly
            via WhatsApp, Gmail, or social media to discuss your project.
          </p>
        </motion.div>

        {/* Primary Direct Contact Actions */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => onWhatsAppClick()}
            className="flex min-h-[68px] items-center justify-between rounded-2xl border border-[#79DCC1]/40 bg-[#79DCC1]/10 px-6 py-4 text-left text-sm font-medium text-[#F5F4F0] backdrop-blur-sm transition-colors hover:bg-[#79DCC1]/18 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <WhatsAppIcon className="h-5 w-5 text-[#79DCC1] shrink-0" />
              <span className="min-w-0">
                <span className="block leading-tight">Chat on WhatsApp</span>
                <span className="mt-1 block font-mono text-xs text-[#79DCC1]">
                  {socialLinks.whatsappDisplay}
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#79DCC1] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onEmailClick}
            className="flex min-h-[68px] items-center justify-between rounded-2xl border border-white/[0.12] bg-[#141716]/90 px-6 py-4 text-left text-sm font-medium text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#79DCC1]/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <Mail className="h-5 w-5 text-[#79DCC1] shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block leading-tight">Send an Email</span>
                <span className="mt-1 block font-mono text-xs text-[#A3A7A4] truncate">
                  {socialLinks.email}
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#A3A7A4] shrink-0" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Official Social Profiles */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="mt-8 border-t border-white/[0.08] pt-8"
        >
          <p className="text-center text-xs font-mono text-[#A3A7A4]">
            Connect on Social Media
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.09] bg-[#111412]/90 px-4 py-3 text-sm text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#79DCC1]/45 hover:text-[#79DCC1]"
            >
              <span className="flex items-center gap-2.5">
                <LinkedInIcon className="h-4 w-4 text-[#79DCC1]" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A7A4]" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.09] bg-[#111412]/90 px-4 py-3 text-sm text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#79DCC1]/45 hover:text-[#79DCC1]"
            >
              <span className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 text-[#79DCC1]" />
                <span>Instagram</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A7A4]" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.09] bg-[#111412]/90 px-4 py-3 text-sm text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#79DCC1]/45 hover:text-[#79DCC1]"
            >
              <span className="flex items-center gap-2.5">
                <GitHubIcon className="h-4 w-4 text-[#79DCC1]" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A7A4]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
