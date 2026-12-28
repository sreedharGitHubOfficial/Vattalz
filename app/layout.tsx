import type { Metadata } from "next";
import { Boogaloo, JetBrains_Mono, Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
});

const logo = Boogaloo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-logo",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Discibrix® VattalZ — Potato Crisps | Flavour & Ingredient Dossier",
  description:
    "No compromise on you. No compromise on your taste. Explore all four Discibrix VattalZ potato crisp flavours — Barbeque, Sour Cream & Onion, Tomato Chilli, and Peri Peri — with full printed ingredient declarations.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${logo.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
