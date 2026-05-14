import type { Metadata } from "next";
import { Fraunces, Mukta_Vaani, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  weight: "100 900",
});

const mukta = Mukta_Vaani({
  subsets: ["latin"],
  variable: "--font-mukta",
  weight: ["400", "500", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anna — Be home, even when you're not.",
  description:
    "Anna is a WhatsApp AI concierge for Indian families living apart. Maa speaks. You approve. We deliver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${geist.variable} ${mukta.variable} ${jetbrains.variable} font-ui antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
