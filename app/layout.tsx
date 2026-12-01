import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const description =
  "Kavya Sakthivel is a Computer Science student at VIT Chennai building software around data, machine learning, and real-world problems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Kavya Sakthivel | Software Engineering · Data · Machine Learning",
  description,
  openGraph: {
    title: "Kavya Sakthivel | Software Engineering · Data · Machine Learning",
    description,
    type: "website",
    url: "/",
    siteName: "Kavya Sakthivel",
  },
  twitter: { card: "summary", title: "Kavya Sakthivel", description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
