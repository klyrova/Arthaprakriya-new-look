import { WHATSAPP_MESSAGE, whatsappLink } from "@/lib/contact";

export function FloatingConnect() {
  const href = whatsappLink("", WHATSAPP_MESSAGE);

  return (
    <div className="float-dock">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="float-button whatsapp"
        aria-label="Chat with Arthaprakriya on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg
          className="whatsapp-brand-icon"
          viewBox="0 0 32 32"
          width="27"
          height="27"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M16.03 3.5c-6.92 0-12.54 5.56-12.54 12.42 0 2.2.58 4.27 1.6 6.06L3.5 28.5l6.72-1.75a12.65 12.65 0 0 0 5.81 1.4c6.92 0 12.54-5.56 12.54-12.42S22.95 3.5 16.03 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.18 8.9c-.32-.72-.66-.73-.97-.74-.25-.01-.53-.01-.81-.01-.28 0-.73.1-1.11.53-.38.43-1.46 1.42-1.46 3.45s1.49 4 1.69 4.28c.21.27 2.86 4.51 7.06 6.14 3.49 1.35 4.2 1.08 4.96 1.01.76-.07 2.45-.99 2.8-1.97.35-.97.35-1.81.24-1.98-.1-.17-.38-.27-.8-.48-.42-.21-2.45-1.2-2.83-1.33-.38-.14-.66-.21-.93.21-.28.41-1.07 1.33-1.31 1.6-.24.28-.48.31-.9.1-.41-.2-1.75-.64-3.34-2.03-1.23-1.08-2.06-2.42-2.3-2.83-.24-.41-.03-.64.18-.84.18-.18.41-.48.62-.72.21-.24.28-.41.42-.69.14-.27.07-.52-.03-.72-.11-.21-.93-2.22-1.28-3.04Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
