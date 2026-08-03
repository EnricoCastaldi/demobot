import { useState } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { siteConfig } from "../config/site";
import SectionHeading from "./SectionHeading";

export default function ContactSection({ language, copy }) {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      language === "pl"
        ? `Zapytanie o bota kwalifikującego — ${form.get("company")}`
        : `Lead qualification bot enquiry — ${form.get("company")}`,
    );
    const body = encodeURIComponent(
      [
        `${copy.name}: ${form.get("name")}`,
        `${copy.company}: ${form.get("company")}`,
        `${copy.email}: ${form.get("email")}`,
        "",
        `${copy.message}:`,
        form.get("message"),
      ].join("\n"),
    );

    setSent(true);
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 pb-24 pt-8 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-violet-500/[0.14] via-[#10152a] to-cyan-400/[0.07] p-6 shadow-[0_40px_120px_rgba(0,0,0,.35)] sm:p-9 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 size-80 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow={copy.eyebrow}
                title={copy.title}
                description={copy.description}
              />

              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-black/10 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-violet-200">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="block text-xs text-slate-500">{copy.direct}</span>
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-violet-200"
                    >
                      {siteConfig.contactEmail}
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={submit} className="grid gap-4 rounded-[24px] border border-white/[0.09] bg-[#0c1020]/80 p-5 backdrop-blur-xl sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-xs font-medium text-slate-300">{copy.name}</span>
                  <input
                    required
                    name="name"
                    placeholder={copy.placeholderName}
                    className="h-12 rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/40 focus:ring-4 focus:ring-violet-400/[0.07]"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-xs font-medium text-slate-300">{copy.company}</span>
                  <input
                    required
                    name="company"
                    placeholder={copy.placeholderCompany}
                    className="h-12 rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/40 focus:ring-4 focus:ring-violet-400/[0.07]"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-xs font-medium text-slate-300">{copy.email}</span>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder={copy.placeholderEmail}
                  className="h-12 rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/40 focus:ring-4 focus:ring-violet-400/[0.07]"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-xs font-medium text-slate-300">{copy.message}</span>
                <textarea
                  required
                  name="message"
                  rows="5"
                  placeholder={copy.placeholderMessage}
                  className="resize-none rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/40 focus:ring-4 focus:ring-violet-400/[0.07]"
                />
              </label>

              <button
                type="submit"
                className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#090b15] transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                {copy.submit}
                <Send size={15} />
              </button>

              <p className="text-center text-[11px] leading-5 text-slate-500">{copy.note}</p>
              {sent && (
                <div className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] px-4 py-3 text-center text-xs text-emerald-200">
                  {copy.success}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
