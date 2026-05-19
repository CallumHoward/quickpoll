import type { PollOption } from "@/lib/poll-types";

type Props = {
  options: Array<PollOption>;
  counts: Record<string, number>;
};

export function ResultsChart({ options, counts }: Props) {
  const total = options.reduce((n, o) => n + (counts[o.id] ?? 0), 0);

  return (
    <div className="flex flex-col gap-3">
      <div
        role="status"
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        {total} vote{total === 1 ? "" : "s"}
      </div>
      {options.map((option) => {
        const value = counts[option.id] ?? 0;
        const pct = total === 0 ? 0 : Math.round((value / total) * 100);
        return (
          <div
            key={option.id}
            data-testid="result-row"
            className="flex flex-col gap-1"
          >
            <div className="flex justify-between text-sm">
              <span data-testid="result-label">{option.text}</span>
              <span className="tabular-nums text-muted-foreground">
                {value} · {pct}%
              </span>
            </div>
            <div
              className="h-3 rounded bg-muted overflow-hidden"
              role="progressbar"
              aria-label={option.text}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <div
                className="h-full bg-primary transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
