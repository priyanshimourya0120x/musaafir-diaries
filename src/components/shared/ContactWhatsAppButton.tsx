"use client";

import { MessageCircle } from "lucide-react";
import { useWhatsApp } from "@/components/shared/WhatsAppModal";

export function ContactWhatsAppButton() {
  const { openWhatsAppGate } = useWhatsApp();

  return (
    <button
      type="button"
      onClick={() => openWhatsAppGate()}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 text-sm font-semibold text-ivory transition hover:bg-pine-deep"
    >
      <MessageCircle className="h-4 w-4" />
      Ask about a group departure
    </button>
  );
}
