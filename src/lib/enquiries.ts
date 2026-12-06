"use client"

import { useSyncExternalStore } from "react"

export type Region = "dubai" | "london" | "elsewhere"
export type Status = "new" | "contacted" | "proposal" | "won" | "lost"

export interface Enquiry {
  id: string
  ref: string
  createdAt: string
  locale: "en" | "ar"
  space: string
  region: Region
  unit: "m2" | "sqft"
  size: string
  budget: string
  timeline: string
  photos: string[] // downscaled data URLs, kept in this browser only
  name: string
  email: string
  phone: string
  message: string
  whatsapp: boolean
  status: Status
  seeded?: boolean
}

const KEY = "atelier:v1:enquiries"
let cache: Enquiry[] | null = null
const listeners = new Set<() => void>()

const SEED: Omit<Enquiry, "id" | "createdAt">[] = [
  { ref: "AN-4821", locale: "en", space: "villa", region: "dubai", unit: "m2", size: "l", budget: "d3", timeline: "q", photos: [], name: "Hana R.", email: "hana.r@example.com", phone: "+971 5X XXX XXXX", message: "Ground floor and garden room in Arabian Ranches. We'd like it finished before summer.", whatsapp: true, status: "new", seeded: true },
  { ref: "AN-4807", locale: "ar", space: "apartment", region: "dubai", unit: "m2", size: "m", budget: "d2", timeline: "h", photos: [], name: "خالد م.", email: "khalid.m@example.com", phone: "+971 5X XXX XXXX", message: "شقة بغرفتي نوم في دبي مارينا، نريد تحديث المطبخ والمعيشة.", whatsapp: true, status: "contacted", seeded: true },
  { ref: "AN-4790", locale: "en", space: "townhouse", region: "london", unit: "sqft", size: "l", budget: "l3", timeline: "h", photos: [], name: "Eleanor P.", email: "eleanor.p@example.com", phone: "020 7946 0951", message: "Victorian terrace in Islington, kitchen extension already approved.", whatsapp: false, status: "proposal", seeded: true },
  { ref: "AN-4766", locale: "en", space: "restaurant", region: "london", unit: "sqft", size: "m", budget: "l4", timeline: "now", photos: [], name: "Marco D.", email: "marco.d@example.com", phone: "020 7946 0377", message: "Taking over a 60-cover site in Fitzrovia, opening in spring.", whatsapp: false, status: "won", seeded: true },
  { ref: "AN-4752", locale: "en", space: "office", region: "dubai", unit: "m2", size: "xl", budget: "d4", timeline: "later", photos: [], name: "Priyanka S.", email: "priyanka.s@example.com", phone: "+971 4 XXX XXXX", message: "Exploring a fit-out for a new floor in Business Bay, about 1,200 m².", whatsapp: false, status: "lost", seeded: true },
]

function load(): Enquiry[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Enquiry[]
  } catch {
    /* ignore */
  }
  const now = Date.now()
  const seeded = SEED.map((e, i) => ({ ...e, id: `seed-${i}`, createdAt: new Date(now - (i * 2 + 1) * 86_400_000 - i * 3_600_000).toISOString() }))
  save(seeded)
  return seeded
}
function save(list: Enquiry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // Storage full (photos can be large): keep everything except the photos.
    try {
      localStorage.setItem(KEY, JSON.stringify(list.map((e) => ({ ...e, photos: [] }))))
    } catch {
      /* give up silently; in-memory copy still works */
    }
  }
}
const emit = () => listeners.forEach((l) => l())
const get = () => (cache ??= load())

export function useEnquiries() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) {
          cache = load()
          emit()
        }
      }
      window.addEventListener("storage", onStorage)
      return () => {
        listeners.delete(l)
        window.removeEventListener("storage", onStorage)
      }
    },
    get,
    () => null,
  )
}

export const enquiries = {
  add(e: Omit<Enquiry, "id" | "ref" | "createdAt" | "status">): Enquiry {
    const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    const ref = "AN-" + Array.from({ length: 4 }, () => a[Math.floor(Math.random() * a.length)]).join("")
    const item: Enquiry = { ...e, id: crypto.randomUUID(), ref, createdAt: new Date().toISOString(), status: "new" }
    cache = [item, ...get()]
    save(cache)
    emit()
    return item
  },
  setStatus(id: string, status: Status) {
    cache = get().map((e) => (e.id === id ? { ...e, status } : e))
    save(cache)
    emit()
  },
  reset() {
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    cache = load()
    emit()
  },
}

/** Size bands per unit and budget bands per region, shared by the form and admin. */
export const SIZE_BANDS = { m2: { s: [100], m: [100, 250], l: [250, 500], xl: [500] }, sqft: { s: [1000], m: [1000, 2500], l: [2500, 5000], xl: [5000] } } as const
export const BUDGETS: Record<Region, { id: string; en: string; ar: string }[]> = {
  dubai: [
    { id: "d1", en: "Under AED 150,000", ar: "أقل من 150,000 درهم" },
    { id: "d2", en: "AED 150,000 – 400,000", ar: "150,000 – 400,000 درهم" },
    { id: "d3", en: "AED 400,000 – 1,000,000", ar: "400,000 – 1,000,000 درهم" },
    { id: "d4", en: "Over AED 1,000,000", ar: "أكثر من 1,000,000 درهم" },
  ],
  london: [
    { id: "l1", en: "Under £40,000", ar: "أقل من 40,000 جنيه" },
    { id: "l2", en: "£40,000 – £100,000", ar: "40,000 – 100,000 جنيه" },
    { id: "l3", en: "£100,000 – £250,000", ar: "100,000 – 250,000 جنيه" },
    { id: "l4", en: "Over £250,000", ar: "أكثر من 250,000 جنيه" },
  ],
  elsewhere: [
    { id: "u1", en: "Under US$50,000", ar: "أقل من 50,000 دولار" },
    { id: "u2", en: "US$50,000 – 120,000", ar: "50,000 – 120,000 دولار" },
    { id: "u3", en: "US$120,000 – 300,000", ar: "120,000 – 300,000 دولار" },
    { id: "u4", en: "Over US$300,000", ar: "أكثر من 300,000 دولار" },
  ],
}
export const budgetLabel = (id: string, locale: "en" | "ar" = "en") => Object.values(BUDGETS).flat().find((b) => b.id === id)?.[locale] ?? id
