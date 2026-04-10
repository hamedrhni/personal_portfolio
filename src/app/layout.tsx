import type { Metadata } from "next";
import localFont from "next/font/local";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const neueMontreal = localFont({
  src: [
    {
      path: "../../public/fonts/PPNeueMontreal-Regular.woff2",
      weight: "450",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPNeueMontreal-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamed Rahmani — Financial Data Analyst & PhD Researcher",
  description:
    "Financial Data Specialist with 8+ years bridging General Ledger accounting and Data Science. PhD Candidate at Maastricht University applying Machine Learning to economic policy research.",
  icons: {
    icon: "/seo/favicon.jpg",
    apple: "/seo/webclip.jpg",
  },
  openGraph: {
    images: ["/seo/ogimage.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neueMontreal.variable} lenis`}>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
