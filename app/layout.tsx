import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saleek Ali Vallikkad | AI/ML Engineer & Data Scientist",
  description:
    "Portfolio of Saleek Ali Vallikkad — AI/ML Engineer and Data Science postgraduate exploring machine learning, computer vision, data analytics and intelligent applications.",
  keywords: [
    "Saleek Ali Vallikkad",
    "AI/ML Engineer",
    "Data Scientist",
    "Machine Learning",
    "Computer Vision",
    "Data Analytics",
    "Portfolio",
  ],
  openGraph: {
    title: "Saleek Ali Vallikkad | AI/ML Engineer & Data Scientist",
    description:
      "Explore my work in artificial intelligence, machine learning, computer vision and data science.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}