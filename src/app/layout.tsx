import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Meridian | EU Carbon Border Adjustment Mechanism",
    template: "%s | Meridian",
  },
  description: "Instant, private statutory liability calculator for the EU Carbon Border Adjustment Mechanism (CBAM) 2026 mandate.",
  keywords: ["CBAM", "Carbon Border Adjustment Mechanism", "EU Carbon Tax", "EUA Price", "Carbon Calculator", "CBAM 2026", "EU ETS"],
  authors: [{ name: "Meridian" }],
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000",
    title: "Meridian Liability Engine",
    description: "Instant, statelessly secure EU Carbon Border Adjustment Mechanism liability calculator.",
    siteName: "Meridian",
  },
  twitter: {
    card: "summary_large_image",
    title: "CBAM Liability Engine",
    description: "Calculate your 2026 EU Carbon Tax liability instantly.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-[100dvh] flex flex-col font-body text-sm leading-tight bg-background text-foreground selection:bg-white selection:text-black print:bg-white print:text-black">
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-24 print:px-8 print:py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
