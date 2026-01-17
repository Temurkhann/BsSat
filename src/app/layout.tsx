import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sat-academy.com"),
  title: {
    template: "%s | SAT Academy",
    default: "SAT Academy - Expert Test Preparation & Tutoring",
  },
  description:
    "Comprehensive SAT preparation courses with expert tutoring. Master SAT Math and Verbal sections with our proven study methods and practice tests.",
  keywords: ["SAT prep", "SAT tutoring", "SAT Math", "SAT Verbal", "SAT courses", "test preparation"],
  authors: [{ name: "SAT Academy" }],
  creator: "SAT Academy",
  publisher: "SAT Academy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "SAT Academy",
    title: "SAT Academy - Expert Test Preparation & Tutoring",
    description:
      "Comprehensive SAT preparation courses with expert tutoring. Master SAT Math and Verbal sections with our proven study methods.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SAT Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAT Academy - Expert Test Preparation & Tutoring",
    description:
      "Comprehensive SAT preparation courses with expert tutoring. Master SAT Math and Verbal sections with our proven study methods.",
    images: ["/og-image.jpg"],
    creator: "@satacademy",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
