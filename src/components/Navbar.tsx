import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUpRight, Menu, Search, X} from 'lucide-react';
import {navLinks, siteConfig} from '../data/portfolioConfig';

interface NavbarProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
  onResumeClick: () => void;
}

export function Navbar({
  activeSection,
  onOpenCommandPalette,
  onResumeClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080A09]/88 backdrop-blur-md border-b border-white/[0.09]'
          : 'bg-[#080A09]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-serif text-xl font-semibold tracking-tight text-[#F5F4F0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A09] rounded-sm"
        >
          {siteConfig.name}
          <span className="text-[#79DCC1]" aria-hidden="true">
            .
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A09] rounded-sm ${
                  isActive
                    ? 'text-[#F5F4F0]'
                    : 'text-[#A3A7A4] hover:text-[#F5F4F0]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#79DCC1]"
                    transition={{type: 'spring', stiffness: 420, damping: 36}}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Utility Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command menu (Ctrl + K)"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/[0.11] bg-[#111412] px-3 py-1.5 text-xs font-medium text-[#A3A7A4] transition-colors duration-200 hover:border-[#79DCC1]/50 hover:text-[#F5F4F0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
          >
            <Search className="h-3.5 w-3.5 text-[#79DCC1]" aria-hidden="true" />
            <span>Search</span>
            <kbd className="font-mono text-[11px] text-[#A3A7A4]/80 ml-1">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/[0.11] bg-[#111412] text-[#F5F4F0] transition-colors hover:border-[#79DCC1]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden border-b border-white/[0.09] bg-[#0C0F0D] px-6 py-5"
          >
            <div className="flex flex-col gap-1">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/[0.06] text-base text-[#F5F4F0]"
              >
                Home
              </a>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-white/[0.06] text-base text-[#A3A7A4] hover:text-[#F5F4F0]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onResumeClick();
                }}
                className="flex min-h-[44px] items-center justify-between border-b border-white/[0.06] text-left text-base text-[#79DCC1] cursor-pointer"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.11] bg-[#141716] px-4 py-2 text-sm font-medium text-[#F5F4F0] cursor-pointer"
              >
                <Search className="h-4 w-4 text-[#79DCC1]" aria-hidden="true" />
                <span>Open Command Menu</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
