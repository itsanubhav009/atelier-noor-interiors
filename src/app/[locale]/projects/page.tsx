import type { Metadata } from "next"
import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import { locale as rootLocale } from "next/root-params"
import { ProjectsGrid, ProjectsGridView } from "@/components/projects-grid"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await rootLocale(), namespace: "meta" })
  return { title: t("projects") }
}

export default async function ProjectsPage() {
  const t = await getTranslations("projects")
  return (
    <section className="an-container pt-14 pb-[var(--an-section)] md:pt-20">
      <div className="grid gap-6 lg:grid-cols-12">
        <h1 className="font-display text-mega lg:col-span-7">{t("title")}</h1>
        <p className="max-w-md text-lg text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">{t("lead")}</p>
      </div>
      <div className="mt-14">
        <Suspense fallback={<ProjectsGridView filter="all" />}>
          <ProjectsGrid />
        </Suspense>
      </div>
    </section>
  )
}
