import {useEffect, useMemo, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {terminalEntries} from '../data/content';

interface RenderedLine {
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const ALL_LINES: RenderedLine[] = terminalEntries.flatMap((entry) => [
  {kind: 'cmd' as const, text: `~ ${entry.command}`},
  ...entry.lines.map((line) => ({
    kind: 'accent' in entry && entry.accent ? ('accent' as const) : ('out' as const),
    text: line,
  })),
]);

const QUICK_COMMANDS = ['whoami()', 'focus()', 'tools()', 'status()'] as const;

export function TerminalWindow() {
  const [runId, setRunId] = useState(0);
  const [visibleLines, setVisibleLines] = useState<RenderedLine[]>([]);
  const [typingText, setTypingText] = useState('');
  const [done, setDone] = useState(false);
  const [focusedEntry, setFocusedEntry] = useState<string | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    setFocusedEntry(null);
    if (prefersReducedMotion) {
      setVisibleLines(ALL_LINES);
      setTypingText('');
      setDone(true);
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    setVisibleLines([]);
    setTypingText('');
    setDone(false);

    let lineIndex = 0;
    let charIndex = 0;

    const tick = () => {
      if (cancelled) return;
      if (lineIndex >= ALL_LINES.length) {
        setTypingText('');
        setDone(true);
        return;
      }

      const current = ALL_LINES[lineIndex];
      if (current.kind === 'cmd') {
        if (charIndex <= current.text.length) {
          setTypingText(current.text.slice(0, charIndex));
          charIndex += 1;
          timer = window.setTimeout(tick, 32);
          return;
        }
        setVisibleLines((prev) => [...prev, current]);
        setTypingText('');
        lineIndex += 1;
        charIndex = 0;
        timer = window.setTimeout(tick, 140);
        return;
      }

      setVisibleLines((prev) => [...prev, current]);
      lineIndex += 1;
      charIndex = 0;
      timer = window.setTimeout(tick, 95);
    };

    timer = window.setTimeout(tick, 220);

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [runId, prefersReducedMotion]);

  const handleQuickCommand = (cmd: string) => {
    const match = terminalEntries.find((entry) => entry.command === cmd);
    if (!match) return;
    setFocusedEntry(cmd);
    setVisibleLines([
      {kind: 'cmd', text: `~ ${match.command}`},
      ...match.lines.map((line) => ({
        kind: 'accent' in match && match.accent ? ('accent' as const) : ('out' as const),
        text: line,
      })),
    ]);
    setTypingText('');
    setDone(true);
  };

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D100E] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {/* Terminal Chrome Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#111412] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-xs text-[#A3A7A4] truncate">
          shivansh@portfolio — zsh
        </span>
        <button
          type="button"
          onClick={() => setRunId((id) => id + 1)}
          aria-label="Replay terminal animation"
          className="inline-flex items-center gap-1 text-xs text-[#A3A7A4] transition-colors hover:text-[#79DCC1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] rounded-sm"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Terminal Output */}
      <div
        className="flex-1 px-5 py-5 font-mono text-[13px] leading-relaxed min-h-[310px] sm:min-h-[340px]"
        aria-live="polite"
      >
        <div className="space-y-1">
          {visibleLines.map((line, idx) => {
            if (line.kind === 'cmd') {
              return (
                <div
                  key={`${line.text}-${idx}`}
                  className={`${idx > 0 ? 'pt-3' : ''} text-[#79DCC1] font-medium`}
                >
                  {line.text}
                </div>
              );
            }
            if (line.kind === 'accent') {
              return (
                <div
                  key={`${line.text}-${idx}`}
                  className="text-[#F5F4F0] pl-2"
                >
                  {line.text}
                </div>
              );
            }
            return (
              <div
                key={`${line.text}-${idx}`}
                className="text-[#A3A7A4] pl-2"
              >
                {line.text}
              </div>
            );
          })}

          {typingText && (
            <div className="pt-3 text-[#79DCC1] font-medium">
              {typingText}
              <span
                aria-hidden="true"
                className="terminal-caret ml-0.5 inline-block h-3.5 w-1.5 align-middle bg-[#79DCC1]"
              />
            </div>
          )}

          {done && (
            <div className="pt-4 text-[#A3A7A4] flex items-center gap-1.5">
              <span className="text-[#79DCC1]">~</span>
              <span
                aria-hidden="true"
                className="terminal-caret inline-block h-3.5 w-1.5 bg-[#79DCC1]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Interactive Prompt Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#111412]/70 px-4 py-2.5">
        <span className="text-[11px] font-mono text-[#A3A7A4]/75 whitespace-nowrap">
          Run command:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleQuickCommand(cmd)}
              className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1] ${
                focusedEntry === cmd
                  ? 'bg-[#79DCC1]/15 text-[#79DCC1]'
                  : 'text-[#A3A7A4] hover:bg-white/[0.06] hover:text-[#F5F4F0]'
              }`}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
