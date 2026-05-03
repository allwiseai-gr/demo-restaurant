import type { Metadata } from "next";
import { Playfair_Display_SC, Karla } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display_SC({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Οι Μερακλήδες — Μεζεδοπωλείο & Ταβέρνα, Αργοστόλι",
  description:
    "Αυθεντικές ελληνικές γεύσεις στο Λιθόστρωτο του Αργοστολίου, Κεφαλονιά. Παραδοσιακά μεζεδάκια, επτανησιακή κουζίνα και κρατήσεις τραπεζιού.",
  keywords: [
    "Μερακλήδες",
    "ταβέρνα Αργοστόλι",
    "μεζεδοπωλείο Κεφαλονιά",
    "Λιθόστρωτο",
    "ελληνική κουζίνα",
  ],
  openGraph: {
    title: "Οι Μερακλήδες — Μεζεδοπωλείο & Ταβέρνα",
    description: "Απλότητα, μεράκι, μνήμη. Στην καρδιά του Λιθοστρώτου.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="el"
      className={`${playfair.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
