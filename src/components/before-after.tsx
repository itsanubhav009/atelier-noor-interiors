"use client"

import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider"

/** Signature: drag between the concept drawing and the finished room. */
export function BeforeAfter({ before, after, beforeLabel, afterLabel, alt, rtl }: { before: string; after: string; beforeLabel: string; afterLabel: string; alt: string; rtl: boolean }) {
  // In Arabic the drawing sits on the right, so reading order matches.
  const [left, right] = rtl ? [after, before] : [before, after]
  const [leftLabel, rightLabel] = rtl ? [afterLabel, beforeLabel] : [beforeLabel, afterLabel]
  return (
    <div className="an-compare relative" data-testid="before-after">
      <ReactCompareSlider
        className="aspect-[16/10] w-full md:aspect-[16/8]"
        style={{ ["--rcs-handle-color" as string]: "#f6f1e9" }}
        defaultPosition={50}
        itemOne={<ReactCompareSliderImage src={left} alt={`${alt}: ${leftLabel}`} style={{ objectFit: "cover" }} />}
        itemTwo={<ReactCompareSliderImage src={right} alt={`${alt}: ${rightLabel}`} style={{ objectFit: "cover" }} />}
      />
      <span className="pointer-events-none absolute top-4 left-4 bg-paper/90 px-3 py-1.5 text-xs tracking-[0.16em] text-charcoal uppercase">{leftLabel}</span>
      <span className="pointer-events-none absolute top-4 right-4 bg-charcoal/85 px-3 py-1.5 text-xs tracking-[0.16em] text-sand uppercase">{rightLabel}</span>
    </div>
  )
}
