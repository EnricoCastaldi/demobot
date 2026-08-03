import { BotMessageSquare, BrainCircuit, ListChecks, Route } from "lucide-react";
import SectionHeading from "./SectionHeading";

const icons = [BotMessageSquare, ListChecks, BrainCircuit, Route];

export default function HowItWorks({ copy }) {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.description}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {copy.steps.map((step, index) => {
              const Icon = icons[index];
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-violet-300/20 hover:bg-white/[0.04] sm:p-7"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-violet-500/10 blur-3xl transition group-hover:bg-violet-500/20" />
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-violet-200">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.15em] text-slate-600">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
