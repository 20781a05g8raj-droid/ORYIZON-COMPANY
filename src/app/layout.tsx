import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ClientToaster } from "@/components/layout/ClientToaster";
import { SmoothScrollWrapper } from "@/components/layout/SmoothScrollWrapper";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Organic Moringa Powder for Daily Health & Immunity | Oryizon",
    template: "%s | Oryizon",
  },
  description:
    "Shop shade-dried organic moringa powder rich in vitamins & antioxidants. Lab-tested, FSSAI certified, delivered across India & Nepal.",
  authors: [{ name: "Oryizon" }],
  creator: "Oryizon",
  publisher: "Oryizon",
  openGraph: {
    title: "Organic Moringa Powder for Daily Health & Immunity | Oryizon",
    description:
      "Shop shade-dried organic moringa powder rich in vitamins & antioxidants. Lab-tested, FSSAI certified, delivered across India & Nepal.",
    url: `${SITE_URL}/`,
    siteName: "Oryizon",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Oryizon 100% Pure Organic Moringa Powder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Organic Moringa Powder for Daily Health & Immunity | Oryizon",
    description:
      "Shop shade-dried organic moringa powder rich in vitamins & antioxidants. Lab-tested, FSSAI certified, delivered across India & Nepal.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "nG-qaoOchoYSHUZ9p6C3CWTMYoB4yeV_gNc1GcXPRqM",
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "OnlineStore"],
      "@id": `${SITE_URL}/#organization`,
      name: "Oryizon",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/oryizon-logo.png`,
        contentUrl: `${SITE_URL}/images/oryizon-logo.png`,
        caption: "Oryizon",
      },
      image: `${SITE_URL}/images/oryizon-logo.png`,
      description:
        "Premium 100% Pure Organic Moringa Powder producer delivering across India, Bihar & Nepal.",
      email: "oryizoncompany@gmail.com",
      telephone: "+918969124404",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Singhpur Haraiya",
        addressLocality: "Raxaul",
        addressRegion: "Bihar",
        postalCode: "845350",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.facebook.com/oryizon",
        "https://www.instagram.com/oryizon",
        "https://twitter.com/oryizon",
        "https://youtube.com/oryizon",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-8969124404",
        contactType: "customer service",
        areaServed: ["IN", "NP"],
        availableLanguage: ["English", "Hindi"],
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        "@id": `${SITE_URL}/#return-policy`,
        applicableCountry: ["IN", "NP"],
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Oryizon - Pure Organic Moringa Superfood",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

const speculationRules = {
  prefetch: [
    {
      source: "list",
      urls: [
        "/products",
        "/products/organic-moringa-powder-250g",
        "/blog",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(speculationRules) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <ClientToaster />
        <SmoothScrollWrapper>
          <Header />
          <CartDrawer />
          <main suppressHydrationWarning>{children}</main>
          <Footer />
        </SmoothScrollWrapper>
      </body>
    </html>
  );
}
