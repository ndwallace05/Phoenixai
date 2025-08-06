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
  title: "Fhynix - Your Personal Productivity & Lifestyle Assistant",
  description: "Fhynix helps you build healthy habits, manage your time, and improve your productivity with AI-powered insights and personalized recommendations.",
  keywords: ["Fhynix", "productivity", "habits", "lifestyle", "AI", "time management", "wellness", "personal development"],
  authors: [{ name: "Fhynix Team" }],
  openGraph: {
    title: "Fhynix - Your Personal Productivity & Lifestyle Assistant",
    description: "Build healthy habits, manage your time, and improve your productivity with AI-powered insights.",
    url: "https://fhynix.app",
    siteName: "Fhynix",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fhynix - Your Personal Productivity & Lifestyle Assistant",
    description: "Build healthy habits, manage your time, and improve your productivity with AI-powered insights.",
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
