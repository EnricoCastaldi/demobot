import { useEffect, useMemo, useState } from "react";

const SECTION_IDS = [
  "home",
  "overview",
  "live-results",
  "demos",
  "industries",
  "how-it-works",
  "lead-intelligence",
  "benefits",
  "contact",
];

export default function SectionNavigator({ labels }) {
  const [activeId, setActiveId] = useState("home");
  const [progress, setProgress] = useState(0);

  const items = useMemo(
    () =>
      SECTION_IDS.map((id) => ({
        id,
        label: labels[id] ?? id,
      })),
    [labels],
  );

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach((section) => observer.observe(section));

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      className="section-navigator"
      aria-label={labels.ariaLabel ?? "Page sections"}
    >
      <div className="section-navigator__rail" aria-hidden="true">
        <span style={{ height: `${progress * 100}%` }} />
      </div>

      <div className="section-navigator__scroll">
        {items.map((item, index) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={active ? "is-active" : ""}
              aria-current={active ? "location" : undefined}
            >
              <span className="section-navigator__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="section-navigator__label">{item.label}</span>
              <i aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
