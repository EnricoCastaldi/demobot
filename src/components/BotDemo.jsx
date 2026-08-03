import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Database,
  Gauge,
  RotateCcw,
  Send,
  Sparkles,
  Target,
} from "lucide-react";
import {
  calculateLeadProfile,
  getSelectedLabel,
  rankRecommendations,
} from "../utils/profileEngine";

const tierStyles = {
  cold: "border-slate-300/15 bg-slate-300/[0.06] text-slate-300",
  warm: "border-amber-300/15 bg-amber-300/[0.07] text-amber-200",
  qualified: "border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-200",
  priority: "border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200",
};

const accentStyles = {
  violet: {
    avatar: "from-violet-400 to-indigo-600",
    button: "hover:border-violet-300/30 hover:bg-violet-300/[0.08] hover:text-violet-100",
    progress: "from-violet-500 to-indigo-300",
    glow: "bg-violet-500/20",
  },
  cyan: {
    avatar: "from-cyan-300 to-blue-600",
    button: "hover:border-cyan-300/30 hover:bg-cyan-300/[0.08] hover:text-cyan-100",
    progress: "from-cyan-400 to-blue-400",
    glow: "bg-cyan-500/20",
  },
  lime: {
    avatar: "from-lime-300 to-emerald-600",
    button: "hover:border-lime-300/30 hover:bg-lime-300/[0.08] hover:text-lime-100",
    progress: "from-lime-300 to-emerald-400",
    glow: "bg-lime-500/20",
  },
};

function ScoreRing({ value }) {
  return (
    <div
      className="relative grid size-24 place-items-center rounded-full"
      style={{
        background: `conic-gradient(rgb(167 139 250) ${value * 3.6}deg, rgba(255,255,255,.07) 0deg)`,
      }}
    >
      <div className="grid size-[78px] place-items-center rounded-full bg-[#11162a]">
        <div className="text-center">
          <strong className="block text-2xl font-semibold text-white">{value}</strong>
          <span className="text-[9px] uppercase tracking-[0.12em] text-slate-500">/ 100</span>
        </div>
      </div>
    </div>
  );
}

