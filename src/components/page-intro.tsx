export function PageIntro({ title, lead, eyebrow }: { title: string; lead: string; eyebrow?: string }) {
  return (
    <header className="an-container pt-14 md:pt-20">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {eyebrow && <p className="an-eyebrow mb-5">{eyebrow}</p>}
          <h1 className="font-display text-mega">{title}</h1>
        </div>
        <p className="max-w-md text-lg text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">{lead}</p>
      </div>
    </header>
  )
}
