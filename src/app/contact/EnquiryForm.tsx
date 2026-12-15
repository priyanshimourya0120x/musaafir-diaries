
"use client";

import { FormEvent, useState } from "react";

export function EnquiryForm() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [wa, setWa] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Save form reference before async operation
    const formElement = e.currentTarget;
    const form = new FormData(formElement);

    setBusy(true);
    setNotice("");
    setWa("");

    const payload = {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email"),
      destination: form.get("destination"),
      trip: form.get("trip"),
      travelDate: form.get("travelDate"),
      travellers: form.get("travellers"),
      message: form.get("message"),
      consent: form.get("consent") === "on",
    };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry.");
      }

      setNotice(
        `Enquiry saved successfully. Your reference number is ${data.refCode}.`
      );

      setWa(data.whatsapp || "");

      // Reset form after successful database save
      formElement.reset();

    } catch (err) {
      setNotice(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-xl border border-[#ded8cc] bg-white px-4 py-3 text-sm text-[#202629] outline-none transition focus:border-[#1f3d32] focus:ring-2 focus:ring-[#1f3d32]/10";

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#47534d]">
          Full name *
          <input
            className={field + " mt-2"}
            name="name"
            required
            maxLength={120}
            placeholder="Your full name"
          />
        </label>

        <label className="text-xs font-semibold text-[#47534d]">
          Mobile number *
          <input
            className={field + " mt-2"}
            name="phone"
            required
            type="tel"
            placeholder="+91 90000 00000"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#47534d]">
          Email address *
          <input
            className={field + " mt-2"}
            name="email"
            required
            type="email"
            placeholder="you@example.com"
          />
        </label>

        <label className="text-xs font-semibold text-[#47534d]">
          Interested destination *
          <input
            className={field + " mt-2"}
            name="destination"
            required
            placeholder="e.g. Kashmir"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold text-[#47534d]">
        Trip / package *
        <input
          className={field + " mt-2"}
          name="trip"
          required
          placeholder="Trip name or package"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#47534d]">
          Preferred travel date *
          <input
            className={field + " mt-2"}
            name="travelDate"
            required
            type="date"
          />
        </label>

        <label className="text-xs font-semibold text-[#47534d]">
          Number of travellers *
          <input
            className={field + " mt-2"}
            name="travellers"
            required
            type="number"
            min="1"
            max="30"
            defaultValue="1"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold text-[#47534d]">
        Message / additional requirements
        <textarea
          className={field + " mt-2 min-h-28 resize-y"}
          name="message"
          placeholder="Tell us what you have in mind..."
        />
      </label>

      <label className="flex items-start gap-3 text-xs leading-5 text-[#59646a]">
        <input
          className="mt-1"
          type="checkbox"
          name="consent"
          required
        />
        I agree to be contacted by Musaafir Diaries regarding this enquiry. *
      </label>

      <button
        disabled={busy}
        className="w-full rounded-full bg-[#1f3d32] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#152b23] disabled:opacity-60"
      >
        {busy ? "Submitting..." : "Submit Enquiry"}
      </button>

      {notice && (
        <div
          role="status"
          className="rounded-xl bg-[#e5ece7] p-4 text-sm text-[#1f3d32]"
        >
          {notice}

          {wa && (
            <a
              className="ml-2 inline-block font-bold underline"
              href={wa}
              target="_blank"
              rel="noreferrer"
            >
              Continue on WhatsApp ↗
            </a>
          )}
        </div>
      )}
    </form>
  );
}
