import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BambuVilla Infratech LLP | Prefabricated Bamboo Construction & Furniture",
  description:
    "Manufacturers of prefabricated bamboo buildings, construction materials, interior decoration & furniture. Cottages, gazebos, pergolas, agro-tourism. Maharashtra.",
  keywords: ["bamboo construction", "bamboo furniture", "prefabricated bamboo", "bamboo décor", "Chhatrapati Sambhajinagar", "Maharashtra"],
  openGraph: {
    title: "BambuVilla Infratech LLP | Prefabricated Bamboo Construction & Furniture",
    description: "Natural, functional, sustainable bamboo construction and handcrafted décor. #GoNatural #BambooLiving",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${outfit.variable}`}>
      <body className="min-h-screen antialiased font-sans">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
