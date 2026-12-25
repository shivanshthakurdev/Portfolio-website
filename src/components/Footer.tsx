import {socialLinks} from '../data/portfolioConfig';
import {GitHubIcon, InstagramIcon, LinkedInIcon} from './SocialIcons';

export function Footer() {
  return (
    <footer className="section-rule bg-[#080A09]/85 py-12 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Left */}
          <p className="text-sm text-[#A3A7A4]">
            Designed &amp; Built by{' '}
            <span className="font-serif italic text-[#F5F4F0]">Shivansh.</span>
          </p>

          {/* Center */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#A3A7A4]"
          >
            <a href="#home" className="transition-colors hover:text-[#F5F4F0]">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-[#F5F4F0]">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-[#F5F4F0]">
              Projects
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F5F4F0]">
              Contact
            </a>
          </nav>

          {/* Right: Official Social Links */}
          <div className="flex items-center gap-5 text-[#A3A7A4]">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              className="transition-colors hover:text-[#79DCC1]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile (opens in new tab)"
              className="transition-colors hover:text-[#79DCC1]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              className="transition-colors hover:text-[#79DCC1]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center text-xs text-[#A3A7A4]/80">
          © 2026 Shivansh. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
