import type { SiteSettings } from "@/types/cms";

export const siteSettings: SiteSettings = {
  brandName: "Musaafir Diaries",
  tagline: "Slow, thoughtful group journeys across India.",
  whatsappNumber: "919006146119",
  displayPhone: "+91 90061 46119",
  email: "musafirhuyar93@gmail.com",
  instagramHandle: "",
  officeAddress: "",
  privacyPolicyVersion: "v1.0-2026",
  activeCoupon: {
    code: "EARLY1500",
    title: "Early Bird Group Benefit",
    bannerCopy:
      "Save ₹1,500 per traveller on 2027 Summer & Monsoon batches when you reserve 30 days ahead.",
    discountType: "flat",
    value: 1500,
    validUntil: "2027-05-31",
    applicableTripSlugs: "all",
    displayTerms:
      "Applicable on 5+ day group departures. Mention code to our trip advisor during enquiry.",
    displayOnSite: true,
    active: true,
  },
  sharedInclusions: [
    "Handpicked boutique homestays, cedar cabins, or heritage guesthouses on chosen sharing basis",
    "All surface transfers from designated pickup point in a comfortable Tempo Traveller or Innova",
    "Daily wholesome breakfast and warm local dinners at all stays",
    "Experienced Musaafir Diaries Trip Captain travelling with the group throughout",
    "All inner-line permits, forest entry fees, and local sightseeing charges",
    "First-aid kit, pulse oximeter, and oxygen cylinder support on high-altitude routes",
  ],
  sharedExclusions: [
    "Flights or train tickets to and from the reporting city (Delhi / Chandigarh / Guwahati)",
    "Lunches during transit and personal café stops along the way",
    "Personal travel insurance, tips, laundry, or optional adventure activities",
    "Any expenses arising from unforeseen weather, roadblocks, or landslides",
  ],
  sharedFaqs: [
    {
      question: "How big are Musaafir Diaries group batches?",
      answer:
        "We intentionally cap every group at 10 to 14 travellers. That keeps the energy warm and unhurried—small enough that everyone learns each other's names by day two, and light enough to stay in intimate family-run stays.",
    },
    {
      question: "Can I join solo? What is the typical age group?",
      answer:
        "Over 65% of our travellers join solo! Most batches bring together working professionals, creatives, and curious explorers aged 23–38. Room sharing is always matched comfortably by gender unless you opt for double sharing with a companion.",
    },
    {
      question: "How do I reserve a seat after sending an enquiry?",
      answer:
        "Once you enquire via the form or WhatsApp, our trip advisor checks live batch availability, shares the detailed PDF itinerary, and helps you lock your seat with a small token advance. Online checkout is coming soon.",
    },
    {
      question: "What happens if weather or road conditions alter the route?",
      answer:
        "Mountain and coastal weather can shift unexpectedly. Your Trip Captain has vetted backup stays and alternate scenic stops ready so your trip stays safe, comfortable, and memorable without frantic last-minute scrambling.",
    },
  ],
};
