import type { Metadata } from "next"
import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { PageIntro } from "@/components/page-intro"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("studio") }
}

export default async function StudioPage() {
  const t = await getTranslations("studio")
  const team = t.raw("team") as { initials: string; role: string }[]
  const process = t.raw("process") as { title: string; body: string }[]
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <section className="an-container an-section grid gap-12 lg:grid-cols-12">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand-deep lg:col-span-5" data-reveal="image">
          <Image src="/images/seef-library.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="object-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <h2 className="font-display text-h2">{t("storyTitle")}</h2>
          <p className="mt-6 text-xl leading-relaxed text-ink-2">{t("story")}</p>
        </div>
      </section>
      <section className="border-t border-line-soft an-section">
        <div className="an-container">
          <h2 className="font-display text-h2">{t("teamTitle")}</h2>
          <ul className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {team.map((m) => (
              <li key={m.initials}>
                <span className="font-display grid aspect-square place-items-center bg-sand-deep text-6xl text-ink-2" aria-hidden="true">{m.initials}</span>
                <p className="mt-4 font-medium">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-charcoal text-sand an-section">
        <div className="an-container">
          <ol className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} data-reveal="text" className="border-t border-sand/20 pt-6">
                <span className="font-display text-4xl text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-4 text-3xl">{p.title}</h3>
                <p className="mt-3 text-sand/80">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
