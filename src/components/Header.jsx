import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

export default function Header({ language, setLanguage, copy }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["home", copy.home],
    ["how-it-works", copy.how],
    ["contact", copy.contact],
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080b17]/74 backdrop-blur-2xl">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-7 lg:px-8">
        <button type="button" onClick={() => scrollTo("home")} aria-label="Home">
          <Logo />
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="rounded-full px-4 py-2 text-sm text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-white/10 bg-white/[0.035] p-1">
            {[
              ["pl", "PL"],
              ["en", "EN"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setLanguage(value)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  language === value
                    ? "bg-white text-[#090b15]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-300 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.06] bg-[#080b17]/96 px-5 py-4 backdrop-blur-xl md:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1">
            {links.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="rounded-xl px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/[0.05]"
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
