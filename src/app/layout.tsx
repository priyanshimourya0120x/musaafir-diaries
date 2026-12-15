import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/shared/AnnouncementBar";
import { WhatsAppProvider } from "@/components/shared/WhatsAppModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Musaafir Diaries | Slow, Pre-Planned Group Trips Across India",
    template: "%s | Musaafir Diaries",
  },
  description:
    "Curated small-group trips across Himachal, Spiti Valley, Kashmir, Meghalaya, and Gokarna. Capped at 12 travellers with handpicked stays, trip captains, and unhurried itineraries.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-linen text-ink">
        <WhatsAppProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </WhatsAppProvider>
      </body>
    </html>
  );
}
