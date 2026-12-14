import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrolling from "@/components/SmoothScrolling";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ONYX | The Global Standard in Precision Fitness",
    template: "%s | ONYX",
  },
  description:
    "A sanctuary for the dedicated. We engineer raw potential into absolute performance through precision training, elite conditioning, and relentless drive.",
  keywords: [
    "precision fitness",
    "athletic performance",
    "strength and conditioning",
    "elite training",
    "ONYX",
  ],
  openGraph: {
    title: "ONYX | Precision Fitness",
    description:
      "Train at the global standard. We engineer raw potential into absolute performance.",
    // url: "https://theburncub.com",
    siteName: "ONYX",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 800,
        alt: "ONYX Precision Fitness",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ONYX | Precision Fitness",
    description:
      "Train at the global standard. We engineer raw potential into absolute performance.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white bg-black`}
      >
        <SmoothScrolling>
          <Navbar />
          {children}
          <Footer />
        </SmoothScrolling>
        <Analytics />
      </body>
    </html>
  );
}
