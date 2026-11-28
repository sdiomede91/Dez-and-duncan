import type { Metadata, Viewport } from "next";
import { Young_Serif, Hanken_Grotesk, DM_Mono } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

const display = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-young-serif", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const mono = DM_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-dm-mono", display: "swap" });


const title = "Dez & Duncan | Images, Ads & Short Video for Small Businesses";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [
    "small business marketing",
    "creative agency for small businesses",
    "product photos for small business",
    "social media ads Bergen County",
    "short-form video local business",
    "AI product images",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: "Dez & Duncan | Big-brand creative for the shop down the street",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dez & Duncan | Big-brand creative for the shop down the street",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf4e8",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: siteUrl,
  email: site.email,
  logo: `${siteUrl}/assets/logo.png`,
  image: `${siteUrl}/opengraph-image.png`,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Northern New Jersey" },
    { "@type": "AdministrativeArea", name: "Rockland County, New York" },
  ],
  knowsAbout: ["Product photography", "Social media advertising", "Short-form video"],
  sameAs: site.social.filter((s) => s.url).map((s) => s.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* Marks JS as available before paint so reveal animations never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
