import { siteConfig } from "../config/site";

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] shadow-[0_0_35px_rgba(98,85,255,0.18)]">
        <span className="absolute inset-[6px] rotate-45 rounded-[7px] bg-gradient-to-br from-violet-400 via-indigo-400 to-cyan-300" />
        <span className="relative size-2.5 rounded-full bg-[#080b17] shadow-[0_0_0_3px_rgba(8,11,23,0.65)]" />
      </div>
      {!compact && (
        <div className="leading-none">
          <strong className="font-display block text-[15px] font-semibold tracking-[-0.02em] text-white">
            {siteConfig.brand}
          </strong>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Lead intelligence
          </span>
        </div>
      )}
    </div>
  );
}
