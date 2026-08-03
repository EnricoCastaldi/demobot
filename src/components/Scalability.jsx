import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Factory,
  GraduationCap,
  Hotel,
  Layers3,
  PackageSearch,
  Plane,
  Settings2,
  ShoppingBag,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const sectorIcons = [
  BriefcaseBusiness,
  ShoppingBag,
  ShieldCheck,
  GraduationCap,
  Building2,
  Plane,
  Factory,
  Hotel,
];

const featureIcons = [Layers3, Settings2, Workflow];

export default function Scalability({ copy }) {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="industries" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.88fr_1.12fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.description}
            />

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-5 py-3 text-sm font-semibold text-violet-100 transition hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-300/[0.11]"
            >
              {copy.cta}
              <ArrowRight size={16} />
            </button>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {copy.sectors.map((sector, index) => {
                const Icon = sectorIcons[index];
                return (
                  <div
                    key={sector}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-slate-400">
                      <Icon size={15} />
                    </span>
                    <span className="text-xs font-medium text-slate-300">{sector}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-[#0d1121]/72 p-5 shadow-[0_35px_100px_rgba(0,0,0,.24)] backdrop-blur-xl sm:p-8">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-violet-500/12 blur-3xl" />

            <div className="relative grid gap-4">
              {copy.features.map((feature, index) => {
                const Icon = featureIcons[index];
                return (
                  <article
                    key={feature.title}
                    className="group rounded-[24px] border border-white/[0.07] bg-white/[0.025] p-5 transition hover:border-violet-300/20 hover:bg-white/[0.04] sm:p-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/15 to-cyan-300/10 text-violet-200">
                        <Icon size={21} />
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                            0{index + 1}
                          </span>
                          <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">
                            {feature.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-400">{feature.text}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="relative mt-5 rounded-[24px] border border-cyan-300/10 bg-gradient-to-r from-violet-500/[0.09] to-cyan-400/[0.06] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300">
                {copy.flow.map((item, index) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="rounded-full border border-white/[0.08] bg-black/10 px-3 py-2">
                      {item}
                    </span>
                    {index < copy.flow.length - 1 && (
                      <ArrowRight size={14} className="text-violet-300" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-3 border-t border-white/[0.07] pt-5">
                <PackageSearch size={18} className="mt-0.5 shrink-0 text-cyan-200" />
                <p className="text-xs leading-5 text-slate-500">{copy.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
