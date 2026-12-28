import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import BeatPanel, { type Controls } from "./BeatPanel";
import ChapterBar from "./ChapterBar";
import type { StageState } from "./LabStage";
import { AI_STEP, BEATS, CHAPTERS, STEP } from "./script";
import { useReducedMotion } from "../../lib/hooks";

// Shares the 3D library with the hero. Without it the chapters still read.
const LabStage = lazy(() =>
  import("./LabStage").catch(() => ({ default: () => <></> })),
);

const LAST = BEATS.length - 1;
const firstStep = (chapter: number) =>
  BEATS.findIndex((b) => b.chapter === chapter);

/** Pinned version. Scrolling or the chapter bar picks the step; the step then plays itself. */
function PinnedStory() {
  const root = useRef<HTMLDivElement>(null);
  /** Step being travelled to, so the ones in between do not flash past. */
  const heading = useRef<number | null>(null);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<{ step: number; ai: boolean } | null>(null);
  const [audience, setAudience] = useState<Controls["audience"]>("clinician");
  // A manual Raw/AI choice lasts until the visitor moves on.
  const chosen = picked?.step === step ? picked.ai : null;

  const stage = useRef<StageState>({ step: 0, aiView: null, audience: "clinician" });
  useEffect(() => {
    stage.current = { step, aiView: chosen, audience };
  }, [step, chosen, audience]);

  useEffect(() => {
    const update = () => {
      const el = root.current;
      if (!el) return;
      const at = Math.floor(-el.getBoundingClientRect().top / (window.innerHeight * STEP));
      const here = Math.min(LAST, Math.max(0, at));
      if (heading.current !== null && heading.current !== here) return;
      heading.current = null;
      setStep(here);
    };
    // Any manual scroll takes over from a jump in progress.
    const release = () => {
      heading.current = null;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, []);

  const go = useCallback((to: number) => {
    const el = root.current;
    if (!el) return;
    if (to > LAST) {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    heading.current = to;
    setStep(to);
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({
      top: top + (to + 0.5) * STEP * window.innerHeight,
      behavior: "smooth",
    });
  }, []);

  const controls: Controls = {
    aiView: chosen ?? step >= AI_STEP,
    setAiView: (ai) => setPicked({ step, ai }),
    audience,
    setAudience,
  };

  return (
    <div
      ref={root}
      id="story"
      className="relative"
      style={{ height: `${(BEATS.length * STEP + 1) * 100}vh` }}
    >
      {CHAPTERS.map((c, i) => (
        <span
          key={c.id}
          id={c.id}
          className="absolute left-0"
          style={{ top: `${(firstStep(i) + 0.5) * STEP * 100}vh` }}
        />
      ))}

      <div className="sticky top-0 h-svh overflow-hidden bg-paper text-ink">
        <Suspense fallback={null}>
          <LabStage
            state={stage}
            className="absolute inset-0 cursor-grab touch-pan-y select-none"
          />
        </Suspense>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#f5f9fd] from-50% to-transparent max-lg:[@media(max-height:720px)]:h-[72%] max-lg:[@media(max-height:720px)]:from-75% lg:h-44 lg:from-30%" />

        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-[#f5f9fd]/85 to-transparent lg:block" />

        {BEATS.map((beat, i) => (
          <div
            key={beat.title}
            inert={i !== step}
            data-beat={i === step ? "on" : "off"}
            className="beat pointer-events-none absolute inset-0 flex items-end px-[var(--gutter)] pb-32 lg:items-center lg:pt-20"
          >
            <div className="pointer-events-auto w-full max-w-xl lg:w-[42%]">
              <BeatPanel
                beat={beat}
                controls={controls}
                heading={i === 0 ? "h1" : "h2"}
              />
            </div>
          </div>
        ))}

        <ChapterBar step={step} onGo={go} />
      </div>
    </div>
  );
}

/** Reduced-motion version: every chapter in normal flow with a still picture. */
function StillChapter({ index }: { index: number }) {
  const beats = BEATS.filter((b) => b.chapter === index);
  const step = [1, 4, 7, 9, 10][index];
  const [aiView, setAiView] = useState(true);
  const [audience, setAudience] = useState<Controls["audience"]>("clinician");
  const stage = useRef<StageState>({ step, aiView, audience });
  useEffect(() => {
    stage.current = { step, aiView, audience };
  }, [step, aiView, audience]);
  const controls: Controls = { aiView, setAiView, audience, setAudience };
  return (
    <section
      id={CHAPTERS[index].id}
      className="shell grid gap-8 py-20 lg:grid-cols-2"
    >
      <div className="beat-still space-y-12">
        {beats.map((beat, i) => (
          <BeatPanel
            key={beat.title}
            beat={beat.extra === "cue" ? { ...beat, extra: undefined } : beat}
            controls={controls}
            heading={index === 0 && i === 0 ? "h1" : "h2"}
          />
        ))}
      </div>
      <Suspense fallback={null}>
        <LabStage
          state={stage}
          still
          revision={`${aiView}-${audience}`}
          layout="fill"
          className="sticky top-20 h-[60vh] w-full self-start"
        />
      </Suspense>
    </section>
  );
}

export default function Story() {
  const reduced = useReducedMotion();
  if (!reduced) return <PinnedStory />;
  return (
    <div id="story" className="bg-paper pt-10 pb-40 text-ink">
      {CHAPTERS.map((c, i) => (
        <StillChapter key={c.id} index={i} />
      ))}
    </div>
  );
}
