import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";

// 👉 Hero background video + image (the image shows while the video loads)
import heroVideo from "@/assets/hero_vd_bg.mp4";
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
 * TEXT COLORS (light, with tight shadows so they stay readable on the
 * bright palace scene). Change them here if you want a different tone.
 * Tip: set `name` to "#ffe9a8" for a warm gold look.
 */
const COLORS = {
  label: "#fff3d6", // small top line (soft gold-cream)
  title: "#ffffff", // "Wedding Celebration"
  name: "#fffdf7", // the bride and groom names
  join: "#fff8f0", // "together with their families" line
  amp: "#ffd978", // the "&" sign (bright gold)
  parents: "#fff6ec", // parents' lines
};

/** Tight dark shadows hugging each letter (no wide dark patch behind the text) */
const SHADOW_SOFT =
  "0 1px 2px rgba(40,12,22,0.95), 0 0 6px rgba(40,12,22,0.7)";
const SHADOW_BIG =
  "0 1px 3px rgba(40,12,22,0.95), 0 0 10px rgba(40,12,22,0.75)";
const SHADOW_NAME =
  "0 0 2px rgba(40,12,22,1), 0 1px 3px rgba(40,12,22,0.95), 0 0 8px rgba(40,12,22,0.8)";

export function HeroSection({ start }: { start: boolean }) {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Video + everything on it share one box, so positions stay exact */}
      <div
        className="relative mx-auto w-full max-w-[560px]"
        style={{ containerType: "inline-size" }}
      >
        {/* Background video: loops forever, muted, no controls */}
        <video
          src={heroVideo}
          poster={floralBackground}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          aria-hidden="true"
          className="pointer-events-none block w-full select-none object-cover"
          style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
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
              fontSize: "8.2cqw",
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
                color: COLORS.name,
                textShadow: SHADOW_NAME,
                fontSize: "13cqw",
              }}
            >
              {wedding.bride.firstName}
            </h2>

            <p
              className="text-balance mx-auto italic leading-snug"
              style={{
                color: COLORS.parents,
                textShadow: SHADOW_SOFT,
                fontSize: "max(9px, 2.6cqw)",
                fontWeight: 600,
                marginTop: "1.6cqw",
                maxWidth: "44cqw",
              }}
            >
              {wedding.bride.parents}
            </p>

            <span
              className="font-script"
              style={{
                color: COLORS.amp,
                textShadow: SHADOW_SOFT,
                fontSize: "5.6cqw",
                margin: "1.6cqw 0 0.6cqw",
              }}
            >
              &amp;
            </span>

            {/* Groom */}
            <h2
              className="font-script leading-none"
              style={{
                color: COLORS.name,
                textShadow: SHADOW_NAME,
                fontSize: "13cqw",
              }}
            >
              {wedding.groom.firstName}
            </h2>

            <p
              className="text-balance mx-auto italic leading-snug"
              style={{
                color: COLORS.parents,
                textShadow: SHADOW_SOFT,
                fontSize: "max(9px, 2.6cqw)",
                fontWeight: 600,
                marginTop: "1.6cqw",
                maxWidth: "44cqw",
              }}
            >
              {wedding.groom.parents}
            </p>
          </div>
        </motion.div>

        {/* Scroll hint: light text with a soft shadow, readable over the scene */}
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