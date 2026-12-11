import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const title = "Helgi Helgason — Product engineer";
const description =
  "Product engineer in Reykjavík building web platforms for healthcare, finance, culture and commerce.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hhelgason.io"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Helgi Helgason",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
