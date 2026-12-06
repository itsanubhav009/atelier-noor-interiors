import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Wordmark } from "./wordmark"
import { LocaleSwitch } from "./locale-switch"
import { MobileMenu } from "./mobile-menu"

export async function SiteHeader() {
  const t = await getTranslations("nav")
  const links = [
    { href: "/projects", label: t("projects") },
    { href: "/services", label: t("services") },
    { href: "/studio", label: t("studio") },
    { href: "/contact", label: t("contact") },
  ]
  return (
    <header className="relative z-40 border-b border-line-soft">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50 focus:bg-charcoal focus:px-4 focus:py-3 focus:text-sand">{t("skip")}</a>
      <div className="an-container flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label={t("home")} className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="an-link py-2 text-[0.9375rem] text-ink-2 hover:text-charcoal">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Suspense fallback={<span className="inline-block min-h-11 min-w-11 border border-line" />}>
            <LocaleSwitch />
          </Suspense>
          <Link href="/consultation" className="hidden min-h-11 items-center bg-charcoal px-5 text-sm tracking-[0.04em] text-sand transition-colors duration-500 hover:bg-ink-2 sm:inline-flex">
            {t("consult")}
          </Link>
          <MobileMenu links={[...links, { href: "/consultation", label: t("consult") }]} />
        </div>
      </div>
    </header>
  )
}
