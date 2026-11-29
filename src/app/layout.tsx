import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { CookieConsentProvider } from "../components/CookieConsent";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Dental Centrum | Gabinet stomatologiczny",
  description:
    "Poznaj Dental Centrum – gabinet stomatologiczny, w którym dbamy o zdrowie Twoich zębów i komfort podczas wizyty.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body
        suppressHydrationWarning={true}
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#F8F9FA] text-[#1A252F]`}
      >
        <CookieConsentProvider>
          <Navbar />
          {children}
          <Footer />
        </CookieConsentProvider>
      </body>
    </html>
  );
}