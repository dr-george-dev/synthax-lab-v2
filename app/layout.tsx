import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google"; // 1. Import the new font
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import ScrollFader from "./components/ui/ScrollFader";

// 2. Configure the Tech Font
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space", // We give it a variable name
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "SYNTHAX // Digital Lab",
    template: "%s | SYNTHAX"
  },
  description: "The digital laboratory of a Systems Architect. Specializing in High-Fidelity Audio, Next.js, and Decentralized Infrastructure (Web3).",
  keywords: ["Next.js", "Web3", "Audio Engineering", "React", "TypeScript", "Solidity", "Systems Architect"],
  authors: [{ name: "George Labe" }], // REPLACE WITH YOUR REAL NAME
  creator: "Your Name",
  openGraph: {
    title: "SYNTHAX // Digital Lab",
    description: "Engineering the Open Web. High-performance Next.js & Web3 Audio.",
    url: "https://synthax.vercel.app", // We will get this URL soon
    siteName: "SYNTHAX",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYNTHAX // Digital Lab",
    description: "Engineering the Open Web.",
    creator: "@dr-georgeeee", // REPLACE THIS
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Inside app/layout.tsx

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* ADD 'overflow-x-hidden' HERE 👇 */}
      <body className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]`}>
        <Navbar />
        {/* We wrap children in a constraint too, just to be safe */}
        <div className="w-full max-w-[100vw] overflow-x-hidden">
          {children}
        </div>
        <ScrollFader />
      </body>
    </html>
  );
}
