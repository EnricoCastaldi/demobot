import { Clock3, Layers3, Radar } from "lucide-react";
import SectionHeading from "./SectionHeading";

const icons = [Clock3, Radar, Layers3];

export default function Benefits({ copy }) {
  return (
    <section id="benefits" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} align="center" />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {copy.cards.map((card, index) => {
            const Icon = icons[index];
            return (
              <article key={card.title} className="rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7">
                <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/15 to-cyan-300/10 text-violet-200">
                  <Icon size={20} />
                </span>
                <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em] text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
