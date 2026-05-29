import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gouthusireesha.in"),
  title: {
    default: "Gouthu Sireesha | MLA, Palasa Constituency",
    template: "%s | Gouthu Sireesha",
  },
  description:
    "Premium official digital presence for Gouthu Sireesha, MLA of Palasa Constituency, focused on public service, constituency development, citizen engagement and family legacy.",
  keywords: [
    "Gouthu Sireesha",
    "Palasa MLA",
    "Srikakulam",
    "Andhra Pradesh MLA",
    "Public grievance Palasa",
    "Gouthu Latchanna",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      te: "/?lang=te",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Gouthu Sireesha",
    title: "Gouthu Sireesha | MLA, Palasa Constituency",
    description:
      "Leadership, legacy, constituency development and citizen engagement for Palasa, Andhra Pradesh.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gouthu Sireesha | MLA, Palasa Constituency",
    description:
      "A modern citizen-first platform for Palasa constituency development and public service.",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFF00" },
    { media: "(prefers-color-scheme: dark)", color: "#2B2626" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
