import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://onlinepctest.com"),
  title: {
    default: "Online PC Test — Free Hardware & Browser Testing Tools",
    template: "%s | Online PC Test",
  },
  description:
    "Free online tools to test your keyboard, mouse, microphone, webcam, internet speed, screen resolution, and more. No downloads required.",
  keywords: ["online pc test", "keyboard tester", "mouse tester", "microphone test", "webcam test", "internet speed test"],
  authors: [{ name: "Online PC Test" }],
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "Online PC Test", locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@onlinepctest" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Online PC Test", url: "https://onlinepctest.com" }) }} />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
