import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../gsapConfig";
import { about } from "../data/content";

export default function About() {
  const scope = useRef(null);

  useGSAP(
    () => {
      gsap.from("[data-about-reveal]", {
        opacity: 0,
        y: 24,
        duration: 1.4,        // ⬅️ plus lent (était 0.7)
        ease: "power3.out",
        stagger: 0.25,        // ⬅️ décalage entre éléments plus marqué (était 0.12)
        scrollTrigger: {
          trigger: scope.current,
          start: "top 75%",
        },
      });
    },
    { scope },
  );

  return (
    <section
      id="about"
      ref={scope}
      className="px-6 md:px-10 py-28 max-w-6xl mx-auto"
    >
      <div className="grid md:grid-cols-[0.4fr_0.6fr] gap-12">
        <div data-about-reveal>
          <span className="text-sm text-ink-soft tracking-wide">
            02 — About
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-4">
            {about.heading}
          </h2>
        </div>

        <div>
          <div data-about-reveal className="space-y-5 max-w-xl">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-ink-soft leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div data-about-reveal className="mt-10 pt-8 border-t border-line">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-ink text-cream text-sm px-5 py-2.5 hover:bg-gold hover:text-ink transition-colors"
            >
              Download CV
            </a>
          </div>

          {/*<div data-about-reveal className="flex gap-10 mt-12 pt-8 border-t border-line">
            
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-semibold text-ink">
                  {stat.value}
                </div>
                <div className="text-xs text-ink-soft mt-1">{stat.label}</div>
              </div>
            ))}
          </div>*/}
        </div>
      </div>
    </section>
  );
}