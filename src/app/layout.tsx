import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Suparmall — Kenya's free classifieds marketplace",
  description: "Kenya's classifieds for everything and everyone: cars, property, electronics, fashion, family and more — plus an escrow-protected freelance services marketplace.",
  keywords: ["Suparmall", "classifieds", "marketplace", "Kenya", "freelance", "escrow", "opportunities"],
  openGraph: {
    title: "Suparmall — Kenya's free classifieds marketplace",
    description: "Post a free ad, buy with escrow-protected payments, hire verified pros or get hired.",
    siteName: "Suparmall",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
