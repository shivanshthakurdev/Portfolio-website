import {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  FolderOpen,
  Home,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react';
import {socialLinks} from '../data/portfolioConfig';
import {projects, type ProjectItem} from '../data/projects';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onWhatsAppClick: () => void;
  onEmailClick: () => void;
  onResumeClick: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof Home;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onWhatsAppClick,
  onEmailClick,
  onResumeClick,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const goTo = (selector: string) => () => {
      onClose();
      const target = document.querySelector(selector);
      target?.scrollIntoView({behavior: 'smooth'});
    };

    const navCommands: CommandItem[] = [
      {id: 'home', group: 'Navigate', label: 'Home', hint: 'Top of page', icon: Home, action: goTo('#home')},
      {id: 'about', group: 'Navigate', label: 'About', hint: 'Introduction & resume', icon: User, action: goTo('#about')},
      {id: 'services', group: 'Navigate', label: 'Services', hint: 'Web, automation & AI', icon: Briefcase, action: goTo('#services')},
      {id: 'projects', group: 'Navigate', label: 'Projects', hint: 'Selected builds & concepts', icon: FolderOpen, action: goTo('#projects')},
      {id: 'skills', group: 'Navigate', label: 'Skills & Tech Stack', hint: 'Tools I work with', icon: Code2, action: goTo('#skills')},
      {id: 'process', group: 'Navigate', label: 'How I Work', hint: 'Four-step process', icon: Compass, action: goTo('#process')},
      {id: 'contact', group: 'Navigate', label: 'Contact', hint: 'Start a conversation', icon: Mail, action: goTo('#contact')},
    ];

    const projectCommands: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: 'View case study',
      icon: ArrowRight,
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Resume',
        hint: 'Download or open resume',
        icon: ArrowUpRight,
        action: () => {
          onClose();
          onResumeClick();
        },
      },
      {
        id: 'action-whatsapp',
        group: 'Actions',
        label: 'Start WhatsApp Chat',
        hint: 'Message Shivansh directly',
        icon: ArrowUpRight,
        action: () => {
          onClose();
          onWhatsAppClick();
        },
      },
      {
        id: 'action-email',
        group: 'Actions',
        label: 'Email Shivansh',
        hint: 'Send an inquiry via email',
        icon: Mail,
        action: () => {
          onClose();
          onEmailClick();
        },
      },
      {
        id: 'social-linkedin',
        group: 'Profiles',
        label: 'LinkedIn',
        hint: 'Open in new tab',
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(socialLinks.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'social-instagram',
        group: 'Profiles',
        label: 'Instagram',
        hint: 'Open in new tab',
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(socialLinks.instagram, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'social-github',
        group: 'Profiles',
        label: 'GitHub',
        hint: 'Open in new tab',
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(socialLinks.github, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [onClose, onEmailClick, onResumeClick, onSelectProject, onWhatsAppClick]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const existing = map.get(item.group) ?? [];
      existing.push(item);
      map.set(item.group, existing);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.16}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.97, y: -10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: -10}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111412] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.09] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#79DCC1] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or profile..."
                className="w-full bg-transparent text-sm text-[#F5F4F0] placeholder:text-[#A3A7A4]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#A3A7A4] hover:bg-white/[0.06] hover:text-[#F5F4F0] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto px-2 py-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#A3A7A4]">
                  No matching commands found.
                </p>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 text-xs font-medium text-[#A3A7A4]/70">
                      {groupName}
                    </p>
                    {groupItems.map((item) => {
                      const flatIndex = filtered.findIndex((f) => f.id === item.id);
                      const isActive = flatIndex === selectedIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#79DCC1]/14 text-[#F5F4F0]'
                              : 'text-[#A3A7A4] hover:bg-white/[0.04] hover:text-[#F5F4F0]'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? 'text-[#79DCC1]' : 'text-[#A3A7A4]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate text-sm font-medium">
                              {item.label}
                            </span>
                          </span>
                          <span className="ml-4 text-xs text-[#A3A7A4]/75 whitespace-nowrap shrink-0">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0D100E] px-4 py-2 text-[11px] font-mono text-[#A3A7A4]/75">
              <span>Arrow keys to navigate</span>
              <span>Enter to select · Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
