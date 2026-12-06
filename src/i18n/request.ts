import * as rootParams from "next/root-params"
import { notFound } from "next/navigation"
import { getRequestConfig } from "next-intl/server"
import { hasLocale } from "next-intl"
import { routing } from "./routing"

export default getRequestConfig(async ({ locale }) => {
  // Validate both explicit and root-param locales: unknown top-level paths such as
  // /og.png reach [locale] as a "locale" and must 404, not try to load messages.
  const candidate = locale ?? (await rootParams.locale())
  if (!hasLocale(routing.locales, candidate)) notFound()
  return {
    locale: candidate,
    messages: (await import(`../../messages/${candidate}.json`)).default,
    timeZone: candidate === "ar" ? "Asia/Dubai" : "Europe/London",
  }
})
