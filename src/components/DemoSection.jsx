import { useState } from "react";
import { Database, Home, UtensilsCrossed } from "lucide-react";
import demos from "../data/demos.json";
import BotDemo from "./BotDemo";
import SectionHeading from "./SectionHeading";

const icons = {
  realEstate: Home,
  dietPlanning: UtensilsCrossed,
  cateringAnalytics: Database,
};

export default function DemoSection({ language, copy }) {
  const [activeId, setActiveId] = useState(demos[0].id);
  const activeDemo = demos.find((demo) => demo.id === activeId) ?? demos[0];

  return (
    <section id="demos" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.018] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {demos.map((demo) => {
            const Icon = icons[demo.id];
            const selected = demo.id === activeId;
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => setActiveId(demo.id)}
                className={`group rounded-2xl border p-4 text-left transition sm:p-5 ${
                  selected
                    ? "border-violet-300/25 bg-violet-300/[0.08] shadow-[0_18px_55px_rgba(99,102,241,0.12)]"
                    : "border-white/[0.08] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`grid size-10 place-items-center rounded-xl ${selected ? "bg-violet-300/12 text-violet-200" : "bg-white/[0.05] text-slate-400"}`}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <strong className="block text-sm text-white">
                      {copy.industries[demo.id].label}
                    </strong>
                    <span className="mt-1 block text-[11px] leading-4 text-slate-500">
                      {copy.industries[demo.id].description}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-7">
          <BotDemo demo={activeDemo} language={language} copy={copy} />
        </div>
      </div>
    </section>
  );
}
