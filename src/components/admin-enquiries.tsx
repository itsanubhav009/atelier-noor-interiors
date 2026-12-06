"use client"

import { useMemo, useRef, useState } from "react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { budgetLabel, enquiries, useEnquiries, type Enquiry, type Status } from "@/lib/enquiries"

const STATUSES: Status[] = ["new", "contacted", "proposal", "won", "lost"]

export function AdminEnquiries() {
  const t = useTranslations("admin")
  const c = useTranslations("consult")
  const locale = useLocale() as "en" | "ar"
  const list = useEnquiries()
  const [q, setQ] = useState("")
  const [status, setStatus] = useState<Status | "all">("all")
  const [open, setOpen] = useState<Enquiry | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const rows = useMemo(
    () => (list ?? []).filter((e) => (status === "all" || e.status === status) && (!q.trim() || `${e.name} ${e.email} ${e.ref} ${e.message}`.toLowerCase().includes(q.trim().toLowerCase()))),
    [list, q, status],
  )
  if (!list) return <div className="h-96 animate-pulse bg-sand-deep" aria-busy="true" />

  const fmt = (iso: string) => new Date(iso).toLocaleDateString(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
  const show = (e: Enquiry) => {
    setOpen(e)
    requestAnimationFrame(() => dialog.current?.showModal())
  }
  const exportCsv = () => {
    const head = ["ref", "received", "name", "email", "phone", "space", "region", "size", "unit", "budget", "timeline", "whatsapp", "status", "message"]
    const lines = rows.map((e) => [e.ref, e.createdAt, e.name, e.email, e.phone, e.space, e.region, e.size, e.unit, budgetLabel(e.budget), e.timeline, e.whatsapp ? "yes" : "no", e.status, e.message].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    const url = URL.createObjectURL(new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "atelier-noor-enquiries.csv"
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const pill = (s: Status) => ({ new: "bg-charcoal text-sand", contacted: "bg-sand-deep text-charcoal", proposal: "bg-[#e9dcc3] text-charcoal", won: "bg-[#d9e3cf] text-[#2d3b22]", lost: "bg-transparent text-muted ring-1 ring-line" })[s]

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="h-12 flex-1 border border-line bg-paper px-4 outline-none focus:border-charcoal" />
        <select value={status} onChange={(e) => setStatus(e.target.value as Status | "all")} aria-label={t("status")} className="h-12 border border-line bg-paper px-3">
          <option value="all">{t("filterAll")}</option>
          {STATUSES.map((s) => <option key={s} value={s}>{t(`statuses.${s}`)}</option>)}
        </select>
        <button type="button" onClick={exportCsv} className="min-h-12 border border-charcoal px-5 transition-colors hover:bg-charcoal hover:text-sand">{t("export")}</button>
        <button type="button" onClick={() => enquiries.reset()} className="min-h-12 px-3 text-sm text-muted hover:text-charcoal">{t("reset")}</button>
      </div>

      {rows.length === 0 ? (
        <p className="mt-10 border border-dashed border-line p-10 text-center text-muted">{t("empty")}</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line" data-testid="enquiry-list">
          {rows.map((e) => (
            <li key={e.id}>
              <button type="button" onClick={() => show(e)} className="grid w-full gap-x-6 gap-y-1 py-5 text-start transition-colors hover:bg-paper md:grid-cols-[7rem_1.2fr_1fr_1fr_8rem] md:items-center md:px-3">
                <span className="font-mono text-sm text-muted" dir="ltr">{e.ref}</span>
                <span className="font-display text-2xl">{e.name}</span>
                <span className="text-ink-2">{c(`spaceTypes.${e.space}`)} · {c(e.region)}</span>
                <span className="text-sm text-muted">{fmt(e.createdAt)}</span>
                <span className={`justify-self-start px-2.5 py-1 text-xs tracking-[0.08em] uppercase ${pill(e.status)}`}>{t(`statuses.${e.status}`)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog ref={dialog} onClose={() => setOpen(null)} className="m-auto w-[min(40rem,calc(100%-2rem))] bg-sand p-0 text-charcoal backdrop:bg-charcoal/60">
        {open && (
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-sm text-muted" dir="ltr">{open.ref}</p>
                <h2 className="font-display mt-1 text-4xl">{open.name}</h2>
              </div>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-2 text-sm text-muted hover:text-charcoal">{t("close")}</button>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div><dt className="an-eyebrow">{c("steps.space")}</dt><dd className="mt-1">{c(`spaceTypes.${open.space}`)} · {c(open.region)}</dd></div>
              <div><dt className="an-eyebrow">{c("steps.budget")}</dt><dd className="mt-1">{budgetLabel(open.budget, locale)}</dd></div>
              <div><dt className="an-eyebrow">{c("steps.timeline")}</dt><dd className="mt-1">{c(`timelines.${open.timeline}`)}</dd></div>
              <div><dt className="an-eyebrow">{t("received")}</dt><dd className="mt-1">{fmt(open.createdAt)}</dd></div>
              <div className="col-span-2"><dt className="an-eyebrow">{c("email")} · {c("phone")}</dt><dd className="mt-1" dir="ltr">{open.email} · {open.phone}</dd></div>
              <div className="col-span-2"><dd>{open.whatsapp ? t("whatsappYes") : t("whatsappNo")}</dd></div>
              {open.message && <div className="col-span-2"><dd className="border-s-2 border-brass ps-4 text-base text-ink-2">{open.message}</dd></div>}
            </dl>
            <p className="an-eyebrow mt-6">{t("photos")}</p>
            {open.photos.length ? (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {open.photos.map((p, i) => <div key={i} className="relative aspect-square"><Image src={p} alt="" fill unoptimized className="object-cover" /></div>)}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted">{t("noPhotos")}</p>
            )}
            <label className="mt-6 block text-sm">
              <span className="an-eyebrow">{t("status")}</span>
              <select value={open.status} onChange={(e) => { const s = e.target.value as Status; enquiries.setStatus(open.id, s); setOpen({ ...open, status: s }) }} className="mt-2 h-12 w-full border border-line bg-paper px-3">
                {STATUSES.map((s) => <option key={s} value={s}>{t(`statuses.${s}`)}</option>)}
              </select>
            </label>
          </div>
        )}
      </dialog>
    </div>
  )
}
