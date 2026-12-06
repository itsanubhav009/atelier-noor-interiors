import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"

export default async function NotFound() {
  const t = await getTranslations("notFound")
  return (
    <section className="an-container py-32">
      <h1 className="font-display text-h1">{t("title")}</h1>
      <p className="mt-4 text-lg text-ink-2">{t("body")}</p>
      <Link href="/projects" className="mt-10 inline-flex min-h-12 items-center bg-charcoal px-7 text-sand">{t("cta")}</Link>
    </section>
  )
}
