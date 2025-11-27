/**
 * Root Layout Component
 * 
 * This is the main layout wrapper for the entire application.
 * It includes the HTML structure, metadata, and global styles.
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/* 
 * Inter font - clean, professional, and optimized for web
 * Using Next.js font optimization for better performance
 */
const inter = Inter({ 
  subsets: ["latin"],
  display: "swap", // Prevents flash of invisible text
  variable: "--font-inter",
});

/* SEO Metadata - Essential for search engine visibility */
export const metadata: Metadata = {
  title: "Budget-Friendly Websites | Affordable Web Development for Small Businesses",
  description: "Get professional, affordable websites that grow with your business. Fast delivery, budget-optimized development, and easy future upgrades. Perfect for startups and small businesses.",
  keywords: ["affordable websites", "small business websites", "budget web development", "startup websites", "landing pages"],
  authors: [{ name: "Your Company Name" }],
  openGraph: {
    title: "Budget-Friendly Websites | Affordable Web Development",
    description: "Professional websites that grow with your business. Fast, affordable, and scalable.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Budget-Friendly Websites | Affordable Web Development",
    description: "Professional websites that grow with your business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
