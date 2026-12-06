export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-[family-name:var(--font-cormorant)] text-[1.1875rem] font-medium tracking-[0.2em] uppercase sm:text-[1.375rem] sm:tracking-[0.28em]" lang="en">Atelier Noor</span>
      <span className="mt-1 font-[family-name:var(--font-plex-arabic)] text-[0.75rem] font-light tracking-normal text-muted" lang="ar" dir="rtl">أتيليه نور</span>
    </span>
  )
}
