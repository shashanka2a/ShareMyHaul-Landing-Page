import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShareMyHaul — Carpool for Cargo",
  description: "Share U-Haul space and split moving costs with verified students.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "ShareMyHaul",
    description: "Carpool for Cargo - Made for Students",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

