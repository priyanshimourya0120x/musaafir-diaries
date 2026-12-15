import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteSettings } from "@/data/settings";
import { EnquiryForm } from "./EnquiryForm";
export const metadata: Metadata = { title: "Contact Musaafir Diaries", description: "Plan your next group journey with Musaafir Diaries." };
export default function ContactPage() {
 return <div className="bg-linen py-14 sm:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-3xl text-center"><p className="text-[11px] font-bold uppercase tracking-[.2em] text-terracotta">Let’s plan your journey</p><h1 className="font-editorial mt-3 text-4xl font-medium text-[#202629] sm:text-5xl">Tell us where you want to wander.</h1><p className="mt-4 text-sm leading-7 text-[#59646a]">Share a few details and our team will help you find the right group departure.</p></div>
  <div className="mt-10 grid gap-7 lg:grid-cols-[1.35fr_.65fr]"><section className="rounded-3xl border border-hairline bg-[#fcfaf5] p-5 sm:p-8"><h2 className="font-editorial mb-6 text-2xl text-[#202629]">Send an enquiry</h2><EnquiryForm /></section>
  <aside className="space-y-4"><div className="rounded-3xl bg-[#1f3d32] p-7 text-white"><p className="text-xs font-bold uppercase tracking-widest text-white/60">Talk to a trip advisor</p><h2 className="font-editorial mt-3 text-3xl">A real person, a thoughtful plan.</h2><a className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1f3d32]" href={`https://wa.me/${siteSettings.whatsappNumber}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a></div>
  <a href={`tel:${siteSettings.displayPhone.replace(/\s/g, "")}`} className="flex items-center gap-4 rounded-2xl border border-hairline bg-[#fcfaf5] p-5"><Phone className="text-pine"/><span><small className="block text-xs text-[#59646a]">Call us</small><strong className="text-sm">{siteSettings.displayPhone}</strong></span></a>
  <a href={`mailto:${siteSettings.email}`} className="flex items-center gap-4 rounded-2xl border border-hairline bg-[#fcfaf5] p-5"><Mail className="text-pine"/><span><small className="block text-xs text-[#59646a]">Email</small><strong className="break-all text-sm">{siteSettings.email}</strong></span></a>
  <div className="flex items-center gap-4 rounded-2xl border border-hairline bg-[#fcfaf5] p-5"><MapPin className="text-pine"/><span><small className="block text-xs text-[#59646a]">Office address</small><strong className="text-sm">Please confirm office address</strong></span></div></aside></div>
 </div></div>
}
