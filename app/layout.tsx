import { Geist, Oswald } from "next/font/google";
import type { Metadata } from "next";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "FrameHub",
  description:
    "Discover and book 4,800+ vetted production spaces — soundstages, photo studios, and LED volumes — for filmmakers and photographers.",
};

const geist = Geist({ 
  subsets: ["latin"], 
  variable: "--font-sans" 
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        geist.variable,
        oswald.variable
      )}
    >
      <body>
        <Navbar />
        <ThemeProvider>
          
          {children}

        </ThemeProvider>
        <Footer />
      </body>
    </html>
  );
}