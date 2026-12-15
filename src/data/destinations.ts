import type { Destination } from "@/types/cms";

export const destinations: Destination[] = [
  {
    slug: "himachal",
    name: "Himachal & Tirthan",
    region: "Western Himalayas",
    tagline: "Cedar rivers, orchard villages, and unhurried high passes.",
    description:
      "From quiet riverside wooden cabins in Tirthan Valley to snow-dusted trails around Sissu and Jibhi, our Himachal batches skip crowded mall roads for stillness and mountain warmth.",
    bestSeason: "Mar – Jun & Sep – Dec",
    heroImage: "/images/tirthan-cabin.jpg",
    idealFor: "First-time group travellers & weekend slow-downs",
  },
  {
    slug: "spiti",
    name: "Spiti Valley",
    region: "Trans-Himalayan Cold Desert",
    tagline: "Ancient cliffside monasteries, starlit skies, and raw stillness.",
    description:
      "Carefully acclimatized 8-day group circuits through Kinnaur, Kaza, Key Monastery, and Chandratal—paced so you experience the high desert without altitude rush.",
    bestSeason: "May – Oct",
    heroImage: "/images/spiti-valley.jpg",
    idealFor: "Mountain purists, photographers & road-trip lovers",
  },
  {
    slug: "kashmir",
    name: "Kashmir Valleys",
    region: "Pir Panjal & Greater Himalayas",
    tagline: "Pine-fringed meadows, shikara mornings, and alpine silence.",
    description:
      "Small-group journeys beyond tourist checklists—staying near quiet meadows in Pahalgam, Aru, and Gurez with warm Kashmiri hospitality.",
    bestSeason: "Apr – Oct & Jan – Feb",
    heroImage: "/images/kashmir-meadow.jpg",
    idealFor: "Nature seekers & couples or solo dreamers",
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    region: "Khasi & Jaintia Hills",
    tagline: "Living root bridges, emerald pools, and drifting monsoon mist.",
    description:
      "Explore Cherrapunji's canyon trails, Nongriat's ancient bridges, and crystal rivers of Shnongpdeng in curated small batches led by local guides.",
    bestSeason: "Oct – Apr",
    heroImage: "/images/meghalaya-mist.jpg",
    idealFor: "Waterfall trails, culture & lush landscapes",
  },
  {
    slug: "gokarna",
    name: "Konkan & Gokarna",
    region: "Western Coastline",
    tagline: "Cliffside golden-hour walks, secret coves, and salt air.",
    description:
      "Slow coastal group escapes blending headland hikes between Om and Paradise beaches, heritage stays, and calm sunset boat rides.",
    bestSeason: "Oct – Mar",
    heroImage: "/images/gokarna-coast.jpg",
    idealFor: "Short 4-day coastal resets & solo travellers",
  },
];
