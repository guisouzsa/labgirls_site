export type Achievement = {
  project: string;
  result: string;
  confirmed: boolean;
  accent: string;
};

export function Achievements({ items }: { items: Achievement[] }) {
  return (
    <div className="border-y border-ink/10">
      <div className="hidden gap-6 border-b border-ink/10 py-3 font-body text-xs font-semibold tracking-[0.15em] text-ink/40 uppercase sm:grid sm:grid-cols-[1fr_2fr]">
        <span>Conquista</span>
        <span>Detalhe</span>
      </div>

      {items.map((a) => (
        <div
          key={a.project}
          className="grid gap-x-6 gap-y-2 border-b border-ink/10 py-6 last:border-b-0 sm:grid-cols-[1fr_2fr] sm:items-baseline"
        >
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: a.accent }}
              aria-hidden="true"
            />
            <p className="font-display text-2xl tracking-wide text-ink">
              {a.project}
            </p>
          </div>
          <p
            className={`font-body text-[15px] leading-relaxed ${
              a.confirmed ? "text-ink/70" : "text-ink/50 italic"
            }`}
          >
            {a.result}
          </p>
        </div>
      ))}
    </div>
  );
}
