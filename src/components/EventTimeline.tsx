import { motion, useReducedMotion } from "framer-motion";

import { wedding } from "@/config/wedding";

import timelineBg from "@/assets/event_timeline-bg.png";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

/* ------------------------------------------------------------------ */
/*  Decorations (all use the theme colors from styles.css)             */
/* ------------------------------------------------------------------ */

/** A six-arm snowflake (used for the end marker and the falling snow) */
function Flake({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-16 -16 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{
        stroke: "var(--lavender)",
        strokeWidth: 1.4,
        strokeLinecap: "round",
      }}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0 L0 -13" />
          <path d="M0 -8.5 L-3.4 -12 M0 -8.5 L3.4 -12" />
          <path d="M0 -5 L-2.4 -7.4 M0 -5 L2.4 -7.4" />
        </g>
      ))}
      <circle r="1.8" style={{ fill: "var(--gold-soft)", stroke: "none" }} />
    </svg>
  );
}

/** Slowly falling snow (skipped for people who prefer reduced motion) */
const PETALS = [
  { left: "6%", size: 14, duration: 19, delay: 0, sway: 18 },
  { left: "20%", size: 10, duration: 24, delay: 6, sway: -14 },
  { left: "36%", size: 12, duration: 21, delay: 12, sway: 16 },
  { left: "58%", size: 9, duration: 26, delay: 3, sway: -18 },
  { left: "74%", size: 13, duration: 20, delay: 9, sway: 14 },
  { left: "90%", size: 11, duration: 23, delay: 15, sway: -12 },
];

function FallingPetals() {
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PETALS.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block opacity-0"
          style={{ left: p.left, top: "-3%", width: p.size, height: p.size }}
          animate={{
            top: ["-3%", "103%"],
            x: [0, p.sway, -p.sway / 2, p.sway / 3],
            rotate: [0, 120, 240, 360],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Flake className="h-full w-full" />
        </motion.span>
      ))}
    </div>
  );
}

/** Tiny map pin */
function Pin() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mr-1 inline-block h-3 w-3 -translate-y-px text-gold"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

/** Small gold diamond that sits on the line */
function Diamond() {
  return (
    <span className="absolute left-0 top-1.5 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-background">
      <span className="h-2 w-2 rotate-45 bg-gold shadow-[0_0_10px_color-mix(in_oklab,var(--gold-soft)_70%,transparent)]" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function EventTimeline() {
  return (
    <section className="relative overflow-hidden bg-blossom px-6 py-20">
      {/* Background image stretched to fit the whole section exactly */}
      <img
        src={timelineBg}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill"
      />
      <FallingPetals />

      <div className="relative z-10 mx-auto max-w-md">
        <Reveal>
          <SectionHeading
            eyebrow="The celebrations"
            title="Wedding Timeline"
            script
          />
        </Reveal>

        {/* One thin gold line on the left, all events on its right */}
        <div className="relative mt-14 ml-6 sm:ml-8">
          <span className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />

          <div className="flex flex-col gap-12">
            {wedding.events.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.08}>
                <div className="relative pl-8 sm:pl-10">
                  <Diamond />

                  <div className="min-w-0">
                    <p className="font-script text-xl leading-none text-deep sm:text-2xl">
                      {event.time}
                    </p>

                    <h3 className="mt-2.5 text-[0.78rem] font-bold uppercase leading-snug tracking-[0.18em] text-gold sm:text-sm">
                      {event.title}
                    </h3>

                    <p className="mt-1.5 text-[0.8rem] font-medium leading-snug text-deep/70 sm:text-sm">
                      <Pin />
                      {event.venue}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* End of the timeline */}
          <div className="relative mt-10">
            <span className="absolute left-0 top-0 -translate-x-1/2">
              <Flake className="h-7 w-7 drop-shadow-[0_2px_8px_color-mix(in_oklab,var(--gold-soft)_55%,transparent)]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}