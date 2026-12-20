import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { branchesData } from "@/data/branches";

export const metadata: Metadata = {
  metadataBase: new URL("https://brundavanakalanikethana.in"),
  title: {
    default: `${siteConfig.brandName} — Institute of Bharatanatyam, Bengaluru`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru. Founded in 2016 by Vidushi Smt. Shreya Balaji. Structured classical Bharatanatyam training, KSGHU & Gandharva examination coaching across Thyagarajanagar, Basaveshwaranagar and Vidyaranyapura.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.fullName,
    title: `${siteConfig.brandName} — Institute of Bharatanatyam, Bengaluru`,
    description:
      "Classical Bharatanatyam training, examination preparation and stage performances in Bengaluru since 2016.",
    images: [
      {
        url: "/media/hero-image.png",
        width: 1200,
        height: 675,
        alt: "Classical Bharatanatyam dancer from Brundavana Kalanikethana",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const institutionJsonLd = {
    "@context": "https://schema.org",
    "@type": "PerformingArtsTheater",
    name: siteConfig.fullName,
    alternateName: siteConfig.shortName,
    logo: "/icon-512.png",
    image: "/icon-512.png",
    foundingDate: String(siteConfig.establishedYear),
    founder: {
      "@type": "Person",
      name: siteConfig.founderName,
      jobTitle: siteConfig.founderTitle,
    },
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phones.map((p) => `+91${p}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: branchesData[0].address,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: [
      "Thyagarajanagar, Bengaluru",
      "Basaveshwaranagar, Bengaluru",
      "Vidyaranyapura, Bengaluru",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#2D262B] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#B52754] focus:text-white focus:rounded-[6px]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(institutionJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
