import { ArrowUpRight, CheckCircle2, MessageSquareText, Target } from "lucide-react";
import { stockVisuals } from "../data/visuals";
import SectionHeading from "./SectionHeading";

const icons = [MessageSquareText, Target, CheckCircle2];

export default function VisualStory({ copy }) {
  return (
    <section id="overview" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div className="visual-story-collage" data-reveal>
            <figure className="visual-story-collage__main image-lift">
              <img
                src={stockVisuals.strategy}
                alt={copy.mainImageAlt}
                loading="lazy"
              />
              <figcaption>
                <span>{copy.imageBadge}</span>
                <strong>{copy.imageCaption}</strong>
              </figcaption>
            </figure>

            <figure className="visual-story-collage__small visual-story-collage__small--top image-lift">
              <img
                src={stockVisuals.workspace}
                alt={copy.workspaceAlt}
                loading="lazy"
              />
            </figure>

            <figure className="visual-story-collage__small visual-story-collage__small--bottom image-lift">
              <img
                src={stockVisuals.consultation}
                alt={copy.consultationAlt}
                loading="lazy"
              />
            </figure>

            <div className="visual-story-collage__signal glass-float-card">
              <span>{copy.signalLabel}</span>
              <strong>92/100</strong>
              <div><i style={{ width: "92%" }} /></div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.description}
            />

            <div className="mt-9 grid gap-4">
              {copy.points.map((point, index) => {
                const Icon = icons[index];
                return (
                  <article
                    key={point.title}
                    className="group flex gap-4 rounded-[22px] border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/20 hover:bg-white/[0.045]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/15 to-cyan-300/10 text-violet-200 transition duration-300 group-hover:scale-110">
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.03em] text-white">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{point.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition hover:gap-3 hover:text-white"
            >
              {copy.link}
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
