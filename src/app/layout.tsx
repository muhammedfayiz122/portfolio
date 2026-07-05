import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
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
  title: "Muhammed Fayiz — AI Automation Engineer & Python Developer",
  description:
    "Portfolio of Muhammed Fayiz — AI Automation Engineer, Python Developer, and Agentic Systems Builder. Specializing in multi-agent AI systems, RAG pipelines, FastAPI backends, and Azure cloud deployments.",
  keywords: [
    "AI Automation Engineer",
    "Python Developer",
    "Agentic Systems",
    "LangGraph",
    "Autogen",
    "FastAPI",
    "Multi-Agent AI",
    "Portfolio",
    "Muhammed Fayiz",
  ],
  openGraph: {
    title: "Muhammed Fayiz — AI Automation Engineer",
    description:
      "Building AI-powered systems that think, act, and automate complex workflows.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Fayiz — AI Automation Engineer",
    description:
      "Building AI-powered systems that think, act, and automate complex workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
