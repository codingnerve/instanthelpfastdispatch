export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq border-t-2 border-navy">
      {items.map(({ q, a }) => (
        <details key={q} className="border-b border-navy/30">
          <summary className="flex items-start justify-between gap-6 py-3.5 text-lg font-bold">
            {q}
            <span aria-hidden className="mark mt-0.5 block size-5 shrink-0 text-navy">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                <path d="M12 3v18M3 12h18" />
              </svg>
            </span>
          </summary>
          <p className="max-w-[66ch] pb-4">{a}</p>
        </details>
      ))}
    </div>
  );
}
