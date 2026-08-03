import { ArrowDown, Check, Cpu, TrendingUp } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function LeadIntelligence({ copy }) {
  return (
    <section id="lead-intelligence" className="scroll-mt-24 border-y border-white/[0.06] bg-[#0a0e1b] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-white/[0.018] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-violet-200">
                  {copy.scoreTitle}
                </span>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">{copy.scoreCopy}</p>
              </div>
              <span className="grid size-12 flex-none place-items-center rounded-2xl border border-violet-300/15 bg-violet-300/[0.07] text-violet-200">
                <Cpu size={21} />
              </span>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {copy.factors.map((factor, index) => (
                <div key={factor.title} className="rounded-2xl border border-white/[0.07] bg-black/10 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.13em] text-slate-500">
                      Factor {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong className="text-xl font-semibold text-white">{factor.value}</strong>
                  </div>
                  <h3 className="mt-6 text-base font-semibold text-white">{factor.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{factor.text}</p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-300"
                      style={{ width: factor.value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-200">
                  Smart routing
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
                  {copy.routingTitle}
                </h3>
              </div>
              <span className="grid size-11 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-300">
                <TrendingUp size={20} />
              </span>
            </div>

            <div className="mt-7 space-y-3">
              {copy.routingRows.map((row, index) => (
                <div key={row.range}>
                  <div className="grid grid-cols-[72px_1fr] gap-3 rounded-2xl border border-white/[0.07] bg-black/10 p-4">
                    <div className="rounded-xl bg-white/[0.05] px-2 py-3 text-center text-xs font-semibold text-white">
                      {row.range}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Check size={13} className="text-emerald-300" />
                        <strong className="text-sm text-white">{row.label}</strong>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500">{row.action}</p>
                    </div>
                  </div>
                  {index < copy.routingRows.length - 1 && (
                    <div className="flex justify-center py-1 text-slate-700">
                      <ArrowDown size={14} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
