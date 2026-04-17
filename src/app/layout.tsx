import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABI PAPPAYA | அபி பப்பாளி கடை — Fresh Papaya & Fruits, Coimbatore",
  description:
    "ABI PAPPAYA (அபி பப்பாளி கடை) — Coimbatore's freshest papaya and tropical fruit shop. Farm-fresh, hygienic, and wholesale available. Located in Peelamedu, Coimbatore.",
  keywords: [
    "Abi Pappaya",
    "papaya Coimbatore",
    "fresh fruits Coimbatore",
    "fruit shop Peelamedu",
    "wholesale fruits",
    "அபி பப்பாளி",
  ],
  openGraph: {
    title: "ABI PAPPAYA | Fresh Papaya & Fruits, Coimbatore",
    description: "Farm-fresh papaya and tropical fruits. Wholesale available. Located in Peelamedu, Coimbatore.",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
