"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import Lightbox from "yet-another-react-lightbox"
import { useLocale, useTranslations } from "next-intl"

export function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  const t = useTranslations("projects")
  const rtl = useLocale() === "ar"
  const [ref, api] = useEmblaCarousel({ align: "start", direction: rtl ? "rtl" : "ltr", loop: false })
  const [index, setIndex] = useState(-1)
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const sync = useCallback(() => {
    if (!api) return
    setSelected(api.selectedScrollSnap())
    setCanPrev(api.canScrollPrev())
    setCanNext(api.canScrollNext())
  }, [api])

  useEffect(() => {
    if (!api) return
    api.on("select", sync).on("reInit", sync)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read carousel state once it mounts
    sync()
    return () => {
      api.off("select", sync).off("reInit", sync)
    }
  }, [api, sync])

  const btn = "grid size-11 place-items-center border border-line transition-colors duration-500 hover:bg-charcoal hover:text-sand disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current"
  return (
    <div>
      <div className="overflow-hidden" ref={ref} aria-roledescription="carousel">
        <div className="flex gap-4 md:gap-6">
          {images.map((img, i) => (
            <div key={img.src + i} className="min-w-0 shrink-0 grow-0 basis-[86%] md:basis-[62%]" role="group" aria-roledescription="slide" aria-label={t("slide", { n: i + 1, total: images.length })}>
              <button type="button" onClick={() => setIndex(i)} className="relative block aspect-[4/3] w-full overflow-hidden bg-sand-deep" aria-label={t("openGallery", { n: i + 1, total: images.length })} data-testid="gallery-open">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 60vw, 86vw" quality={70} className="object-cover transition-transform duration-[1600ms] ease-an hover:scale-[1.03]" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted" aria-live="polite">{t("slide", { n: selected + 1, total: images.length })}</p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label={t("prev")}>
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
          </button>
          <button type="button" className={btn} onClick={() => api?.scrollNext()} disabled={!canNext} aria-label={t("nextImage")}>
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
          </button>
        </div>
      </div>
      <Lightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        close={() => setIndex(-1)}
        slides={images.map((i) => ({ src: i.src, alt: i.alt }))}
        styles={{ container: { backgroundColor: "rgb(28 27 25 / 0.96)" } }}
      />
    </div>
  )
}
