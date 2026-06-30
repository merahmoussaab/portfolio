import React from "react";
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

// Google Fonts
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Metadata
export const metadata: Metadata = {
  title: "Merah Moussaab - Portfolio",
  description:
    "Portfolio of Merah Moussaab, a developer showcasing web development and e-commerce projects.",
  generator: "Next.js Portfolio",
  icons: {
    icon: [
      { url: "/img.png", media: "(prefers-color-scheme: light)" },
      { url: "/img.png", media: "(prefers-color-scheme: dark)" },
      { url: "/img.png", type: "image/svg+xml" }
    ],
    apple: "/img.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${_spaceGrotesk.variable} ${_jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}