import type { Metadata } from "next";
import { Geist, Geist_Mono, Red_Hat_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "El Vueltero's Galley",
  description: 'Galería de dibujos de "El Vueltero" / Ranuuki',
  icons:{
    icon:"./favicon.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${redHatMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
