import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { AdminEnquiries } from "@/components/admin-enquiries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("admin") }
}

export default async function AdminPage() {
  const t = await getTranslations("admin")
  return (
    <section className="an-container min-h-[80dvh] pt-14 pb-24 md:pt-20">
      <h1 className="font-display text-h1">{t("title")}</h1>
      <p className="mt-3 max-w-xl text-lg text-ink-2">{t("lead")}</p>
      <div className="mt-12"><AdminEnquiries /></div>
    </section>
  )
}
