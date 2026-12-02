import type { Metadata } from "next";
import { Anton, Lato } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import { SOCIAL_LINKS } from "@/consts/layout/const-socials";
import {
  CONTACT_EMAILS,
  CONTACT_PHONE,
} from "@/consts/layout/const-contact";
import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";

const fontAnton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const fontLato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MBN Ecuador — Mis Bandas Nacionales",
    template: "%s | MBN Ecuador",
  },
  description:
    "Exposición de artistas ecuatorianos e internacionales, booking, radio y medios en un solo circuito. Mis Bandas Nacionales Ecuador.",
  keywords: [
    "MBN Ecuador",
    "Mis Bandas Nacionales",
    "música ecuatoriana",
    "artistas nacionales",
    "booking",
    "MBN Radio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "MBN Ecuador",
    type: "website",
    locale: "es_EC",
    url: SITE_URL,
  },
  icons: { icon: "/favicon.png" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MBN Ecuador",
  url: SITE_URL,
  logo: `${SITE_URL}${BRAND_LOGO.src}`,
  sameAs: SOCIAL_LINKS.map((social) => social.href),
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: CONTACT_EMAILS,
      telephone: CONTACT_PHONE,
      contactType: "customer service",
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MBN Ecuador",
  url: SITE_URL,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fontAnton.variable} ${fontLato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster theme="dark" position="top-right" />
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </body>
    </html>
  );
}
