import Image from "next/image";

export function WhatsAppBanner() {
  return (
    <aside className="whatsapp-banner" aria-label="WhatsApp Polresta Batang">
      <a
        href="https://wa.me/6289610110110"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi Police Officer Polresta Batang melalui WhatsApp 089610110110 (tab baru)"
        className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
      >
        <Image
          src="/images/whatsapp-polresta-batang.png"
          alt="Police Officer Polresta Batang — WhatsApp 089610110110"
          width={2172}
          height={724}
          sizes="(min-width: 768px) 440px, (max-width: 331px) calc(100vw - 32px), 300px"
          className="h-auto w-full"
        />
      </a>
    </aside>
  );
}
