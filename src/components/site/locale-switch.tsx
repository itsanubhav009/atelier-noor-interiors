"use client"

import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"
import { usePathname } from "@/i18n/navigation"

/**
 * One tap mirrors the whole site: same page, other language, other direction.
 * A full document load (plain <a>) because <html lang dir> lives in the root layout.
 */
export function LocaleSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("nav")
  const locale = useLocale()
  const pathname = usePathname()
  const search = useSearchParams()
  const other = locale === "ar" ? "en" : "ar"
  const qs = search.toString()
  const href = `/${other}${pathname === "/" ? "" : pathname}${qs ? `?${qs}` : ""}`
  return (
    <a
      href={href}
      lang={other}
      hrefLang={other}
      aria-label={t("switchLabel")}
      data-testid="locale-switch"
      className={`inline-flex min-h-11 min-w-11 items-center justify-center border border-line px-3 text-sm transition-colors duration-500 hover:border-charcoal hover:bg-charcoal hover:text-sand ${other === "ar" ? "font-[family-name:var(--font-plex-arabic)]" : "font-sans tracking-[0.12em]"} ${className}`}
    >
      {t("switch")}
    </a>
  )
}
