import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CareerCompass AI — Your AI Career Guide",
  description:
    "AI-powered career guidance platform for Indian students. Take a personalized assessment, explore 20+ career paths, get roadmaps, salary info, and chat with our AI career counsellor.",
  keywords: "career guidance, career counselling, Indian students, career assessment, career roadmap, salary guide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        <Navbar />
        <main style={{ flex: 1, paddingTop: 72 }}>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
