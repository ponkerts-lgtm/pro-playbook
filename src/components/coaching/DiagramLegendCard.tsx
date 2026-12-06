export function DiagramLegendCard() {
  return (
    <section className="space-y-5">
      <div>
        <h3 className="font-display text-base font-bold text-ink">Diagram Symbol Key</h3>
        <p className="text-[13px] text-ink-muted mt-1 leading-relaxed">
          Standard coaching notation rendered across court diagrams and printouts.
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0 text-ink" viewBox="0 0 40 16">
            <line x1="2" y1="8" x2="30" y2="8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="29,3.5 38,8 29,12.5" fill="currentColor" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Cut / Off-ball move</div>
            <div className="text-xs text-ink-muted">Solid line with directional arrow</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0" viewBox="0 0 40 16">
            <line x1="2" y1="8" x2="30" y2="8" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
            <polygon points="29,3.5 38,8 29,12.5" fill="var(--accent)" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Pass</div>
            <div className="text-xs text-ink-muted">Dashed court-orange arrow</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0 text-ink-muted" viewBox="0 0 40 16">
            <path d="M 2 8 Q 6 3 10 8 T 18 8 T 26 8 L 30 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="29,3.5 38,8 29,12.5" fill="currentColor" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Dribble attack</div>
            <div className="text-xs text-ink-muted">Wavy path for ball-handler drive</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0 text-ink" viewBox="0 0 40 16">
            <line x1="3" y1="8" x2="31" y2="8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="31" y1="2.5" x2="31" y2="13.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Screen (Pick)</div>
            <div className="text-xs text-ink-muted">T-bar flat contact angle</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0" viewBox="0 0 40 16">
            <line x1="2" y1="8" x2="30" y2="8" stroke="var(--accent-ink)" strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
            <polygon points="29,4 38,8 29,12" fill="var(--accent-ink)" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Offensive counter</div>
            <div className="text-xs text-ink-muted">Read-and-react secondary option</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-subtle">
          <svg className="w-10 h-4 shrink-0" viewBox="0 0 40 16">
            <line x1="2" y1="8" x2="30" y2="8" stroke="var(--defense)" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
            <polygon points="29,4 38,8 29,12" fill="var(--defense)" />
          </svg>
          <div>
            <div className="text-[13px] font-medium text-ink">Defensive breaker</div>
            <div className="text-xs text-ink-muted">Coverage rotation or trap angle</div>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-hairline grid grid-cols-2 gap-2 sm:gap-2.5 min-w-0">
        <div className="min-w-0 flex items-center gap-2 px-2.5 sm:px-3 py-2.5 rounded-xl bg-subtle">
          <span className="w-6 h-6 rounded-full bg-ink text-panel text-xs font-bold inline-flex items-center justify-center shrink-0">
            1
          </span>
          <span className="text-[13px] font-medium text-ink truncate">Offense</span>
        </div>

        <div className="min-w-0 flex items-center gap-2 px-2.5 sm:px-3 py-2.5 rounded-xl bg-subtle">
          <span className="w-6 h-6 rounded-full bg-defense-soft border border-defense text-defense-ink text-xs font-bold inline-flex items-center justify-center shrink-0">
            X1
          </span>
          <span className="text-[13px] font-medium text-ink truncate">Defense</span>
        </div>
      </div>
    </section>
  );
}
