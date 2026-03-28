import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Velocity — Ship faster. Break less. Sleep more.",
  description:
    "Velocity supercharges your development workflow with AI-powered code review, automated testing, and one-click deploys.",
  openGraph: {
    title: "Velocity — Ship faster. Break less. Sleep more.",
    description:
      "Velocity supercharges your development workflow with AI-powered code review, automated testing, and one-click deploys.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velocity — Ship faster. Break less. Sleep more.",
    description:
      "Velocity supercharges your development workflow with AI-powered code review, automated testing, and one-click deploys.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
