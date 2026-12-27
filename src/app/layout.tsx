import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const siteTitle = "Part Time Tamantirto";
const siteDescription =
  "Lowongan kerja paruh waktu di sekitar Tamantirto dan Kasihan, Bantul. Dari warung, kafe, laundry, sampai studio foto, dipilih supaya cocok dengan jadwal kuliah.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  applicationName: siteTitle,
  keywords: [
    "loker part time Tamantirto",
    "kerja part time mahasiswa UMY",
    "kerja part time mahasiswa UAA",
    "lowongan kerja Kasihan Bantul",
    "Part Time Tamantirto",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    locale: "id_ID",
    type: "website",
    siteName: siteTitle,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
