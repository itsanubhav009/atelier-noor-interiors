import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { Link } from "@/i18n/navigation"
import { projects, projectBySlug } from "@/lib/projects"
import { BeforeAfter } from "@/components/before-after"
import { Gallery } from "@/components/gallery"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const locale = (await rootLocale()) as "en" | "ar"
  const p = projectBySlug(slug)
  return p ? { title: p.title[locale], description: p.summary[locale] } : {}
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params
  const locale = (await rootLocale()) as "en" | "ar"
  const p = projectBySlug(slug)
  if (!p) notFound()
  const t = await getTranslations("projects")
  const h = await getTranslations("home")
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const facts = [
    [t("location"), p.location[locale]],
    [t("size"), `${p.sizeM2.toLocaleString(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB")} m²`],
    [t("scope"), p.scope[locale]],
    [t("year"), String(p.year)],
  ]
  return (
    <article>
      <header className="an-container pt-10 md:pt-16">
        <Link href="/projects" className="group inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-charcoal">
          <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span> <span className="an-link">{t("back")}</span>
        </Link>
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="an-eyebrow">{t(p.category)}</p>
            <h1 className="font-display mt-4 text-h1">{p.title[locale]}</h1>
          </div>
          <p className="max-w-md text-lg text-ink-2 lg:col-span-4 lg:self-end">{p.summary[locale]}</p>
        </div>
      </header>
      <div className="relative mt-12 aspect-[4/3] w-full overflow-hidden bg-sand-deep md:aspect-[21/9]">
        <Image src={p.hero} alt={p.images[0].alt[locale]} fill loading="eager" fetchPriority="high" quality={70} sizes="100vw" className="object-cover" />
      </div>

      <section className="an-container an-section grid gap-12 lg:grid-cols-12">
        <dl className="grid grid-cols-2 gap-6 self-start lg:col-span-4 lg:grid-cols-1">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-line pt-3">
              <dt className="an-eyebrow">{k}</dt>
              <dd className="mt-1 text-lg">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-10 lg:col-span-7 lg:col-start-6">
          <div data-reveal="text">
            <h2 className="font-display text-[2rem]">{t("story")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{p.brief[locale]}</p>
          </div>
          <div data-reveal="text">
            <h2 className="font-display text-[2rem]">{t("approach")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{p.approach[locale]}</p>
          </div>
        </div>
      </section>

      {p.beforeAfter && (
        <section className="bg-paper an-section" aria-labelledby="ba">
          <div className="an-container">
            <h2 id="ba" className="font-display text-h2">{t("beforeAfterTitle")}</h2>
            <p className="mt-3 text-muted">{t("beforeAfterNote")}</p>
            <div className="mt-10">
              <BeforeAfter before={p.beforeAfter.before} after={p.beforeAfter.after} beforeLabel={h("drawing")} afterLabel={h("completed")} alt={p.title[locale]} rtl={locale === "ar"} />
            </div>
          </div>
        </section>
      )}

      <section className="an-container an-section" aria-labelledby="palette">
        <h2 id="palette" className="font-display text-h2">{t("palette")}</h2>
        <ul className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5" data-testid="palette">
          {p.palette.map((sw) => (
            <li key={sw.hex}>
              <span className="block aspect-square shadow-[inset_0_0_0_1px_rgb(28_27_25/0.08)]" style={{ background: sw.hex }} aria-hidden="true" />
              <p className="mt-3 font-medium">{sw.name[locale]}</p>
              <p className="text-sm text-muted">{sw.note[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="an-container pb-[var(--an-section)]" aria-labelledby="gallery">
        <h2 id="gallery" className="font-display mb-10 text-h2">{t("gallery")}</h2>
        <Gallery images={p.images.map((i) => ({ src: i.src, alt: i.alt[locale] }))} />
      </section>

      <Link href={`/projects/${next.slug}`} className="group block bg-charcoal text-sand">
        <div className="an-container flex items-end justify-between gap-6 py-20">
          <div>
            <p className="an-eyebrow !text-sand/70">{t("next")}</p>
            <p className="font-display mt-3 text-h1">{next.title[locale]}</p>
          </div>
          <span aria-hidden="true" className="font-display inline-block text-6xl transition-transform duration-700 ease-an group-hover:translate-x-2 rtl:-scale-x-100 rtl:group-hover:-translate-x-2">→</span>
        </div>
      </Link>
    </article>
  )
}
