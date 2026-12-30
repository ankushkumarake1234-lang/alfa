import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { COMPANY } from "@/config/company";
import { SITE_URL } from "@/config/seo";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.shortDescription,
  applicationName: COMPANY.name,
  keywords: [
    "ALFA Engineering",
    "Bhosari Pune",
    "Press Tools",
    "Plastic Moulds",
    "Jigs and Fixtures",
    "Standard Die Sets",
    "Mould Bases",
    "Precision Tool Room Work",
    "Jig Boring",
    "CNC Wire Cut Jobs",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description: COMPANY.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#10263D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable}`}
    >
      <body className="font-sans antialiased">
        <SmoothScrollProvider>
          <SiteShell>{children}</SiteShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
