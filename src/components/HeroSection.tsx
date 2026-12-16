import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";

// 👉 Hero background image
import floralBackground from "@/assets/hero_bg.png";

/**
 * IMAGE GEOMETRY (measured on the 1438 x 2576 image)
 * The text is placed in % of the image and sized in cqw (1cqw = 1% of the
 * image width), so it always stays in the same spot on every screen.
 * If you ever swap the image, only change the numbers below.
 */
const IMG_W = 1438;
const IMG_H = 2576;

const OVAL_CX = 722; // horizontal center of the text block
const OVAL_CY = 1065; // vertical center of the text block
const STRIP_START = 2194; // where the flat ivory strip at the bottom begins

/**
 * TEXT COLORS (light, so they stay readable on the bright palace image)
 * Change them here if you want a different tone.
 */
const COLORS = {
  label: "#fff3d6", // small top line (soft gold-cream)
  title: "#ffffff", // "Wedding Celebration" and the names
  join: "#fff8f0", // "together with their families" line
  amp: "#f6d98f", // the "&" sign (gold)
  parents: "rgba(255, 246, 236, 0.95)", // parents' lines
};

/** Soft dark-rose shadow that keeps light text readable on any part of the image */
const SHADOW_SOFT =
  "0 1px 3px rgba(60,20,28,0.75), 0 2px 12px rgba(60,20,28,0.5)";
const SHADOW_BIG =
  "0 2px 4px rgba(60,20,28,0.7), 0 4px 20px rgba(60,20,28,0.5)";

export function HeroSection({ start }: { start: boolean }) {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Image + everything on it share one box, so positions stay exact */}
      <div
        className="relative mx-auto w-full max-w-[560px]"
        style={{ containerType: "inline-size" }}
      >
        {/* Background image: full clarity, no fade */}
        <img
          src={floralBackground}
          alt=""
          draggable={false}
          className="pointer-events-none block h-auto w-full select-none"
        />

        {/* Soft dark glow behind the text (makes it easier to read) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: start ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="pointer-events-none absolute"
          style={{
            left: `${(OVAL_CX / IMG_W) * 100}%`,
            top: `${(OVAL_CY / IMG_H) * 100}%`,
            width: "92cqw",
            height: "104cqw",
            translate: "-50% -50%",
            background:
              "radial-gradient(closest-side, rgba(70,28,36,0.42) 0%, rgba(70,28,36,0.22) 55%, rgba(70,28,36,0) 100%)",
          }}
        />

        {/* Title block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: start ? 1 : 0,
            y: start ? 0 : 16,
          }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute flex flex-col items-center text-center"
          style={{
            left: `${(OVAL_CX / IMG_W) * 100}%`,
            top: `${(OVAL_CY / IMG_H) * 100}%`,
            width: "56cqw",
            translate: "-50% -50%",
          }}
        >
          <p
            className="font-medium uppercase tracking-luxe"
            style={{
              color: COLORS.label,
              textShadow: SHADOW_SOFT,
              fontSize: "max(8px, 2.3cqw)",
            }}
          >
            {wedding.welcomeLine}
          </p>

          <h1
            className="font-script whitespace-nowrap leading-[1.05]"
            style={{
              color: COLORS.title,
              textShadow: SHADOW_BIG,
              fontSize: "7.4cqw",
              marginTop: "1.8cqw",
            }}
          >
            {wedding.welcomeTitle}
          </h1>

          <p
            className="font-medium italic tracking-wide"
            style={{
              color: COLORS.join,
              textShadow: SHADOW_SOFT,
              fontSize: "max(9px, 2.8cqw)",
              marginTop: "1cqw",
            }}
          >
            {wedding.welcomeJoin}
          </p>

          <div
            className="flex flex-col items-center"
            style={{ marginTop: "2.4cqw" }}
          >
            {/* Bride */}
            <h2
              className="font-script leading-none"
              style={{
                color: COLORS.title,
                textShadow: SHADOW_BIG,
                fontSize: "10.5cqw",
              }}
            >
              {wedding.bride.firstName}
            </h2>

            <p
              className="text-balance mx-auto font-medium italic leading-snug"
              style={{
                color: COLORS.parents,
                textShadow: SHADOW_SOFT,
                fontSize: "max(8px, 2.3cqw)",
                marginTop: "1.6cqw",
                maxWidth: "40cqw",
              }}
            >
              {wedding.bride.parents}
            </p>

            <span
              className="font-script"
              style={{
                color: COLORS.amp,
                textShadow: SHADOW_SOFT,
                fontSize: "5.2cqw",
                margin: "1.6cqw 0 0.6cqw",
              }}
            >
              &amp;
            </span>

            {/* Groom */}
            <h2
              className="font-script leading-none"
              style={{
                color: COLORS.title,
                textShadow: SHADOW_BIG,
                fontSize: "10.5cqw",
              }}
            >
              {wedding.groom.firstName}
            </h2>

            <p
              className="text-balance mx-auto font-medium italic leading-snug"
              style={{
                color: COLORS.parents,
                textShadow: SHADOW_SOFT,
                fontSize: "max(8px, 2.3cqw)",
                marginTop: "1.6cqw",
                maxWidth: "40cqw",
              }}
            >
              {wedding.groom.parents}
            </p>
          </div>
        </motion.div>

        {/* Scroll hint: light text with a soft shadow, readable over the painting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: start ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="absolute inset-x-0 flex flex-col items-center"
          style={{
            top: `${((STRIP_START - 40) / IMG_H) * 100}%`,
          }}
        >
          <p
            className="font-medium uppercase tracking-[0.28em] text-[#fff8f0]"
            style={{
              fontSize: "max(8px, 2cqw)",
              textShadow:
                "0 1px 4px rgba(0,0,0,0.75), 0 2px 10px rgba(0,0,0,0.45)",
            }}
          >
            Scroll to discover
          </p>

          <motion.svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="text-[#fff3d6]"
            style={{
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.7))",
              width: "max(14px, 4cqw)",
              height: "max(14px, 4cqw)",
              marginTop: "1cqw",
            }}
            animate={start ? { y: [0, 6, 0] } : { y: 0 }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}