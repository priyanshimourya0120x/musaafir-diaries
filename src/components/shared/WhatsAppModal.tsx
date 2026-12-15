"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck, X } from "lucide-react";
import { siteSettings } from "@/data/settings";
import { buildWhatsAppUrl, generateLeadRefCode } from "@/lib/format";

export interface WhatsAppPayload {
  tripTitle?: string;
  tripSlug?: string;
  batchLabel?: string;
  tierLabel?: string;
}

interface WhatsAppContextValue {
  openWhatsAppGate: (payload?: WhatsAppPayload) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error("useWhatsApp must be used inside WhatsAppProvider");
  }
  return ctx;
}

const STORAGE_KEY = "musaafir_guest_contact_v1";

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [payload, setPayload] = useState<WhatsAppPayload>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const openWhatsAppGate = useCallback((nextPayload?: WhatsAppPayload) => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { name?: string; phone?: string };
        if (parsed.name) setName((prev) => prev || parsed.name!);
        if (parsed.phone) setPhone((prev) => prev || parsed.phone!);
      }
    } catch {
      // ignore storage errors
    }
    setPayload(nextPayload ?? {});
    setError("");
    setSubmittedRef(null);
    setIsOpen(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setError("Please share your name so our captain knows who to greet.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit WhatsApp phone number.");
      return;
    }
    if (!consent) {
      setError("Please confirm consent so we can message you on WhatsApp.");
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ name: cleanName, phone: digits })
      );
    } catch {
      // ignore
    }

    const refCode = generateLeadRefCode();
    const url = buildWhatsAppUrl({
      whatsappNumber: siteSettings.whatsappNumber,
      refCode,
      name: cleanName,
      tripTitle: payload.tripTitle,
      batchLabel: payload.batchLabel,
      tierLabel: payload.tierLabel,
    });

    setSubmittedRef(refCode);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <WhatsAppContext.Provider value={{ openWhatsAppGate }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-pine-deep/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-gate-title"
        >
          <div className="relative w-full max-w-md rounded-t-3xl border border-hairline bg-ivory p-6 shadow-2xl sm:rounded-3xl sm:p-7">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp enquiry dialog"
              className="absolute right-4 top-4 rounded-full p-2 text-ink-muted transition hover:bg-sand hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1 text-xs font-medium text-pine">
              <MessageCircle className="h-3.5 w-3.5" />
              Direct Trip Advisor Chat
            </div>

            <h3
              id="wa-gate-title"
              className="font-editorial text-2xl font-medium text-ink"
            >
              {payload.tripTitle
                ? `Ask about ${payload.tripTitle}`
                : "Chat with a Trip Advisor"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Leave your name and number so we can save your preference and open
              WhatsApp with your trip details prefilled.
            </p>

            {(payload.batchLabel || payload.tierLabel) && (
              <div className="mt-4 rounded-2xl border border-hairline bg-linen px-3.5 py-2.5 text-xs text-ink-muted">
                {payload.batchLabel && (
                  <p>
                    <span className="font-medium text-ink">Batch:</span>{" "}
                    {payload.batchLabel}
                  </p>
                )}
                {payload.tierLabel && (
                  <p className="mt-0.5">
                    <span className="font-medium text-ink">Option:</span>{" "}
                    {payload.tierLabel}
                  </p>
                )}
              </div>
            )}

            {submittedRef ? (
              <div className="mt-5 rounded-2xl border border-pine/20 bg-mist/60 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
                  <div className="text-sm">
                    <p className="font-medium text-ink">
                      WhatsApp opened · Ref #{submittedRef}
                    </p>
                    <p className="mt-1 text-ink-muted">
                      If the chat didn’t launch automatically, click below to open
                      it directly.
                    </p>
                    <a
                      href={buildWhatsAppUrl({
                        whatsappNumber: siteSettings.whatsappNumber,
                        refCode: submittedRef,
                        name: name.trim(),
                        tripTitle: payload.tripTitle,
                        batchLabel: payload.batchLabel,
                        tierLabel: payload.tierLabel,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-medium text-pine underline underline-offset-4"
                    >
                      Open WhatsApp chat <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="mb-1 block text-xs font-medium text-ink-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden transition focus:border-pine"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-phone"
                    className="mb-1 block text-xs font-medium text-ink-muted"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="wa-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden transition focus:border-pine"
                  />
                </div>

                <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-hairline accent-pine"
                  />
                  <span>
                    I agree to receive trip details and batch updates from
                    Musaafir Diaries on WhatsApp or call.
                  </span>
                </label>

                {error && (
                  <p className="text-xs font-medium text-terracotta">{error}</p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-pine px-5 py-3 text-sm font-medium text-ivory transition hover:bg-pine-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue to WhatsApp
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-subtle">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  No spam. Replies typically within 15 minutes (9 AM – 9 PM IST).
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </WhatsAppContext.Provider>
  );
}
