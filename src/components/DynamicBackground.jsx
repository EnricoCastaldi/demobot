import { useEffect, useRef } from "react";

const particles = [
  [8, 14, 2, 0.15, 17],
  [16, 42, 3, 0.28, 21],
  [24, 78, 2, 0.1, 25],
  [33, 25, 2, 0.33, 19],
  [41, 62, 3, 0.22, 23],
  [49, 89, 2, 0.41, 27],
  [57, 18, 3, 0.13, 20],
  [64, 48, 2, 0.36, 24],
  [72, 73, 2, 0.19, 22],
  [79, 34, 3, 0.44, 26],
  [86, 82, 2, 0.25, 18],
  [93, 55, 2, 0.39, 28],
  [12, 91, 2, 0.31, 24],
  [29, 51, 2, 0.17, 29],
  [52, 37, 3, 0.47, 25],
  [68, 9, 2, 0.29, 21],
  [83, 16, 2, 0.12, 30],
  [96, 26, 3, 0.35, 23],
];

export default function DynamicBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const element = backgroundRef.current;
    if (!element) return undefined;

    let animationFrame = 0;
    let targetX = window.innerWidth * 0.52;
    let targetY = window.innerHeight * 0.32;
    let currentX = targetX;
    let currentY = targetY;

    const render = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      element.style.setProperty("--pointer-x", `${currentX}px`);
      element.style.setProperty("--pointer-y", `${currentY}px`);
      animationFrame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const handleScroll = () => {
      element.style.setProperty("--page-scroll", `${window.scrollY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    render();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div ref={backgroundRef} className="dynamic-background" aria-hidden="true">
      <div className="dynamic-background__mesh dynamic-background__mesh--one" />
      <div className="dynamic-background__mesh dynamic-background__mesh--two" />
      <div className="dynamic-background__mesh dynamic-background__mesh--three" />
      <div className="dynamic-background__pointer" />
      <div className="dynamic-background__grid" />
      <div className="dynamic-background__beam dynamic-background__beam--one" />
      <div className="dynamic-background__beam dynamic-background__beam--two" />

      <div className="dynamic-background__particles">
        {particles.map(([left, top, size, delay, duration]) => (
          <span
            key={`${left}-${top}`}
            style={{
              "--particle-left": `${left}%`,
              "--particle-top": `${top}%`,
              "--particle-size": `${size}px`,
              "--particle-delay": `${delay * -10}s`,
              "--particle-duration": `${duration}s`,
            }}
          />
        ))}
      </div>

      <div className="dynamic-background__noise" />
      <div className="dynamic-background__vignette" />
    </div>
  );
}
