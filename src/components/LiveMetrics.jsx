import { useEffect, useRef, useState } from "react";
import {
  Activity,
  BadgeCheck,
  MessageCircleMore,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

function useAnimatedNumber(target, duration = 650) {
  const [displayValue, setDisplayValue] = useState(0);
  const currentValue = useRef(0);

  useEffect(() => {
    const startValue = currentValue.current;
    const distance = target - startValue;
    const startedAt = performance.now();
    let frameId;

    const animate = (timestamp) => {
      const progress = Math.min((timestamp - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = startValue + distance * eased;

      currentValue.current = nextValue;
      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return displayValue;
}

function MetricCard({ icon: Icon, label, value, suffix = "", decimals = 0, note }) {
  const animatedValue = useAnimatedNumber(value);
  const formattedValue = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(animatedValue);

  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.028] p-5 transition hover:border-violet-300/20 hover:bg-white/[0.04] sm:p-6">
      <div className="absolute -right-12 -top-12 size-28 rounded-full bg-violet-500/10 blur-2xl transition group-hover:bg-violet-500/20" />
      <div className="relative flex items-start justify-between gap-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
            {label}
          </span>
          <strong className="mt-4 block font-display text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
            {formattedValue}
            {suffix}
          </strong>
          <span className="mt-2 block text-xs leading-5 text-slate-500">{note}</span>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-violet-300/10 bg-violet-300/[0.07] text-violet-200">
          <Icon size={19} />
        </span>
      </div>
    </article>
  );
}

export default function LiveMetrics({ copy }) {
  const [metrics, setMetrics] = useState({
    activeChats: 24,
    completedProfiles: 2846,
    qualifiedLeads: 913,
    successRate: 87.4,
  });
  const [activityIndex, setActivityIndex] = useState(0);

  useEffect(() => {
    const metricsInterval = window.setInterval(() => {
      setMetrics((current) => {
        const chatShift = Math.floor(Math.random() * 5) - 2;
        const newProfiles = Math.random() > 0.28 ? Math.ceil(Math.random() * 2) : 0;
        const newQualified = Math.random() > 0.62 ? 1 : 0;
        const nextRate = Math.min(
          94,
          Math.max(78, current.successRate + (Math.random() - 0.48) * 0.25),
        );

        return {
          activeChats: Math.min(38, Math.max(14, current.activeChats + chatShift)),
          completedProfiles: current.completedProfiles + newProfiles,
          qualifiedLeads: current.qualifiedLeads + newQualified,
          successRate: nextRate,
        };
      });
    }, 3600);

    const activityInterval = window.setInterval(() => {
      setActivityIndex((current) => (current + 1) % copy.activity.length);
    }, 2800);

    return () => {
      window.clearInterval(metricsInterval);
      window.clearInterval(activityInterval);
    };
  }, [copy.activity.length]);

  const orderedActivity = copy.activity.map(
    (_, index) => copy.activity[(activityIndex + index) % copy.activity.length],
  );

  const cards = [
    {
      icon: MessageCircleMore,
      label: copy.cards.activeChats.label,
      value: metrics.activeChats,
      note: copy.cards.activeChats.note,
    },
    {
      icon: UserRoundCheck,
      label: copy.cards.completedProfiles.label,
      value: metrics.completedProfiles,
      note: copy.cards.completedProfiles.note,
    },
    {
      icon: BadgeCheck,
      label: copy.cards.qualifiedLeads.label,
      value: metrics.qualifiedLeads,
      note: copy.cards.qualifiedLeads.note,
    },
    {
      icon: Activity,
      label: copy.cards.successRate.label,
      value: metrics.successRate,
      suffix: "%",
      decimals: 1,
      note: copy.cards.successRate.note,
    },
  ];

  return (
    <section id="live-results" className="scroll-mt-24 pb-24 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0d1121]/75 p-5 shadow-[0_35px_110px_rgba(0,0,0,.28)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -left-24 top-1/3 size-72 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-cyan-400/[0.07] blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_.72fr] lg:items-end">
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.description}
            />

            <div className="rounded-2xl border border-emerald-300/10 bg-emerald-300/[0.045] p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                <span className="size-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_13px_rgba(110,231,183,.8)]" />
                {copy.simulationLabel}
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">{copy.simulationNote}</p>
            </div>
          </div>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
              <MetricCard key={card.label} {...card} />
            ))}
          </div>

          <div className="relative mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-[24px] border border-white/[0.08] bg-black/10 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-200">
                    {copy.activityTitle}
                  </span>
                  <p className="mt-2 text-xs text-slate-500">{copy.activityDescription}</p>
                </div>
                <span className="grid size-10 place-items-center rounded-xl bg-violet-300/[0.07] text-violet-200">
                  <Sparkles size={17} />
                </span>
              </div>

              <div className="mt-5 grid gap-3">
                {orderedActivity.slice(0, 3).map((item, index) => (
                  <div
                    key={`${item.initials}-${item.status}`}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-all duration-500 ${
                      index === 0
                        ? "border-violet-300/15 bg-violet-300/[0.065]"
                        : "border-white/[0.06] bg-white/[0.02]"
                    }`}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-[11px] font-bold text-white">
                      {item.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <strong className="block truncate text-sm text-white">{item.title}</strong>
                      <span className="mt-1 block truncate text-[11px] text-slate-500">{item.detail}</span>
                    </div>
                    <div className="text-right">
                      <strong className="block text-sm text-emerald-300">{item.score}</strong>
                      <span className="mt-1 block text-[10px] text-slate-600">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-gradient-to-br from-violet-500/[0.12] via-white/[0.025] to-cyan-400/[0.07] p-6">
              <div className="absolute -bottom-16 -right-16 size-48 rounded-full bg-cyan-400/10 blur-3xl" />
              <span className="relative text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200">
                {copy.profileTitle}
              </span>
              <h3 className="relative mt-4 font-display text-2xl font-semibold tracking-[-0.035em] text-white">
                {copy.profileHeading}
              </h3>
              <p className="relative mt-3 text-sm leading-6 text-slate-400">{copy.profileDescription}</p>

              <div className="relative mt-7 grid gap-3">
                {copy.profileRows.map((row, index) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">{row.label}</span>
                      <strong className="text-white">{row.value}%</strong>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 transition-all duration-700"
                        style={{ width: `${row.value + ((activityIndex + index) % 2)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
