import type { DiaryPost } from "@/types/cms";

export const diaryPosts: DiaryPost[] = [
  {
    slug: "why-we-cap-every-group-at-twelve",
    title: "Why we cap every group at twelve—and never run party buses",
    excerpt:
      "Travel feels completely different when your group fits around one wooden dinner table instead of lining up at highway buffets.",
    category: "Our Philosophy",
    readTimeMinutes: 4,
    publishedAt: "2026-11-18",
    authorName: "Kabir Sen",
    authorRole: "Founder & Lead Captain",
    coverImage: "/images/tirthan-cabin.jpg",
    relatedTripSlug: "tirthan-jibhi-slow-escape",
    contentParagraphs: [
      "Most group tours are designed around volume: pack thirty-five people into a coach, rush through four viewpoints before lunch, and tick off a checklist.",
      "When we started Musaafir Diaries, we wanted the opposite—the warmth and shared laughter of travelling in a group, without sacrificing stillness. At twelve travellers, you fit into boutique mountain homestays, local hosts cook for you by name, and nobody needs a megaphone.",
      "Pre-planned shouldn't mean rigid. Our itineraries build in quiet mornings for journaling, unhurried conversations over kahwa, and space for serendipity.",
    ],
  },
  {
    slug: "how-to-acclimatize-gently-in-spiti",
    title: "The gentle way to Spiti: why route direction matters more than speed",
    excerpt:
      "Entering Spiti via Kinnaur instead of rushing straight over Kunzum Pass gives your lungs—and your eyes—time to adjust.",
    category: "Mountain Notes",
    readTimeMinutes: 5,
    publishedAt: "2026-10-29",
    authorName: "Rhea Kapoor",
    authorRole: "Route Curator",
    coverImage: "/images/spiti-valley.jpg",
    relatedTripSlug: "spiti-valley-circuit",
    contentParagraphs: [
      "Spiti rewards patience. Jumping straight from sea level to 4,200 metres in 48 hours leaves half of a group nursing headaches instead of enjoying the landscape.",
      "Every Musaafir Diaries Spiti batch follows a gradual climb through Shimla, Sangla, and Nako before entering Tabo and Kaza. That single design choice keeps energy steady and turns transit days into gentle acclimatization journeys.",
    ],
  },
  {
    slug: "packing-light-for-meghalaya-trails",
    title: "Packing light for Meghalaya: mist, stone steps, and rain jackets",
    excerpt:
      "A practical field list from our Khasi Hills captains so your shoulders stay light on the 3,500 steps down to Nongriat.",
    category: "Field Guide",
    readTimeMinutes: 3,
    publishedAt: "2026-10-08",
    authorName: "Devika Bora",
    authorRole: "Northeast Trip Captain",
    coverImage: "/images/meghalaya-mist.jpg",
    relatedTripSlug: "meghalaya-mist-living-bridges",
    contentParagraphs: [
      "Meghalaya's humidity and forest steps quickly humble an overpacked suitcase. You leave your main duffel safely in Cherrapunji and carry only a light 20L daypack down to the living root bridges.",
      "Quick-dry layers, broken-in trail shoes with strong wet grip, and a poncho that covers your backpack are worth far more than extra outfits.",
    ],
  },
];
