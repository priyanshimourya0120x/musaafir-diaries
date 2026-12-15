"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useWhatsApp } from "@/components/shared/WhatsAppModal";

const navLinks = [
  { href: "/trips", label: "Group Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/diaries", label: "Diaries" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { openWhatsAppGate } = useWhatsApp();

  return (
    <header className="sticky top-0 z-40 border-b border-[#202629]/10 bg-[#fbf8f1]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Musaafir Diaries home"
          className="group flex shrink-0 items-center text-ink"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/images/brand/musaafir-diaries-adventure-banner.png"
            alt="Musaafir Diaries Adventure"
            width={2172}
            height={724}
            sizes="(max-width: 640px) 162px, 192px"
            loading="eager"
            className="h-auto w-[162px] mix-blend-multiply transition-opacity group-hover:opacity-85 sm:w-[192px]"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition ${
                  active
                    ? "font-medium text-[#0b6a8f]"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => openWhatsAppGate()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#202629]/15 bg-white/70 px-4 py-2 text-xs font-medium text-ink transition hover:border-[#cc0000]/35 hover:bg-white"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#cc0000]" />
            WhatsApp
          </button>
          <Link
            href="/trips"
            className="inline-flex items-center rounded-full bg-[#0b6a8f] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#075773]"
          >
            See Fixed Dates
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-ivory text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-ivory px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-base font-medium text-ink transition hover:bg-sand"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-hairline pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openWhatsAppGate();
              }}
              className="flex items-center justify-center gap-1.5 rounded-full border border-hairline bg-linen px-4 py-2.5 text-xs font-medium text-ink"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#cc0000]" />
              WhatsApp
            </button>
            <Link
              href="/trips"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#0b6a8f] px-4 py-2.5 text-xs font-medium text-white"
            >
              Browse Group Tours
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