export default function BotDemo({ demo, language, copy }) {
  const [answers, setAnswers] = useState({});
  const [messages, setMessages] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  const timeoutRef = useRef(null);
  const accent = accentStyles[demo.accent] ?? accentStyles.violet;
  const ui = demo.ui ?? {};
  const uiText = (key, fallback) => ui[key]?.[language] ?? fallback;
  const dimensionLabel = (key, fallback) =>
    ui.dimensionLabels?.[key]?.[language] ?? fallback;

  const profile = useMemo(
    () => calculateLeadProfile(demo, answers),
    [demo, answers],
  );
  const recommendations = useMemo(
    () => rankRecommendations(demo, answers),
    [demo, answers],
  );
  const completed = stepIndex >= demo.steps.length;
  const currentStep = demo.steps[stepIndex];
  const bestRecommendation = recommendations[0];
  const tierLabel =
    ui.tierLabels?.[profile.tier]?.[language] ?? copy.tiers[profile.tier];

  const reset = () => {
    window.clearTimeout(timeoutRef.current);
    setAnswers({});
    setStepIndex(0);
    setTyping(false);
    setMessages([
      { type: "bot", text: demo.welcome[language] },
      { type: "bot", text: demo.steps[0].question[language] },
    ]);
  };

  useEffect(() => {
    reset();
    return () => window.clearTimeout(timeoutRef.current);
    // reset whenever the demo or language changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo.id, language]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, [messages, typing, completed]);

  const chooseOption = (option) => {
    if (!currentStep || typing) return;

    const nextAnswers = { ...answers, [currentStep.id]: option.value };
    const nextStepIndex = stepIndex + 1;
    setAnswers(nextAnswers);
    setMessages((current) => [
      ...current,
      { type: "user", text: option.label[language] },
    ]);
    setTyping(true);

    timeoutRef.current = window.setTimeout(() => {
      if (nextStepIndex < demo.steps.length) {
        setMessages((current) => [
          ...current,
          {
            type: "bot",
            text: demo.steps[nextStepIndex].question[language],
          },
        ]);
      } else {
        setMessages((current) => [
          ...current,
          {
            type: "bot",
            text: uiText(
              "completionMessage",
              language === "pl"
                ? "Dziękuję. Profil jest gotowy — poniżej znajduje się ocena i najlepsza rekomendacja."
                : "Thank you. The profile is ready — your score and best recommendation are below.",
            ),
          },
        ]);
      }
      setStepIndex(nextStepIndex);
      setTyping(false);
    }, 460);
  };

  return (
    <div className="relative grid overflow-hidden rounded-[30px] border border-white/10 bg-[#0d1121] shadow-[0_40px_110px_rgba(0,0,0,0.36)] lg:grid-cols-[1.22fr_.78fr]">
      <div className={`pointer-events-none absolute -left-24 top-20 size-72 rounded-full ${accent.glow} blur-3xl`} />

      <div className="relative flex min-h-[650px] min-w-0 flex-col border-b border-white/[0.07] lg:border-b-0 lg:border-r">
        <div className="flex flex-none items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className={`grid size-11 flex-none place-items-center rounded-2xl bg-gradient-to-br ${accent.avatar} text-white shadow-lg`}>
              <Bot size={20} />
            </div>
            <div className="min-w-0">
              <strong className="block truncate text-sm text-white">
                {copy.industries[demo.id].title}
              </strong>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                <span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,.7)]" />
                {uiText(
                  "assistantStatus",
                  language === "pl" ? "Interaktywne demo AI" : "Interactive AI demo",
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">{copy.reset}</span>
          </button>
        </div>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={`${message.type}-${index}-${message.text}`}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[78%] ${
                    message.type === "user"
                      ? "rounded-br-md bg-white text-[#0b0e19]"
                      : "rounded-bl-md border border-white/[0.07] bg-white/[0.045] text-slate-200"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/[0.07] bg-white/[0.045] px-4 py-4">
                  {[0, 1, 2].map((item) => (
                    <span
                      key={item}
                      className="size-1.5 animate-pulse rounded-full bg-slate-400"
                      style={{ animationDelay: `${item * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {completed && bestRecommendation && (
              <div className="rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-300/[0.08] to-cyan-300/[0.04] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-violet-200">
                  <Sparkles size={14} />
                  {uiText("recommendationLabel", copy.recommendation)}
                </div>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="text-xs text-slate-500">
                      {bestRecommendation.category[language]}
                    </span>
                    <h4 className="mt-1 text-lg font-semibold text-white">
                      {bestRecommendation.name[language]}
                    </h4>
                    <p className="mt-1 text-sm text-violet-200">{bestRecommendation.price}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-2 text-center">
                    <strong className="block text-xl text-white">{bestRecommendation.match}%</strong>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-slate-500">match</span>
                  </div>
                </div>
                <div className="mt-4 grid gap-2">
                  {bestRecommendation.reasons[language].slice(0, 3).map((reason) => (
                    <div key={reason} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 size={14} className="text-emerald-300" />
                      {reason}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-none border-t border-white/[0.07] bg-[#0b0f1d]/92 p-4 sm:p-5">
          {!completed && currentStep ? (
            <div className="flex flex-wrap gap-2">
              {currentStep.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  disabled={typing}
                  onClick={() => chooseOption(option)}
                  className={`rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2.5 text-left text-xs text-slate-300 transition disabled:cursor-wait disabled:opacity-50 ${accent.button}`}
                >
                  {option.label[language]}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0b0e19] transition hover:bg-slate-100"
            >
              <RotateCcw size={15} />
              {copy.reset}
            </button>
          )}
        </div>
      </div>

      <aside className="relative min-w-0 p-5 sm:p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {copy.progress}
            </span>
            <strong className="mt-2 block text-2xl font-semibold text-white">
              {profile.completion}%
            </strong>
          </div>
          <ScoreRing value={profile.score} />
        </div>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${accent.progress} transition-all duration-500`}
            style={{ width: `${profile.completion}%` }}
          />
        </div>

        <div className="mt-7 grid gap-3">
          {[
            [uiText("scoreLabel", copy.score), profile.score, Gauge],
            [
              uiText("potentialLabel", copy.potential),
              tierLabel,
              Target,
            ],
          ].map(([label, value, Icon]) => (
            <div key={label} className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-white/[0.05] text-slate-300">
                  <Icon size={16} />
                </span>
                <span className="text-xs text-slate-400">{label}</span>
              </div>
              <strong className="text-sm text-white">{value}</strong>
            </div>
          ))}
        </div>

        {demo.dataSources?.length > 0 && (
          <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              <Database size={14} className="text-cyan-300" />
              {language === "pl" ? "Dostępne źródła danych" : "Available data sources"}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {demo.dataSources.map((source) => (
                <span
                  key={source.en}
                  className="rounded-full border border-white/[0.08] bg-black/10 px-2.5 py-1.5 text-[10px] text-slate-300"
                >
                  {source[language]}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7">
          <div className="grid grid-cols-3 gap-2">
            {[
              [
                dimensionLabel(
                  "fit",
                  language === "pl" ? "Dopasowanie" : "Fit",
                ),
                profile.dimensions.fit,
              ],
              [
                dimensionLabel(
                  "intent",
                  language === "pl" ? "Intencja" : "Intent",
                ),
                profile.dimensions.intent,
              ],
              [
                dimensionLabel(
                  "urgency",
                  language === "pl" ? "Pilność" : "Urgency",
                ),
                profile.dimensions.urgency,
              ],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/[0.06] bg-black/10 p-3 text-center">
                <strong className="block text-base text-white">{value}%</strong>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.1em] text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {uiText("potentialLabel", copy.potential)}
            </span>
            <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${tierStyles[profile.tier]}`}>
              {tierLabel}
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {demo.steps.slice(0, stepIndex).map((step) => (
              <div key={step.id} className="flex items-start justify-between gap-3 text-xs">
                <span className="max-w-[45%] truncate text-slate-500">
                  {step.question[language]}
                </span>
                <span className="max-w-[52%] text-right text-slate-300">
                  {getSelectedLabel(demo, step.id, answers[step.id], language)}
                </span>
              </div>
            ))}
            {stepIndex === 0 && (
              <p className="text-xs leading-5 text-slate-500">
                {uiText(
                  "emptyHint",
                  language === "pl"
                    ? "Wybierz pierwszą odpowiedź, aby zobaczyć profil klienta."
                    : "Choose the first answer to begin building the customer profile.",
                )}
              </p>
            )}
          </div>
        </div>

        {completed && (
          <div className="mt-5 rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.06] p-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              {uiText("contactPrompt", copy.contactPrompt)}
            </span>
            <p className="mt-2 text-sm leading-6 text-emerald-50">
              {demo.actions[profile.tier][language]}
            </p>
            <button
              type="button"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200"
            >
              {language === "pl" ? "Zbuduj taki proces" : "Build this workflow"}
              <ArrowUpRight size={14} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
