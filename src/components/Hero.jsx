import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MessageSquareText,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { stockVisuals } from "../data/visuals";

function HeroVisual({ copy }) {
  return (
    <div className="hero-visual" data-reveal>
      <div className="hero-visual__halo" />

      <figure className="hero-visual__photo image-lift">
        <img
          src={stockVisuals.heroTeam}
          alt={copy.heroImageAlt}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-visual__photo-overlay" />
        <figcaption>
          <span>{copy.imageKicker}</span>
          <strong>{copy.imageTitle}</strong>
        </figcaption>
      </figure>

      <div className="hero-visual__chat glass-float-card">
        <span className="grid size-9 place-items-center rounded-xl bg-violet-400/15 text-violet-200">
          <Bot size={17} />
        </span>
        <div>
          <strong>{copy.assistantLabel}</strong>
          <p>{copy.assistantMessage}</p>
        </div>
      </div>

      <div className="hero-visual__answer glass-float-card">
        <MessageSquareText size={16} />
        <p>{copy.visitorMessage}</p>
      </div>

      <div className="hero-visual__score glass-float-card">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span>{copy.scoreCaption}</span>
            <strong>92</strong>
          </div>
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300">
            <CheckCircle2 size={18} />
          </span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
          <i className="block h-full w-[92%] rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-emerald-200">
          <PhoneCall size={13} />
          {copy.action}
        </div>
      </div>

      <figure className="hero-visual__secondary image-lift">
        <img
          src={stockVisuals.consultation}
          alt={copy.secondaryImageAlt}
          loading="eager"
        />
      </figure>
    </div>
  );
}

export default function Hero({ copy }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden pb-24 pt-16 sm:pt-20 lg:min-h-[calc(100vh-74px)] lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_24%_20%,rgba(124,58,237,0.08),transparent_30%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-7 lg:grid-cols-[.95fr_1.05fr] lg:px-8">
        <div data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200">
            <Sparkles size={14} />
            {copy.badge}
          </div>

          <h1 className="mt-7 max-w-3xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl lg:text-[4.75rem]">
            {copy.titleStart}{" "}
            <span className="animated-gradient-text bg-gradient-to-r from-violet-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              {copy.titleAccent}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-slate-400">
            {copy.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("demos")}
              className="button-glow inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-[#090b15] shadow-[0_18px_55px_rgba(255,255,255,0.13)] transition hover:-translate-y-0.5"
            >
              {copy.primary}
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("how-it-works")}
              className="rounded-full border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-violet-300/30 hover:bg-white/[0.06]"
            >
              {copy.secondary}
            </button>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-white/[0.08] pt-7">
            {[
              [copy.metricOne, copy.metricOneLabel],
              [copy.metricTwo, copy.metricTwoLabel],
              [copy.metricThree, copy.metricThreeLabel],
            ].map(([value, label]) => (
              <div key={label} className="hero-metric">
                <strong className="block text-xl font-semibold text-white sm:text-2xl">{value}</strong>
                <span className="mt-1.5 block text-xs leading-5 text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroVisual copy={copy} />
      </div>
    </section>
  );
}
