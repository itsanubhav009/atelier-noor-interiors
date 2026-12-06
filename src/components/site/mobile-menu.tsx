"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const t = useTranslations("nav")
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = ""
    }
  }, [open])
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" className="inline-flex min-h-11 items-center px-2 text-sm tracking-[0.12em] uppercase lg:hidden">
        {t("menu")}
      </button>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t("menu")} className="fixed inset-0 z-50 flex flex-col bg-charcoal px-[var(--an-gutter)] py-6 text-sand">
          <div className="flex justify-end">
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="min-h-11 px-2 text-sm tracking-[0.12em] uppercase">{t("close")}</button>
          </div>
          <nav className="mt-10 flex flex-col gap-2" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display py-2 text-5xl">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
