"use client";

import { usePathname } from "next/navigation";

const WA_LINK =
  "https://wa.me/918076625588?text=Hi%20Go%20Digital%2C%20I%27d%20like%20to%20discuss%20growing%20my%20brand.";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Go Digital on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-110 md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.1.56 4.16 1.62 5.97L4 29l8.27-2.16a12.1 12.1 0 0 0 3.77.6C22.66 27.44 28 22.08 28 15.48 28 8.88 22.66 3 16.04 3Zm0 21.9c-1.2 0-2.38-.2-3.5-.6l-.25-.1-4.9 1.28 1.3-4.77-.16-.25a9.86 9.86 0 0 1-1.52-5.28c0-5.48 4.5-9.94 10.03-9.94 5.53 0 10.03 4.46 10.03 9.94S21.57 24.9 16.04 24.9Zm5.5-7.43c-.3-.15-1.78-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.46-2.42-1.47-.9-.79-1.5-1.77-1.67-2.07-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.25-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.48.71.3 1.27.49 1.7.63.71.22 1.36.19 1.88.12.57-.09 1.78-.72 2.03-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
