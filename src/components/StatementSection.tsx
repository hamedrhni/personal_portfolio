"use client";

import { useEffect, useRef, useState } from "react";

const STATEMENT_TEXT =
  "I turn complex financial data into clear, actionable insights using Python, SQL, and Machine Learning.";

/**
 * StatementSection renders a scroll-driven character reveal.
 * Each character starts offset/faded and animates into place as the
 * section scrolls through the viewport, matching bellavranic.com.
 */
export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  // Split into characters but keep word boundaries (so words don't break across lines mid-word)
  const words = STATEMENT_TEXT.split(" ");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section bottom enters viewport, 1 when section top reaches ~30% of viewport
      const start = vh;
      const end = vh * 0.3;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Total chars (excluding spaces) for stagger calculation
  const totalChars = words.reduce((sum, w) => sum + w.length, 0);
  let charIndex = 0;

  return (
    <section ref={sectionRef} className="py-[60px] px-[3.5vw]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <p className="text-[28px] md:text-[42px] font-[450] leading-[1.2] md:leading-[50.4px] text-[#1a1a1a] max-w-[540px]">
          {words.map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap mr-[0.25em]">
              {word.split("").map((char, ci) => {
                const i = charIndex++;
                // Each char reveals over a small slice of total progress
                const charStart = i / totalChars;
                const charEnd = charStart + 0.4; // overlap for smooth wave
                const local = Math.max(
                  0,
                  Math.min(1, (progress - charStart) / (charEnd - charStart))
                );
                return (
                  <span
                    key={ci}
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      display: "inline-block",
                      transform: `translate(0px, ${(1 - local) * 30}px)`,
                      opacity: local,
                    }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
        <a
          href="/about"
          className="pill-button shrink-0"
          style={{
            opacity: progress > 0.85 ? 1 : 0,
            transform: progress > 0.85 ? "scale(1)" : "scale(0.9)",
            transition: "opacity 600ms ease, transform 600ms ease",
          }}
        >
          About me <span>&#8594;</span>
        </a>
      </div>
    </section>
  );
}
