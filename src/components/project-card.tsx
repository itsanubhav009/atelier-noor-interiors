import Image from "next/image"
import { Link } from "@/i18n/navigation"
import type { Project } from "@/lib/projects"

export function ProjectCard({ p, locale, categoryLabel, aspect = "aspect-[4/5]", sizes, priority = false, level = 3 }: { p: Project; locale: "en" | "ar"; categoryLabel: string; aspect?: string; sizes: string; priority?: boolean; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3"
  return (
    <Link href={`/projects/${p.slug}`} className="group block" data-testid="project-card">
      <div className={`relative overflow-hidden bg-sand-deep ${aspect}`} data-reveal={priority ? undefined : "image"}>
        <Image src={p.hero} alt={p.images[0].alt[locale]} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} quality={70} className="object-cover transition-transform duration-[1600ms] ease-an group-hover:scale-[1.035]" />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4">
        <H className="font-display text-[1.75rem] leading-tight md:text-[2rem]">{p.title[locale]}</H>
        <span className="shrink-0 text-xs tracking-[0.16em] text-brass-ink uppercase">{categoryLabel}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{p.location[locale]} · {p.year}</p>
    </Link>
  )
}
