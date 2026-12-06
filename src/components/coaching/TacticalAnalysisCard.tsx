import type { StaticCounterNote } from '../../types/playbook';

export interface TacticalAnalysisCardProps {
  whyItWorks: string;
  staticCounters?: StaticCounterNote[];
}

export function TacticalAnalysisCard({
  whyItWorks,
  staticCounters,
}: TacticalAnalysisCardProps) {
  return (
    <section className="space-y-5">
      <div className="rounded-xl bg-subtle p-4 space-y-1.5">
        <h4 className="text-xs font-semibold text-ink-muted">Why it works</h4>
        <p className="text-[13px] text-ink-secondary leading-relaxed">{whyItWorks}</p>
      </div>

      {staticCounters && staticCounters.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <h4 className="text-xs font-semibold text-ink-muted">Scouting adjustments</h4>
          <ul className="space-y-2.5">
            {staticCounters.map((item, idx) => (
              <li
                key={`static-${idx}`}
                className="text-[13px] leading-relaxed pb-2.5 border-b border-hairline last:border-b-0 last:pb-0"
              >
                <span className="font-semibold text-ink block mb-0.5">{item.label}</span>
                <span className="text-ink-secondary">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
