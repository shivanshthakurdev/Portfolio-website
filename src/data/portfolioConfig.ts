export const siteConfig = {
  name: 'Shivansh',
  role: 'Automation Engineer | Web Developer | AI Solutions Builder',
  availabilityLabel: 'Available for Freelance Projects & Collaborations',
  locationNote: 'Remote & Worldwide',
  heroRotatingLines: [
    'Websites That Convert.',
    'Automations That Save Time.',
    'AI Solutions That Solve Real Problems.',
  ],
  heroDescription:
    "I'm Shivansh — an Automation Engineer and Web Developer passionate about building modern websites, AI-powered systems, and smart business workflows that solve real-world problems.",
  shortIntro:
    "Hi, I'm Shivansh. I build modern websites, intelligent automation workflows, and AI-powered solutions that help businesses simplify their operations and grow faster. I enjoy transforming real-world problems into practical digital products.",
  aboutHeading: 'More Than Code. I Build Solutions.',
  aboutParagraphs: [
    "I'm driven by curiosity for how software can remove repetitive friction and turn complex manual work into dependable, calm systems.",
    'My work spans responsive website development, business process automation, and AI-powered workflows — focusing on clarity, practical utility, and maintainable architecture rather than unnecessary complexity.',
    'Whether designing a clean business storefront, mapping out a WhatsApp automation flow, or exploring new AI tools and APIs, I enjoy collaborating on real-world problems and shipping thoughtful digital solutions.',
  ],
  aboutHighlights: [
    'Modern, responsive web interfaces built for clarity',
    'Business workflow automation with n8n, webhooks, and APIs',
    'AI-assisted systems tailored to practical day-to-day operations',
    'Continuous learning across software engineering and emerging tools',
  ],
  whatsappPrefilledMessage:
    'Hi Shivansh! I visited your portfolio and would like to discuss a project with you.',
  profilePhoto: '/assets/aistudio/IMG_20260624_092537_713cab88.jpg',
};

/**
 * Centralized social & contact links.
 * Edit email, whatsappNumber, and resumeUrl here whenever ready.
 * Never leave broken placeholder URLs — empty strings gracefully display
 * an honest setup notice instead of linking to a dead address.
 */
export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/mr-shivansh-8329323a2/',
  instagram: 'https://www.instagram.com/shivansh_.thakur_?gwpx=M3BhcnQ0aTVrZThm',
  github: 'https://github.com/shivanshthakurdev',
  email: 'shivanshthakur9627@gmail.com',
  whatsappDisplay: '+91 75057 68548',
  whatsappNumber: '917505768548',
  resumeUrl: '/assets/aistudio/ShivanshResume_def43bf0.pdf',
} as const;

export const educationDetails = {
  degree: 'Bachelor of Computer Applications (BCA) — Pursuing',
  institution:
    'Moradabad Institute of Technology, Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow',
  expectedGraduation: 'Expected graduation: 2027',
  location: 'Rampur, Uttar Pradesh',
} as const;

export const certifications = [
  'Oracle Agentic AI (Foundations Associate)',
  'Tata Cybersecurity Job Simulation Program',
  'Data Analytics Course',
] as const;

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = socialLinks.whatsappNumber.replace(/\D/g, '');
  if (!digits) {
    return null;
  }
  const text = encodeURIComponent(
    customMessage ?? siteConfig.whatsappPrefilledMessage,
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoUrl(subject?: string): string | null {
  const email = socialLinks.email.trim();
  if (!email) {
    return null;
  }
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${email}${query}`;
}

export function getResumeUrl(): string | null {
  const url = socialLinks.resumeUrl.trim();
  return url ? url : null;
}

export const navLinks = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'Contact', href: '#contact'},
] as const;
