"use client"

import { useEffect, useId, useRef, useState } from "react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { BUDGETS, SIZE_BANDS, enquiries, type Enquiry, type Region } from "@/lib/enquiries"
import { downscale } from "@/lib/downscale"
import { Link } from "@/i18n/navigation"

const SPACES = ["villa", "apartment", "townhouse", "office", "restaurant", "hotel", "retail"] as const
const TIMELINES = ["now", "q", "h", "later"] as const
const STEP_KEYS = ["space", "size", "budget", "timeline", "photos", "details"] as const
type StepKey = (typeof STEP_KEYS)[number]

interface Draft {
  space?: string
  region: Region
  unit: "m2" | "sqft"
  size?: string
  budget?: string
  timeline?: string
  photos: string[]
  name: string
  email: string
  phone: string
  message: string
  whatsapp: boolean
  website: string
}

const empty: Draft = { region: "dubai", unit: "m2", photos: [], name: "", email: "", phone: "", message: "", whatsapp: true, website: "" }

function Choice({ name, value, checked, onChange, children, testId }: { name: string; value: string; checked: boolean; onChange: () => void; children: React.ReactNode; testId?: string }) {
  return (
    <label
      data-testid={testId}
      className={`flex min-h-14 cursor-pointer items-center justify-between gap-4 border px-5 py-3 text-lg transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-charcoal ${checked ? "border-charcoal bg-charcoal text-sand" : "border-line hover:border-charcoal"}`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span>{children}</span>
      <span aria-hidden="true" className={`size-3 rounded-full border ${checked ? "border-sand bg-brass" : "border-line"}`} />
    </label>
  )
}

export function ConsultationForm() {
  const t = useTranslations("consult")
  const locale = useLocale() as "en" | "ar"
  const reduce = useReducedMotion()
  const uid = useId()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [d, setD] = useState<Draft>(empty)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<"name" | "email" | "phone", string>>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Enquiry | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Move focus to the new step's heading for screen readers, but not on first load.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    heading.current?.focus({ preventScroll: true })
  }, [step, done])

  const key: StepKey = STEP_KEYS[step]
  const valid: Record<StepKey, boolean> = {
    space: Boolean(d.space),
    size: Boolean(d.size),
    budget: Boolean(d.budget),
    timeline: Boolean(d.timeline),
    photos: true,
    details: true,
  }
  const go = (n: number) => {
    setDir(n > step ? 1 : -1)
    setError(null)
    setStep(n)
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }
  const nf = (n: number) => n.toLocaleString(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB")
  const bands = SIZE_BANDS[d.unit]
  const unitLabel = d.unit === "m2" ? "m²" : "sq ft"
  const sizeLabel = (k: "s" | "m" | "l" | "xl") => {
    const b = bands[k] as readonly number[]
    return k === "s" || k === "xl" ? t(`sizes.${k}`, { a: `${nf(b[0])} ${unitLabel}` }) : t(`sizes.${k}`, { a: nf(b[0]), b: `${nf(b[1])} ${unitLabel}` })
  }

  const addPhotos = async (files: FileList | null) => {
    if (!files) return
    setError(null)
    const room = 3 - d.photos.length
    const next: string[] = []
    for (const f of Array.from(files).slice(0, room)) {
      try {
        next.push(await downscale(f))
      } catch {
        setError(t("photoError"))
      }
    }
    setD((x) => ({ ...x, photos: [...x.photos, ...next] }))
  }

  const submit = async () => {
    const errs: typeof fieldErrors = {}
    if (!d.name.trim()) errs.name = t("required")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) errs.email = t("invalidEmail")
    if (d.phone.replace(/\D/g, "").length < 8) errs.phone = t("invalidPhone")
    setFieldErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setSending(true)
    setError(null)
    const saved = enquiries.add({
      locale,
      space: d.space!,
      region: d.region,
      unit: d.unit,
      size: d.size!,
      budget: d.budget!,
      timeline: d.timeline!,
      photos: d.photos,
      name: d.name.trim(),
      email: d.email.trim(),
      phone: d.phone.trim(),
      message: d.message.trim(),
      whatsapp: d.whatsapp,
    })
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...saved, photos: undefined, photoCount: saved.photos.length, website: d.website, id: undefined, createdAt: undefined, status: undefined }),
      })
      if (!res.ok && res.status !== 429) throw new Error()
      setDone(saved)
    } catch {
      setError(t("error"))
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-2xl py-10 text-center" data-testid="consult-success">
        <span className="font-display mx-auto grid size-20 place-items-center rounded-full border border-brass text-4xl text-brass" aria-hidden="true">✓</span>
        <h2 ref={heading} tabIndex={-1} className="font-display mt-8 text-h2 outline-none">{t("successTitle", { name: done.name.split(" ")[0] })}</h2>
        <p className="mt-4 text-lg text-ink-2">{t("successBody", { ref: done.ref })}</p>
        {done.whatsapp && <p className="mt-2 text-muted">{t("successWhatsapp")}</p>}
        <button type="button" className="mt-10 inline-flex min-h-12 items-center border border-charcoal px-7 transition-colors duration-500 hover:bg-charcoal hover:text-sand" onClick={() => { setDone(null); setD(empty); setStep(0) }}>
          {t("another")}
        </button>
      </div>
    )
  }

  const field = "mt-2 h-14 w-full border border-line bg-paper px-4 text-lg outline-none transition-colors focus:border-charcoal"
  return (
    <div className="mx-auto max-w-3xl" data-testid="consult-form">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted" aria-live="polite">{t("stepOf", { n: step + 1, total: STEP_KEYS.length })}</p>
        <div className="flex h-px flex-1 bg-line" role="progressbar" aria-valuemin={1} aria-valuemax={STEP_KEYS.length} aria-valuenow={step + 1} aria-label={t("stepOf", { n: step + 1, total: STEP_KEYS.length })}>
          <span className="block h-px origin-left bg-charcoal transition-transform duration-700 ease-an rtl:origin-right" style={{ width: "100%", transform: `scaleX(${(step + 1) / STEP_KEYS.length})` }} />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false} custom={dir}>
        <motion.fieldset
          key={key}
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -12 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: [0.19, 1, 0.22, 1] }}
          className="mt-10"
        >
          <legend className="contents">
            <h2 ref={heading} tabIndex={-1} className="font-display text-h2 outline-none">{t(`steps.${key}`)}</h2>
          </legend>

          {key === "space" && (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SPACES.map((s) => (
                <Choice key={s} name="space" value={s} checked={d.space === s} onChange={() => setD({ ...d, space: s })} testId={`space-${s}`}>{t(`spaceTypes.${s}`)}</Choice>
              ))}
            </div>
          )}

          {key === "size" && (
            <div className="mt-8 space-y-8">
              <div>
                <p className="mb-3 text-sm text-muted">{t("where")}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {(["dubai", "london", "elsewhere"] as Region[]).map((r) => (
                    <Choice key={r} name="region" value={r} checked={d.region === r} onChange={() => setD({ ...d, region: r, unit: r === "london" ? "sqft" : "m2", size: undefined, budget: undefined })} testId={`region-${r}`}>{t(r)}</Choice>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-muted">{t("unit")}</p>
                  <div className="flex border border-line" role="group" aria-label={t("unit")}>
                    {(["m2", "sqft"] as const).map((u) => (
                      <button key={u} type="button" aria-pressed={d.unit === u} onClick={() => setD({ ...d, unit: u, size: undefined })} className={`min-h-11 min-w-16 px-3 text-sm ${d.unit === u ? "bg-charcoal text-sand" : ""}`} dir="ltr">
                        {u === "m2" ? "m²" : "sq ft"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["s", "m", "l", "xl"] as const).map((k) => (
                    <Choice key={k} name="size" value={k} checked={d.size === k} onChange={() => setD({ ...d, size: k })} testId={`size-${k}`}>{sizeLabel(k)}</Choice>
                  ))}
                </div>
              </div>
            </div>
          )}

          {key === "budget" && (
            <div className="mt-8">
              <p className="mb-4 text-muted">{t("budgetNote")}</p>
              <div className="grid gap-3">
                {BUDGETS[d.region].map((b) => (
                  <Choice key={b.id} name="budget" value={b.id} checked={d.budget === b.id} onChange={() => setD({ ...d, budget: b.id })} testId={`budget-${b.id}`}>{b[locale]}</Choice>
                ))}
              </div>
            </div>
          )}

          {key === "timeline" && (
            <div className="mt-8 grid gap-3">
              {TIMELINES.map((tl) => (
                <Choice key={tl} name="timeline" value={tl} checked={d.timeline === tl} onChange={() => setD({ ...d, timeline: tl })} testId={`timeline-${tl}`}>{t(`timelines.${tl}`)}</Choice>
              ))}
            </div>
          )}

          {key === "photos" && (
            <div className="mt-8">
              <p className="text-muted">{t("photosNote")}</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {d.photos.map((src, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden bg-sand-deep">
                    <Image src={src} alt="" fill unoptimized className="object-cover" />
                    <button type="button" onClick={() => setD({ ...d, photos: d.photos.filter((_, j) => j !== i) })} aria-label={t("removePhoto", { n: i + 1 })} className="absolute end-1.5 top-1.5 grid size-11 place-items-center bg-charcoal/85 text-sand">×</button>
                  </div>
                ))}
                {d.photos.length < 3 && (
                  <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-line text-center text-sm text-muted transition-colors hover:border-charcoal hover:text-charcoal has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-charcoal">
                    <span className="font-display text-4xl" aria-hidden="true">+</span>
                    {t("addPhotos")}
                    <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void addPhotos(e.target.files); e.target.value = "" }} data-testid="photo-input" />
                  </label>
                )}
              </div>
            </div>
          )}

          {key === "details" && (
            <div className="mt-8 grid gap-6">
              <div>
                <label htmlFor={`${uid}-name`} className="text-sm text-muted">{t("name")}</label>
                <input id={`${uid}-name`} autoComplete="name" className={field} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? `${uid}-name-e` : undefined} />
                {fieldErrors.name && <p id={`${uid}-name-e`} className="mt-1.5 text-sm text-[#8a2f22]">{fieldErrors.name}</p>}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-email`} className="text-sm text-muted">{t("email")}</label>
                  <input id={`${uid}-email`} type="email" inputMode="email" autoComplete="email" dir="ltr" className={field} value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? `${uid}-email-e` : undefined} />
                  {fieldErrors.email && <p id={`${uid}-email-e`} className="mt-1.5 text-sm text-[#8a2f22]">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor={`${uid}-phone`} className="text-sm text-muted">{t("phone")}</label>
                  <input id={`${uid}-phone`} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={field} value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? `${uid}-phone-e` : undefined} />
                  {fieldErrors.phone && <p id={`${uid}-phone-e`} className="mt-1.5 text-sm text-[#8a2f22]">{fieldErrors.phone}</p>}
                </div>
              </div>
              <div>
                <label htmlFor={`${uid}-msg`} className="text-sm text-muted">{t("message")} <span className="text-muted">({t("messageHint")})</span></label>
                <textarea id={`${uid}-msg`} rows={4} className={`${field} h-auto py-3`} value={d.message} onChange={(e) => setD({ ...d, message: e.target.value })} />
              </div>
              <label className="flex cursor-pointer items-start gap-4 border border-line p-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-charcoal">
                <input type="checkbox" checked={d.whatsapp} onChange={(e) => setD({ ...d, whatsapp: e.target.checked })} className="mt-1 size-5 accent-[#1c1b19]" data-testid="whatsapp-optin" />
                <span>
                  <span className="block text-lg">{t("whatsapp")}</span>
                  <span className="block text-sm text-muted">{t("whatsappHint")}</span>
                </span>
              </label>
              {/* Honeypot for bots; hidden from people and assistive tech. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={d.website} onChange={(e) => setD({ ...d, website: e.target.value })} />
            </div>
          )}
        </motion.fieldset>
      </AnimatePresence>

      {error && <p role="alert" className="mt-6 border-s-2 border-[#8a2f22] bg-paper px-4 py-3 text-[#8a2f22]">{error}</p>}
      {!valid[key] && step < 4 && <p className="sr-only" aria-live="polite">{t("chooseOne")}</p>}

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-2 px-1 text-ink-2 hover:text-charcoal">
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span> {t("back")}
          </button>
        ) : (
          <Link href="/" className="inline-flex min-h-12 items-center px-1 text-ink-2 hover:text-charcoal">{t("back")}</Link>
        )}
        {key === "details" ? (
          <button type="button" onClick={submit} disabled={sending} className="inline-flex min-h-12 items-center bg-charcoal px-8 text-sand transition-colors duration-500 hover:bg-ink-2 disabled:opacity-60" data-testid="consult-submit">
            {sending ? t("sending") : t("submit")}
          </button>
        ) : (
          <button type="button" onClick={() => valid[key] && go(step + 1)} aria-disabled={!valid[key]} className={`inline-flex min-h-12 items-center gap-2 px-8 transition-colors duration-500 ${valid[key] ? "bg-charcoal text-sand hover:bg-ink-2" : "cursor-not-allowed bg-sand-deep text-muted"}`} data-testid="consult-next">
            {t("next")} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
          </button>
        )}
      </div>
    </div>
  )
}
