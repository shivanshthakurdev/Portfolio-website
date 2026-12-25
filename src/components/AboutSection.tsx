import {useEffect, useRef, useState, type ChangeEvent} from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight, ImagePlus, Trash2} from 'lucide-react';
import {
  certifications,
  educationDetails,
  siteConfig,
  socialLinks,
} from '../data/portfolioConfig';

interface AboutSectionProps {
  onNotify: (message: string) => void;
}

const PHOTO_STORAGE_KEY = 'shivansh_portfolio_profile_photo';
const MAX_PHOTO_BYTES = 2.5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function AboutSection({onNotify}: AboutSectionProps) {
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PHOTO_STORAGE_KEY);
      if (saved && /^data:image\/(jpeg|png|webp);base64,/.test(saved)) {
        setPhotoDataUrl(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      onNotify('Please select a JPG, PNG, or WebP photograph.');
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      onNotify('Please choose an image smaller than 2.5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!/^data:image\/(jpeg|png|webp);base64,/.test(result)) {
        onNotify('Could not read that image file.');
        return;
      }
      setPhotoDataUrl(result);
      try {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, result);
        onNotify('Profile photograph saved locally in this browser.');
      } catch {
        onNotify('Photograph displayed for this session (browser storage is full).');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhotoDataUrl(null);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage access restrictions
    }
    onNotify('Profile photograph removed.');
  };

  const displayPhoto = photoDataUrl ?? siteConfig.profilePhoto;

  return (
    <section id="about" className="section-rule bg-[#0B0E0C]/75 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Portrait Frame */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111412]/92 backdrop-blur-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141716]">
                <img
                  src={displayPhoto}
                  alt="Portrait of Shivansh"
                  className="h-full w-full object-cover object-[76%_22%]"
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Upload profile photograph"
                />
              </div>

              {/* Clean bottom bar for swapping/resetting photo */}
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3 text-xs text-[#A3A7A4]">
                <span className="truncate">{siteConfig.role}</span>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 text-[#79DCC1] transition-colors hover:text-[#93E6CF] cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replace</span>
                  </button>
                  {photoDataUrl && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      aria-label="Reset to default photo"
                      className="text-[#A3A7A4] transition-colors hover:text-[#F5F4F0] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Biography */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 lg:pt-4"
          >
            <p className="text-xs font-mono text-[#79DCC1] tracking-[0.02em]">
              About
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F4F0] text-balance">
              More Than Code.{' '}
              <em className="italic font-medium text-[#79DCC1]">
                I Build Solutions.
              </em>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.7] text-[#A3A7A4] max-w-[65ch]">
              {siteConfig.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/[0.08] pt-7 sm:grid-cols-2">
              {siteConfig.aboutHighlights.map((item, idx) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#79DCC1] mt-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#F5F4F0]/90">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Verified Education & Certifications from Resume */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs text-[#79DCC1]">Education</p>
                <p className="mt-2 text-sm font-medium text-[#F5F4F0]">
                  {educationDetails.degree}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A3A7A4]">
                  {educationDetails.institution}
                </p>
                <p className="mt-1 text-xs text-[#A3A7A4]/85">
                  {educationDetails.expectedGraduation} · {educationDetails.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#79DCC1]">Certifications</p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#A3A7A4]">
                  {certifications.map((cert) => (
                    <li key={cert} className="text-[#F5F4F0]/88">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={socialLinks.resumeUrl}
                download="Shivansh_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#79DCC1] px-6 py-2.5 text-sm font-semibold text-[#080A09] transition-colors hover:bg-[#93E6CF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={socialLinks.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#79DCC1]/40 bg-[#79DCC1]/10 px-5 py-2.5 text-sm font-medium text-[#79DCC1] transition-colors hover:bg-[#79DCC1]/18 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
              >
                <span>View Resume PDF</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
