import type { Metadata } from "next"
import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { Link } from "@/i18n/navigation"
import { PageIntro } from "@/components/page-intro"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("services") }
}

export default async function ServicesPage() {
  const t = await getTranslations("services")
  const n = await getTranslations("nav")
  const items = t.raw("items") as { title: string; body: string }[]
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <section className="an-container an-section">
        <ol className="grid gap-x-12 md:grid-cols-2">
          {items.map((s, i) => (
            <li key={s.title} data-reveal="text" className="border-t border-line py-10">
              <span className="font-display text-3xl text-brass-ink">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display mt-4 text-[2.25rem] leading-tight">{s.title}</h2>
              <p className="mt-3 max-w-md text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-paper">
        <div className="an-container grid items-center gap-12 py-20 lg:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand-deep lg:col-span-5" data-reveal="image">
            <Image src="/images/marylebone-alcove.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="object-cover" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-h2">{t("fees")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-2">{t("feesBody")}</p>
            <Link href="/consultation" className="mt-10 inline-flex min-h-12 items-center bg-charcoal px-7 text-sand transition-colors duration-500 hover:bg-ink-2">{n("consult")}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
