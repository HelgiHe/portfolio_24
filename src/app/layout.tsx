import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

// Schibsted Grotesk (SIL OFL), self-hosted. The latin subset covers Icelandic (þ ð æ ö á é í ó ú ý).
const sans = localFont({
  src: "./fonts/schibsted-grotesk-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--font-sans",
  display: "swap",
});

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

export const viewport: Viewport = {
  themeColor: "#F2F0EB",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
