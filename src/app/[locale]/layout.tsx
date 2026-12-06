import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, IBM_Plex_Sans_Arabic, Inter } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { routing } from "@/i18n/routing"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { Motion } from "@/components/site/motion"
import "../globals.css"

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" })
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" })
const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-plex-arabic", subsets: ["arabic"], weight: ["300", "400", "500"], display: "swap" })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://atelier-noor-interiors.vercel.app"


export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale()
  const t = await getTranslations({ locale, namespace: "meta" })
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: `%s · ${locale === "ar" ? "أتيليه نور" : "Atelier Noor"}` },
    description: t("description"),
    applicationName: "Atelier Noor",
    // Sample business: noindex for every search engine so it never ranks as a real studio.
    // Only the Internet Archive's bot may archive it.
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    other: { "archive.org_bot": "index, follow" },
    openGraph: {
      type: "website",
      siteName: "Atelier Noor",
      title: t("title"),
      description: t("description"),
      locale: locale === "ar" ? "ar_AE" : "en_GB",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Atelier Noor interior design website" }],
    },
    icons: { icon: "/icon.svg" },
  }
}

export const viewport: Viewport = { themeColor: "#ede6db" }

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale()
  if (!hasLocale(routing.locales, locale)) notFound()
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${cormorant.variable} ${inter.variable} ${plexArabic.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <SiteHeader />
          <main id="main" className="flex-1">{children}</main>
          <SiteFooter />
          <Motion />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
