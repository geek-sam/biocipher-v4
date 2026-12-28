/** The storyboard: five chapters, told in steps (BEATS) of equal scroll length. */
export const CHAPTERS = [
  { id: "code", number: "01", title: "The Code of Life" },
  { id: "discovery", number: "02", title: "The Science of Discovery" },
  { id: "intelligence", number: "03", title: "Intelligence Meets Biology" },
  { id: "precision", number: "04", title: "Precision with Purpose" },
  { id: "ecosystem", number: "05", title: "A Connected Healthcare Ecosystem" },
] as const;

/** Scroll distance per step, in viewport heights. */
export const STEP = 0.55;
/** From this step on, the AI view is the default. */
export const AI_STEP = 7;

export type Extra =
  | "cue"
  | "station"
  | "aiToggle"
  | "audience"
  | "ctas"
  | "network";

export interface Beat {
  chapter: number;
  title: string;
  body: string;
  extra?: Extra;
  station?: { name: string; tells: string };
}

export const BEATS: Beat[] = [
  {
    chapter: 0,
    title: "Every infection leaves a code.",
    body: "Follow one sample from an unanswered question to a clear answer.",
    extra: "cue",
  },
  {
    chapter: 0,
    title: "Some causes of disease stay hidden.",
    body: "One short stretch of code does not belong. That is where the search begins.",
  },
  {
    chapter: 1,
    title: "Copy it.",
    body: "PCR doubles a target sequence until a trace becomes detectable.",
    extra: "station",
    station: {
      name: "PCR",
      tells:
        "Whether the genetic material of a targeted organism is present in the sample.",
    },
  },
  {
    chapter: 1,
    title: "Watch it rise.",
    body: "RT-PCR turns RNA into DNA and tracks a signal as it crosses a threshold.",
    extra: "station",
    station: {
      name: "RT-PCR",
      tells:
        "Whether a targeted RNA organism, such as many respiratory viruses, is present.",
    },
  },
  {
    chapter: 1,
    title: "Read it.",
    body: "Next-generation sequencing lines up short fragments into a fuller picture.",
    extra: "station",
    station: {
      name: "NGS",
      tells:
        "Broader identification, including organisms a targeted test was not looking for.",
    },
  },
  {
    chapter: 1,
    title: "Target it.",
    body: "A CRISPR guide finds its exact match, then releases a signal.",
    extra: "station",
    station: {
      name: "CRISPR",
      tells: "A highly specific yes or no for one chosen sequence.",
    },
  },
  {
    chapter: 2,
    title: "Millions of letters. Mostly noise.",
    body: "Raw sequence data on its own answers nothing.",
    extra: "aiToggle",
  },
  {
    chapter: 2,
    title: "AI finds the signal. Experts confirm the answer.",
    body: "Analysis groups related signals and flags the cluster that matters for review.",
    extra: "aiToggle",
  },
  {
    chapter: 3,
    title: "A joint implant. An infection with no clear cause.",
    body: "Some organisms hide in biofilms and are difficult to grow in culture.",
  },
  {
    chapter: 3,
    title: "An answer a doctor can act on.",
    body: "One report brings together the organism detected and the resistance markers found.",
    extra: "audience",
  },
  {
    chapter: 4,
    title: "Precision, within reach.",
    body: "A network connecting hospitals, clinicians, laboratories and franchise centres.",
    extra: "network",
  },
  {
    chapter: 4,
    title: "Be part of the code we crack next.",
    body: "Send a sample, partner with us, or bring BioCipher to your city.",
    extra: "ctas",
  },
];
