import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'framer-motion';
import {Info, X} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ProjectCaseStudy} from './components/ProjectCaseStudy';
import {SkillsSection} from './components/SkillsSection';
import {ProcessTimeline} from './components/ProcessTimeline';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {CommandPalette} from './components/CommandPalette';
import {WhatsAppFloatingButton} from './components/WhatsAppFloatingButton';
import {BinaryRainBackground} from './components/BinaryRainBackground';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getResumeUrl,
  siteConfig,
} from './data/portfolioConfig';
import type {ProjectItem} from './data/projects';

const SECTION_IDS = ['home', 'about', 'services', 'projects', 'skills', 'process', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Global Ctrl + K / Cmd + K command palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active navigation section on scroll
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.25, 0.5]},
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleWhatsAppClick = useCallback(
    (topic?: string) => {
      const message = topic
        ? `Hi Shivansh! I visited your portfolio and would like to discuss ${topic} with you.`
        : siteConfig.whatsappPrefilledMessage;
      const url = buildWhatsAppUrl(message);
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(message).catch(() => {});
      }
      notify(
        'Add your WhatsApp number in src/data/portfolioConfig.ts to launch WhatsApp directly. Your intro message was copied to the clipboard.',
      );
      document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
    },
    [notify],
  );

  const handleEmailClick = useCallback(() => {
    const mailto = buildMailtoUrl('Portfolio Inquiry');
    if (mailto) {
      window.location.href = mailto;
      return;
    }
    notify(
      'Add your email address in src/data/portfolioConfig.ts to enable direct email links.',
    );
    document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
  }, [notify]);

  const handleResumeClick = useCallback(() => {
    const resumeUrl = getResumeUrl();
    if (resumeUrl) {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    notify(
      'Add your resume file path in src/data/portfolioConfig.ts (resumeUrl) to enable downloads.',
    );
  }, [notify]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080A09] text-[#F5F4F0]">
        <BinaryRainBackground />

        <div className="relative z-10">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#79DCC1] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080A09]"
          >
            Skip to main content
          </a>

          <Navbar
            activeSection={activeSection}
            onOpenCommandPalette={() => setCommandOpen(true)}
            onResumeClick={handleResumeClick}
          />

          <main id="main-content">
            <HeroSection
              onWhatsAppClick={handleWhatsAppClick}
              onEmailClick={handleEmailClick}
              onResumeClick={handleResumeClick}
            />
            <AboutSection onNotify={notify} />
            <ServicesSection onDiscussService={handleWhatsAppClick} />
            <ProjectsSection
              onOpenCaseStudy={setSelectedProject}
              onNotify={notify}
            />
            <SkillsSection />
            <ProcessTimeline />
            <ContactSection
              onWhatsAppClick={handleWhatsAppClick}
              onEmailClick={handleEmailClick}
            />
          </main>

          <Footer />
        </div>

        <WhatsAppFloatingButton onClick={() => handleWhatsAppClick()} />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
          onWhatsAppClick={() => handleWhatsAppClick()}
          onEmailClick={handleEmailClick}
          onResumeClick={handleResumeClick}
        />

        <ProjectCaseStudy
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNotify={notify}
          onDiscussProject={(title) => handleWhatsAppClick(title)}
        />

        {/* Quiet Inline Notification Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 12}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-xl border border-white/[0.14] bg-[#141716]/95 px-4 py-3.5 text-xs leading-relaxed text-[#F5F4F0] shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md"
            >
              <Info
                className="h-4 w-4 text-[#79DCC1] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="flex-1">{toastMessage}</p>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                aria-label="Dismiss notification"
                className="text-[#A3A7A4] hover:text-[#F5F4F0] cursor-pointer shrink-0"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
