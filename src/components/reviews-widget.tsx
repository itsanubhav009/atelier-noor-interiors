export function ReviewsWidget({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-4 border border-dashed border-line p-8 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="an-eyebrow">{label}</p>
        <h2 className="font-display mt-2 text-3xl">{title}</h2>
        <p className="mt-2 max-w-xl text-muted">{body}</p>
      </div>
      <span className="inline-flex min-h-11 items-center self-start border border-line px-4 text-sm text-muted md:self-auto">○ Not connected</span>
    </div>
  )
}
