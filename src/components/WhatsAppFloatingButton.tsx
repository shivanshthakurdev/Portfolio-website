import {WhatsAppIcon} from './SocialIcons';

interface WhatsAppFloatingButtonProps {
  onClick: () => void;
}

export function WhatsAppFloatingButton({onClick}: WhatsAppFloatingButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Chat with Shivansh on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 sm:h-12 sm:w-auto sm:px-4 items-center justify-center gap-2 rounded-full border border-[#79DCC1]/45 bg-[#111412]/95 text-[#79DCC1] shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#79DCC1] hover:text-[#080A09] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79DCC1]"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </button>
  );
}
