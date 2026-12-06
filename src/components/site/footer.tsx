import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Wordmark } from "./wordmark"

export async function SiteFooter() {
  const t = await getTranslations("footer")
  const n = await getTranslations("nav")
  return (
    <footer className="mt-auto bg-charcoal text-sand">
      <div className="an-container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark className="[&_span:last-child]:text-sand/70" />
          <p className="mt-5 max-w-xs text-sand/80">{t("tagline")}</p>
        </div>
        <ul className="space-y-2 text-sand/85">
          <li><Link className="an-link" href="/projects">{n("projects")}</Link></li>
          <li><Link className="an-link" href="/services">{n("services")}</Link></li>
          <li><Link className="an-link" href="/studio">{n("studio")}</Link></li>
          <li><Link className="an-link" href="/contact">{n("contact")}</Link></li>
          <li><Link className="an-link" href="/admin">Admin</Link></li>
        </ul>
        <div>
          <Link href="/consultation" className="font-display inline-block text-3xl text-sand">{n("consult")} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span></Link>
          <p className="mt-3 text-sm text-sand/70">hello@example.com</p>
        </div>
      </div>
      <div className="border-t border-sand/15">
        <div className="an-container flex flex-col gap-1.5 py-6 text-[0.8125rem] text-sand/75 md:flex-row md:justify-between">
          <p>{t("product")}</p>
          <p>{t("sample")} {t("credits")}</p>
        </div>
      </div>
    </footer>
  )
}
