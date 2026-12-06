import { z } from "zod"

/**
 * Receives a consultation enquiry. The demo saves it in the visitor's browser;
 * this route adds the real follow-up when keys are set:
 *  - RESEND_API_KEY + RESEND_FROM + STUDIO_EMAIL: email the studio a summary
 * With no keys it validates and answers { mode: "demo" }. Photos are not sent.
 */
const schema = z.object({
  ref: z.string().regex(/^AN-[A-Z0-9]{4}$/),
  locale: z.enum(["en", "ar"]),
  space: z.string().max(30),
  region: z.enum(["dubai", "london", "elsewhere"]),
  unit: z.enum(["m2", "sqft"]),
  size: z.enum(["s", "m", "l", "xl"]),
  budget: z.string().max(10),
  timeline: z.enum(["now", "q", "h", "later"]),
  name: z.string().min(1).max(80),
  email: z.email().max(120),
  phone: z.string().min(6).max(40),
  message: z.string().max(2000).optional().default(""),
  whatsapp: z.boolean(),
  photoCount: z.number().int().min(0).max(3),
  website: z.string().max(0).optional(), // honeypot
})

const hits = new Map<string, { n: number; reset: number }>()
function limited(ip: string) {
  const now = Date.now()
  const e = hits.get(ip)
  if (!e || e.reset < now) {
    hits.set(ip, { n: 1, reset: now + 60 * 60_000 })
    return false
  }
  return ++e.n > 8
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (limited(ip)) return Response.json({ error: "Too many enquiries from this address. Try again later." }, { status: 429 })
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 })
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid enquiry" }, { status: 422 })
  const e = parsed.data
  if (e.website) return Response.json({ ok: true, mode: "demo" }) // bot: pretend success

  const { RESEND_API_KEY, RESEND_FROM, STUDIO_EMAIL } = process.env
  if (!RESEND_API_KEY || !RESEND_FROM || !STUDIO_EMAIL) return Response.json({ ok: true, mode: "demo" })

  const text = [
    `New consultation enquiry ${e.ref} (${e.locale.toUpperCase()})`,
    ``,
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `WhatsApp updates: ${e.whatsapp ? "yes" : "no"}`,
    ``,
    `Space: ${e.space} · ${e.region} · size band ${e.size} (${e.unit})`,
    `Budget: ${e.budget} · Timeline: ${e.timeline}`,
    `Photos attached in the browser: ${e.photoCount}`,
    ``,
    e.message || "(no message)",
  ].join("\n")
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: RESEND_FROM, to: [STUDIO_EMAIL], reply_to: e.email, subject: `Enquiry ${e.ref}: ${e.space}, ${e.region}`, text }),
  })
  if (!res.ok) return Response.json({ ok: false, mode: "live", error: `Email failed (${res.status})` }, { status: 502 })
  return Response.json({ ok: true, mode: "live" })
}
