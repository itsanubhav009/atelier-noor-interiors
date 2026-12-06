import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { ConsultationForm } from "@/components/consultation-form"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("consultation") }
}

export default async function ConsultationPage() {
  const t = await getTranslations("consult")
  return (
    <section className="an-container pt-14 pb-[var(--an-section)] md:pt-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-h1">{t("title")}</h1>
        <p className="mt-4 text-lg text-ink-2">{t("lead")}</p>
      </div>
      <div className="mt-14">
        <ConsultationForm />
      </div>
    </section>
  )
}
