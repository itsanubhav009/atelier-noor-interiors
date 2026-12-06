"use client"

import { useSearchParams } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import { projects, type Category } from "@/lib/projects"
import { ProjectCard } from "./project-card"

const FILTERS = ["all", "residential", "commercial", "hospitality"] as const
type Filter = (typeof FILTERS)[number]

export function ProjectsGridView({ filter, onFilter }: { filter: Filter; onFilter?: (f: Filter) => void }) {
  const t = useTranslations("projects")
  const locale = useLocale() as "en" | "ar"
  const list = projects.filter((p) => filter === "all" || p.category === (filter as Category))
  return (
    <>
      <div role="group" aria-label={t("filter")} className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => onFilter?.(f)}
            data-testid={`filter-${f}`}
            className={`min-h-11 border px-5 text-sm transition-colors duration-500 ${filter === f ? "border-charcoal bg-charcoal text-sand" : "border-line text-ink-2 hover:border-charcoal"}`}
          >
            {t(f)}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mt-16 text-muted">{t("empty")}</p>
      ) : (
        <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
          {list.map((p, i) => (
            <li key={p.slug} className={i % 3 === 0 ? "lg:col-span-7" : i % 3 === 1 ? "lg:col-span-5 lg:mt-24" : "lg:col-span-6 lg:col-start-4"}>
              <ProjectCard level={2} p={p} locale={locale} categoryLabel={t(p.category)} priority={i < 2} sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" aspect={i % 3 === 0 ? "aspect-[5/4]" : "aspect-[4/5]"} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function ProjectsGrid() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get("type")
  const filter: Filter = FILTERS.includes(raw as Filter) ? (raw as Filter) : "all"
  return <ProjectsGridView filter={filter} onFilter={(f) => router.replace(f === "all" ? pathname : `${pathname}?type=${f}`, { scroll: false })} />
}
