import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { Link } from "@/i18n/navigation"
import { PageIntro } from "@/components/page-intro"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("contact") }
}

export default async function ContactPage() {
  const t = await getTranslations("contact")
  const n = await getTranslations("nav")
  const locale = await rootLocale()
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <section className="an-container an-section grid gap-16 md:grid-cols-2">
        <div className="border-t border-line pt-6">
          <h2 className="font-display text-4xl">{t("dubai")}</h2>
          <p className="mt-4 text-lg">{locale === "ar" ? "القوز، دبي" : "Al Quoz, Dubai"}</p>
          <p className="text-muted">{t("hours")}</p>
          <dl className="mt-6 space-y-3">
            <div><dt className="an-eyebrow">{t("phone")}</dt><dd className="mt-1 text-lg" dir="ltr" lang="en">+971 4 XXX XXXX <span className="text-sm text-muted">({t("phoneNote")})</span></dd></div>
            <div><dt className="an-eyebrow">{t("email")}</dt><dd className="mt-1 text-lg"><a className="an-link" href="mailto:dubai@example.com">dubai@example.com</a></dd></div>
          </dl>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="font-display text-4xl">{t("london")}</h2>
          <p className="mt-4 text-lg">{locale === "ar" ? "كليركنويل، لندن" : "Clerkenwell, London"}</p>
          <p className="text-muted">{t("hoursLondon")}</p>
          <dl className="mt-6 space-y-3">
            <div><dt className="an-eyebrow">{t("phone")}</dt><dd className="mt-1 text-lg" dir="ltr"><a className="an-link" href="tel:+442079460218">020 7946 0218</a></dd></div>
            <div><dt className="an-eyebrow">{t("email")}</dt><dd className="mt-1 text-lg"><a className="an-link" href="mailto:london@example.com">london@example.com</a></dd></div>
          </dl>
        </div>
        <div className="md:col-span-2">
          <p className="an-eyebrow">{t("press")}</p>
          <p className="mt-2 text-lg"><a className="an-link" href="mailto:press@example.com">press@example.com</a></p>
          <Link href="/consultation" className="mt-12 inline-flex min-h-12 items-center bg-charcoal px-7 text-sand transition-colors duration-500 hover:bg-ink-2">{n("consult")}</Link>
        </div>
      </section>
    </>
  )
}
