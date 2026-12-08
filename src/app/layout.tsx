import type { Metadata } from "next";
import { Orbitron, Share_Tech_Mono } from "next/font/google";

import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/cyberpunk/MatrixRain";
import CRTOverlay from "@/components/cyberpunk/CRTOverlay";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron-next",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sharetech-next",
});

export const metadata: Metadata = {
  title: "My World | Underground Cyberspace",
  description:
    "An independent digital space exploring technology, artificial intelligence, robotics, science fiction and the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${orbitron.variable} ${shareTechMono.variable}`}
    >
      <body className='cyber-background font-sharetech relative isolate flex min-h-dvh flex-col antialiased'>
        <MatrixRain />

        <Header />

        <main
          id='main-content'
          className='relative z-10 flex w-full flex-1 flex-col items-center pt-28'
        >
          {children}
        </main>

        <Footer />

        <CRTOverlay />
      </body>
    </html>
  );
}
