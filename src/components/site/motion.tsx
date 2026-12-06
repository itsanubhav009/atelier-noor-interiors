"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

/**
 * Slow, precise motion: Lenis smooth scroll and GSAP ScrollTrigger reveals.
 * Loaded after hydration (never blocks first paint), skipped entirely for
 * reduced motion and on touch devices (native scrolling feels better there).
 *  - [data-reveal="image"]: clip-path wipe up with a slight scale settle
 *  - [data-reveal="text"]:  fade and rise
 */
export function Motion() {
  const pathname = usePathname()
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let cancelled = false
    let cleanup = () => {}
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const fine = window.matchMedia("(pointer: fine)").matches
      let lenis: import("lenis").default | null = null
      let tick: ((t: number) => void) | null = null
      if (fine) {
        const Lenis = (await import("lenis")).default
        if (cancelled) return
        const l = new Lenis({ duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
        l.on("scroll", ScrollTrigger.update)
        lenis = l
        tick = (time: number) => l.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
      }
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-reveal="image"]').forEach((el) => {
          const img = el.querySelector("img")
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", end: "top 30%", scrub: 0.8 } })
          tl.fromTo(el, { clipPath: "inset(18% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none" }, 0)
        })
        gsap.utils.toArray<HTMLElement>('[data-reveal="text"]').forEach((el) => {
          gsap.fromTo(el, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } })
        })
      })
      cleanup = () => {
        ctx.revert()
        if (tick) gsap.ticker.remove(tick)
        lenis?.destroy()
      }
    }
    const timer = setTimeout(() => void start(), 600)
    return () => {
      cancelled = true
      clearTimeout(timer)
      cleanup()
    }
  }, [pathname])
  return null
}
