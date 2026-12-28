import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroSection from "./HeroSection";
import Story from "../../story/Story";

gsap.registerPlugin(ScrollTrigger);

const HomeExperience = () => {
  const heroSceneRef = useRef<HTMLDivElement>(null);
  /** How far the camera has flown into the light, 0 to 1. */
  const dive = useRef(0);

  useLayoutEffect(() => {
    const scene = heroSceneRef.current;
    if (!scene) return;

    const ctx = gsap.context(() => {
      const visual = scene.querySelector<HTMLElement>("[data-hero-visual]");

      const veil = scene.querySelector<HTMLElement>("[data-hero-veil]");

      const heroContent = scene.querySelector<HTMLElement>(
        "[data-hero-content]",
      );

      const heroStatement = scene.querySelector<HTMLElement>(
        "[data-hero-statement]",
      );

      const heroWords = scene.querySelectorAll<HTMLElement>("[data-hero-word]");

      if (!visual || !veil || !heroContent || !heroStatement) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
        },
        (context) => {
          const isMobile = context.conditions?.mobile ?? false;

          gsap.set(heroContent, {
            y: 0,
            opacity: 1,
            scale: 1,
          });

          gsap.set(visual, { scale: 1 });

          gsap.set(heroStatement, {
            opacity: 0,
          });

          gsap.set(heroWords, {
            y: isMobile ? 35 : 65,
            opacity: 0,
            filter: "blur(8px)",
          });

          dive.current = 0;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              start: "top top",
              end: () => (isMobile ? "+=2800" : "+=3200"),
              scrub: 1,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Initial hero content exits
          timeline.to(
            heroContent,
            {
              y: isMobile ? -120 : -220,
              opacity: 0,
              duration: 0.5,
              ease: "none",
            },
            0,
          );

          // The camera flies through the keyhole between the wings
          timeline.to(dive, { current: 1, duration: 1.9, ease: "none" }, 0);
          timeline.to(
            visual,
            { scale: isMobile ? 1.25 : 1.5, duration: 1.9, ease: "none" },
            0,
          );
          timeline.to(
            veil,
            { opacity: 0.35, duration: 0.5, ease: "none" },
            0.5,
          );

          // Reveal final statement
          timeline.to(
            heroStatement,
            {
              opacity: 1,
              duration: 0.1,
              ease: "none",
            },
            0.55,
          );

          // Reveal words
          timeline.to(
            heroWords,
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              stagger: 0.04,
              duration: 0.35,
              ease: "power2.out",
            },
            0.55,
          );

          return () => {
            timeline.scrollTrigger?.kill();
            timeline.kill();
          };
        },
      );

      return () => mm.revert();
    }, scene);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative isolate w-full bg-paper">
      {/* HERO SCENE */}
      <div ref={heroSceneRef} className="hero-scene relative z-10 h-svh w-full">
        <HeroSection progress={dive} />
      </div>

      {/* STORY OVERLAPS HERO */}
      <div className="relative z-20 -mt-[100vh] w-full overflow-clip rounded-tl-[var(--petal)] shadow-[0_-30px_80px_-50px_rgb(192_132_252/0.45)]">
        <Story />
      </div>
    </div>
  );
};

export default HomeExperience;
