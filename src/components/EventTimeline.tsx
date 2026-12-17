import { motion, useReducedMotion } from "framer-motion";

import { wedding } from "@/config/wedding";

import timelineBg from "@/assets/event_timeline-bg.png";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

/**
 * TEXT COLORS (light, so they stay readable on the dark green background)
 * Change them here if you want a different tone.
 */
const COLORS = {
  time: "#fff3d6", // time (soft cream)
  title: "#f6d98f", // event name (gold)
  venue: "rgba(255, 246, 236, 0.9)", // venue line
  line: "#f6d98f", // center line and diamonds
};

const TEXT_SHADOW = "0 1px 3px rgba(0,0,0,0.7), 0 2px 10px rgba(0,0,0,0.45)";

/* ------------------------------------------------------------------ */
/*  Decorations                                                        */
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

/** Slowly falling flakes (skipped for people who prefer reduced motion) */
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
      className="mr-1 inline-block h-3 w-3 -translate-y-px"
      style={{ color: COLORS.title }}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

/** Small gold diamond that sits on the center line */
function Diamond() {
  return (
    <span
      className="grid h-5 w-5 place-items-center rounded-full"
      style={{
        background: "#0f3b33", // dark emerald, hides the line behind the diamond
        boxShadow: `0 0 0 1px ${COLORS.line}66`,
      }}
    >
      <span
        className="h-2 w-2 rotate-45"
        style={{
          background: COLORS.line,
          boxShadow: `0 0 10px ${COLORS.line}b3`,
        }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function EventTimeline() {
  return (
    <section className="relative overflow-hidden bg-blossom px-4 py-20">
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

        {/* Center line: events alternate on the right and the left */}
        <div className="relative mt-14">
          <span
            className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2"
            style={{
              background: `linear-gradient(to bottom, transparent, ${COLORS.line}, transparent)`,
            }}
          />

          <div className="flex flex-col gap-12">
            {wedding.events.map((event, i) => {
              const onRight = i % 2 === 0; // 1st event right, 2nd left, ...

              const content = (
                <div
                  className={`min-w-0 ${onRight ? "text-left" : "text-right"}`}
                >
                  <p
                    className="font-script text-xl leading-none sm:text-2xl"
                    style={{ color: COLORS.time, textShadow: TEXT_SHADOW }}
                  >
                    {event.time}
                  </p>

                  <h3
                    className="mt-2 text-[0.68rem] font-bold uppercase leading-snug tracking-[0.14em] sm:text-sm"
                    style={{ color: COLORS.title, textShadow: TEXT_SHADOW }}
                  >
                    {event.title}
                  </h3>

                  <p
                    className="mt-1.5 text-[0.72rem] font-medium leading-snug sm:text-sm"
                    style={{ color: COLORS.venue, textShadow: TEXT_SHADOW }}
                  >
                    <Pin />
                    {event.venue}
                  </p>
                </div>
              );

              return (
                <Reveal key={event.id} delay={i * 0.08}>
                  <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-x-3">
                    {/* Left column */}
                    <div>{!onRight && content}</div>

                    {/* Center diamond (on the line) */}
                    <div className="pt-0.5">
                      <Diamond />
                    </div>

                    {/* Right column */}
                    <div>{onRight && content}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* End of the timeline */}
          <div className="relative mt-10 flex justify-center">
            <Flake className="h-7 w-7 drop-shadow-[0_2px_8px_color-mix(in_oklab,var(--gold-soft)_55%,transparent)]" />
          </div>
        </div>
      </div>
    </section>
  );
}