import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { Link } from "@/i18n/navigation"
import { projects } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"
import { BeforeAfter } from "@/components/before-after"
import { ReviewsWidget } from "@/components/reviews-widget"

export default async function Home() {
  const locale = (await rootLocale()) as "en" | "ar"
  const t = await getTranslations("home")
  const pt = await getTranslations("projects")
  const s = await getTranslations("services")
  const st = await getTranslations("studio")
  const services = s.raw("items") as { title: string; body: string }[]
  const process = st.raw("process") as { title: string; body: string }[]
  const [a, b, c, d] = [projects[0], projects[2], projects[3], projects[1]]
  const swatches = projects.flatMap((p) => p.palette).filter((sw, i, all) => all.findIndex((x) => x.hex === sw.hex) === i).slice(0, 8)
  const arrow = <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>

  return (
    <>
      {/* Hero: asymmetric, oversized image */}
      <section className="an-container grid gap-10 pt-10 pb-16 md:pt-12 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-12 lg:gap-12 lg:pb-12">
        <div className="flex flex-col justify-center lg:col-span-5 lg:py-8">
          <p className="an-eyebrow">{t("eyebrow")}</p>
          <h1 className="font-display mt-6 text-mega">{t("title")}</h1>
          <div className="mt-8 h-px w-24 bg-brass" aria-hidden="true" />
          <p className="mt-8 max-w-md text-lg text-ink-2">{t("lead")}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/consultation" className="inline-flex min-h-12 items-center bg-charcoal px-7 text-[0.9375rem] tracking-[0.04em] text-sand transition-colors duration-500 hover:bg-ink-2">{t("cta")}</Link>
            <Link href="/projects" className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem]"><span className="an-link">{t("ctaSecondary")}</span> {arrow}</Link>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand-deep sm:aspect-[5/4] lg:aspect-auto lg:h-[min(48rem,calc(100dvh-9.5rem))] lg:-me-[var(--an-gutter)]">
            <Image src="/images/palm-living.jpg" alt={projects[0].images[0].alt[locale]} fill loading="eager" fetchPriority="high" quality={70} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <p className="mt-3 text-sm text-muted">{projects[0].title[locale]} · {projects[0].location[locale]}</p>
        </div>
      </section>

      {/* Statement */}
      <section className="an-section border-t border-line-soft">
        <div className="an-container grid lg:grid-cols-12">
          <p data-reveal="text" className="font-display text-h2 lg:col-span-9 lg:col-start-3">{t("statement")}</p>
        </div>
      </section>

      {/* Featured: staggered asymmetric grid */}
      <section className="pb-[var(--an-section)]" aria-labelledby="featured">
        <div className="an-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="an-eyebrow">{t("featured")}</p>
              <h2 id="featured" className="font-display mt-4 max-w-xl text-h2">{t("featuredLead")}</h2>
            </div>
            <Link href="/projects" className="group inline-flex min-h-11 items-center gap-2"><span className="an-link">{t("allProjects")}</span> {arrow}</Link>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12">
            <div className="md:col-span-7"><ProjectCard p={a} locale={locale} categoryLabel={pt(a.category)} sizes="(min-width: 768px) 58vw, 100vw" aspect="aspect-[5/4]" /></div>
            <div className="md:col-span-4 md:col-start-9 md:mt-40"><ProjectCard p={b} locale={locale} categoryLabel={pt(b.category)} sizes="(min-width: 768px) 33vw, 100vw" /></div>
            <div className="md:col-span-5 md:col-start-2"><ProjectCard p={c} locale={locale} categoryLabel={pt(c.category)} sizes="(min-width: 768px) 42vw, 100vw" /></div>
            <div className="md:col-span-5 md:col-start-8 md:mt-28"><ProjectCard p={d} locale={locale} categoryLabel={pt(d.category)} sizes="(min-width: 768px) 42vw, 100vw" aspect="aspect-[4/3]" /></div>
          </div>
        </div>
      </section>

      {/* Before / after */}
      <section className="bg-paper an-section" aria-labelledby="ba">
        <div className="an-container">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="ba" className="font-display text-h2 lg:col-span-5">{t("beforeAfter")}</h2>
            <p className="max-w-lg text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">{t("beforeAfterLead")}</p>
          </div>
          <div className="mt-12">
            <BeforeAfter before="/images/palm-living-sketch.jpg" after="/images/palm-living.jpg" beforeLabel={t("drawing")} afterLabel={t("completed")} alt={projects[0].title[locale]} rtl={locale === "ar"} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="an-section" aria-labelledby="services">
        <div className="an-container grid gap-12 lg:grid-cols-12">
          <h2 id="services" className="font-display text-h2 lg:col-span-4">{t("servicesTitle")}</h2>
          <ol className="lg:col-span-8">
            {services.map((sv, i) => (
              <li key={sv.title} data-reveal="text" className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-7 md:grid-cols-[4rem_1fr_1.2fr] md:gap-8">
                <span className="font-display text-2xl text-brass-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[1.75rem] leading-tight">{sv.title}</h3>
                <p className="col-start-2 text-muted md:col-start-3">{sv.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line-soft an-section" aria-labelledby="process">
        <div className="an-container">
          <h2 id="process" className="font-display text-h2">{t("processTitle")}</h2>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} data-reveal="text">
                <span className="an-eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-3 text-[1.75rem]">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Materials */}
      <section className="bg-sand-deep an-section" aria-labelledby="materials">
        <div className="an-container">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="materials" className="font-display text-h2 lg:col-span-5">{t("materialsTitle")}</h2>
            <p className="max-w-md text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">{t("materialsLead")}</p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {swatches.map((sw) => (
              <li key={sw.hex} data-reveal="text">
                <span className="block aspect-[3/4] shadow-[inset_0_0_0_1px_rgb(28_27_25/0.08)]" style={{ background: sw.hex }} aria-hidden="true" />
                <p className="mt-3 font-medium">{sw.name[locale]}</p>
                <p className="text-sm text-muted">{sw.note[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews (not connected) */}
      <section className="an-container py-16">
        <ReviewsWidget label={t("reviewsLabel")} title={t("reviewsTitle")} body={t("reviewsBody")} />
      </section>

      {/* Consultation CTA */}
      <section className="bg-charcoal text-sand">
        <div className="an-container grid gap-8 py-24 lg:grid-cols-12 lg:py-32">
          <h2 className="font-display text-h1 lg:col-span-7">{t("consultTitle")}</h2>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-sand/85">{t("consultLead")}</p>
            <Link href="/consultation" className="mt-8 inline-flex min-h-12 items-center bg-sand px-7 text-charcoal transition-colors duration-500 hover:bg-paper">{t("cta")}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
