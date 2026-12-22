import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PropAI — After-Hours Lead Assistant | PSDigiLabs",
  description:
    "Interactive SaaS demo for an AI Lead Qualification & Viewing Booking System for Real Estate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
