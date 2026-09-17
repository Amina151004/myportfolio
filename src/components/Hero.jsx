import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "../data/content";
import { LinkedinIcon, GithubIcon } from "./icons";
import devIcon from "../assets/dev-icon.png";
import SpotlightText from "./SpotlightText";

export default function Hero() {
  const scope = useRef(null);
  const glowMove = useRef(null);
  const parallaxMove = useRef(null);
  const socialIcons = {
    LinkedIn: LinkedinIcon,
    GitHub: GithubIcon,
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-eyebrow]", { opacity: 0, y: 12, duration: 0.6 })
        .from(
          "[data-hero-name]",
          { opacity: 0, y: 28, duration: 0.8 },
          "-=0.35",
        )
        .from(
          "[data-hero-line] > *",
          { opacity: 0, y: 16, duration: 0.6, stagger: 0.12 },
          "-=0.4",
        )
        .from(
          "[data-hero-social] > *",
          { opacity: 0, x: -12, duration: 0.4, stagger: 0.08 },
          "-=0.5",
        )
        .from(
          "[data-hero-blob]",
          { opacity: 0, scale: 0.85, duration: 0.9, ease: "back.out(1.4)" },
          "-=0.9",
        );

      // gentle ambient float on the blob
      gsap.to("[data-hero-blob]", {
        y: -14,
        duration: 3.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to("[data-hero-scroll]", {
        y: 8,
        duration: 1.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      const glowX = gsap.quickTo("[data-hero-glow]", "x", {
        duration: 1,
        ease: "power3",
      });
      const glowY = gsap.quickTo("[data-hero-glow]", "y", {
        duration: 1,
        ease: "power3",
      });
      glowMove.current = (x, y) => {
        glowX(x);
        glowY(y);
      };

      const parallaxX = gsap.quickTo("[data-hero-parallax]", "x", {
        duration: 1.1,
        ease: "power3",
      });
      const parallaxRotate = gsap.quickTo("[data-hero-parallax]", "rotate", {
        duration: 1.1,
        ease: "power3",
      });
      parallaxMove.current = (x, rotate) => {
        parallaxX(x);
        parallaxRotate(rotate);
      };
    },
    { scope },
  );
  const handleMouseMove = (e) => {
    const bounds = scope.current.getBoundingClientRect();
    const relX = (e.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (e.clientY - bounds.top) / bounds.height - 0.5;

    glowMove.current?.(relX * bounds.width, relY * bounds.height);
    parallaxMove.current?.(relX * 24, relX * 4);
  };

  return (
    <section
      id="hero"
      ref={scope}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-28 pb-16 max-w-6xl mx-auto overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 flex items-center justify-center"
      >
        <div
          data-hero-glow
          className="h-105 w-105 rounded-full bg-gold/25 blur-[110px]"
        />
      </div>
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        {/* left column */} 
        <div>
          <div data-hero-eyebrow className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-sm tracking-wide text-ink-soft">
              {profile.role} · {profile.location}
            </span>
          </div>

          <h1
            data-hero-name
            className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6"
          >
            <SpotlightText>
              {profile.name.split(" ")[0] + " "}
              {profile.name.split(" ")[1]}
            </SpotlightText>
          </h1>

          <div data-hero-line className="max-w-md space-y-6">
            <p className="text-ink-soft text-base leading-relaxed">
              {profile.blurb}
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-cream text-sm font-medium px-6 py-3.5 hover:bg-gold hover:text-ink transition-colors"
            >
              Say hello
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* right column — photo blob */}
        <div className="relative flex justify-center md:justify-end">
          <div
            data-hero-social
            className="hidden md:flex flex-col gap-5 absolute -left-4 top-1/2 -translate-y-1/2"
          >
            {profile.socials.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="h-9 w-9 rounded-full border border-line flex items-center justify-center text-ink-soft hover:border-gold hover:text-ink transition-colors"
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              );
            })}
          </div>

          <div data-hero-parallax>
            <div data-hero-blob className="relative w-64 h-64 sm:w-80 sm:h-80">
              <div className="absolute inset-0 blob bg-cream-dim flex items-center justify-center overflow-hidden shadow-[0_30px_60px_-15px_rgba(23,24,28,0.35)]">
                <img
                  src={devIcon}
                  alt={`${profile.name} logo`}
                  className="w-[85%] h-[85%] object-contain drop-shadow-[0_8px_16px_rgba(23,24,28,0.18)]"
                />
              </div>
              <div className="absolute -inset-3 blob-alt border border-dashed border-gold/60 -z-10" />
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-scroll
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-ink-soft"
      >
        <span className="h-8 w-5 rounded-full border border-line flex items-start justify-center p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        </span>
        Scroll down
      </div>
    </section>
  );
}
