import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BEATS, CHAPTERS } from "./script";

const arrow =
  "grid h-12 w-12 cursor-pointer place-items-center transition-[border-radius,background-color,color] duration-300 disabled:cursor-default disabled:opacity-35";

/** Where you are, where you can go, and a way out. */
export default function ChapterBar({
  step,
  onGo,
}: {
  step: number;
  /** A step index; one past the last leaves the story. */
  onGo: (step: number) => void;
}) {
  const chapter = BEATS[step].chapter;
  const keys = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    onGo(Math.min(BEATS.length - 1, Math.max(0, step + by)));
  };

  return (
    <nav
      aria-label="Story chapters"
      onKeyDown={keys}
      className="absolute inset-x-0 bottom-0 z-10 px-[var(--gutter)] pb-4 lg:pb-7"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 lg:flex-nowrap lg:items-start lg:gap-x-10">
        <ol className="flex w-full gap-2 lg:gap-4">
          {CHAPTERS.map((c, i) => {
            const steps = BEATS.flatMap((b, n) => (b.chapter === i ? [n] : []));
            return (
              <li key={c.id} className="flex-1">
                <button
                  type="button"
                  aria-label={`Chapter ${c.number}: ${c.title}`}
                  aria-current={i === chapter ? "step" : undefined}
                  onClick={() => onGo(steps[0])}
                  className="group block min-h-11 w-full cursor-pointer py-3 text-left lg:py-2"
                >
                  <span className="flex gap-1">
                    {steps.map((n) => (
                      <span
                        key={n}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-steel/25 transition-colors group-hover:bg-steel/50"
                      >
                        <span
                          className={`block h-full origin-left rounded-full transition-transform duration-500 ease-out ${n === step ? "bg-ring" : "bg-amethyst"} ${n <= step ? "scale-x-100" : "scale-x-0"}`}
                        />
                      </span>
                    ))}
                  </span>
                  <span className="mt-3 hidden gap-2 text-[13px] leading-snug font-medium text-ink-2 transition-colors xl:text-sm group-hover:text-ink group-aria-[current=step]:text-ink lg:flex">
                    <span className="tabular-nums">{c.number}</span>
                    <span>{c.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex w-full shrink-0 items-center gap-2 lg:w-auto">
          <button
            type="button"
            aria-label="Previous step"
            disabled={step === 0}
            onClick={() => onGo(step - 1)}
            className={`${arrow} rounded-[16px_4px] border border-steel/60 bg-white text-ink enabled:hover:rounded-[4px_16px] enabled:hover:border-amethyst`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next step"
            onClick={() => onGo(step + 1)}
            className={`${arrow} rounded-[16px_4px] bg-primary text-white hover:rounded-[4px_16px] hover:bg-amethyst`}
          >
            <ChevronRight size={20} />
          </button>
          <a
            href="#services"
            className="ml-auto flex min-h-12 items-center px-2 text-sm font-medium whitespace-nowrap text-ink-2 underline-offset-4 hover:text-ink hover:underline lg:ml-2"
          >
            Skip the story ↓
          </a>
        </div>
      </div>
    </nav>
  );
}
