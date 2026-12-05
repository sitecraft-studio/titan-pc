import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchDialog } from "@/components/layout/search-dialog";
import { absoluteUrl, siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "../../public/fonts/Manrope-Variable.ttf",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const unbounded = localFont({
  src: "../../public/fonts/Unbounded-Variable.ttf",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.legalName} — игровые компьютеры и комплектующие`,
    template: `%s — ${siteConfig.legalName}`,
  },
  description: siteConfig.description,
  keywords: [
    "игровые компьютеры",
    "игровой ПК",
    "сборка ПК",
    "комплектующие",
    "Санкт-Петербург",
    "RTX 4090",
    "конфигуратор ПК",
    "PLAYZONE",
    "TITAN",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: `${siteConfig.legalName} — игровые компьютеры TITAN`,
    description: siteConfig.description,
    images: [
      {
        url: absoluteUrl("/og-image.jpg"),
        width: 1200,
        height: 630,
        alt: "PLAYZONE SPb — игровые компьютеры TITAN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.legalName} — игровые компьютеры TITAN`,
    description: siteConfig.description,
    images: [absoluteUrl("/og-image.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: `${siteConfig.url}/og-image.jpg`,
  priceRange: "₽₽₽",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Лиговский пр., 74",
    addressLocality: "Санкт-Петербург",
    addressCountry: "RU",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "21:00",
  },
  sameAs: [siteConfig.telegram, siteConfig.vk],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${unbounded.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-[#04121F] transition-transform focus:translate-y-0"
        >
          Перейти к содержимому
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchDialog />
        <Toaster
          theme="dark"
          position="bottom-right"
          richColors
          toastOptions={{
            style: {
              background: "#12121A",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#fff",
            },
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
