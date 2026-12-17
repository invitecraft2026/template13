import dressImg from "@/assets/dress-code.png";
import { wedding } from "@/config/wedding";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

/**
 * CROP OF THE ILLUSTRATION
 * The image has lots of white space above and below the outfits.
 * ASPECT = width / height of the visible window. Higher number = shorter window
 * (more cropped). If the outfits get cut off, lower it. If there is still empty
 * space, raise it.
 * FOCUS_Y = which part of the image stays visible (50% = middle).
 */
const ASPECT = "10 / 8.5";
const FOCUS_Y = "50%";

export function DressCode() {
  return (
    <section className="relative bg-blossom-flip px-4 py-8 sm:px-6 sm:py-10">
      <div className="relative mx-auto max-w-md text-center">
        <Reveal>
          <SectionHeading eyebrow="What to wear" title="Dress Code" />
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="mx-auto mt-3 flex w-full max-w-[20rem] flex-col items-center sm:max-w-[22rem]"
            style={{ containerType: "inline-size" }}
          >
            {/* Cropped window: hides the empty space above and below the outfits */}
            <div
              className="w-full overflow-hidden"
              style={{ aspectRatio: ASPECT }}
            >
              <img
                src={dressImg}
                alt="Dress code illustration: a gown with a cream and gold sherwani"
                loading="lazy"
                draggable={false}
                className="block h-full w-full select-none object-cover mix-blend-multiply"
                style={{ objectPosition: `50% ${FOCUS_Y}` }}
              />
            </div>

            {/* Small gold divider */}
            <div
              className="flex items-center justify-center"
              style={{ gap: "2cqw", marginTop: "2cqw" }}
            >
              <span
                className="bg-gold/60"
                style={{ width: "8cqw", height: "1px" }}
              />
              <span
                className="rotate-45 bg-gold"
                style={{ width: "1.6cqw", height: "1.6cqw" }}
              />
              <span
                className="bg-gold/60"
                style={{ width: "8cqw", height: "1px" }}
              />
            </div>

            {/* Description */}
            <p
              className="text-balance font-serif italic text-deep/90"
              style={{
                fontSize: "max(12px, 4.3cqw)",
                lineHeight: 1.6,
                marginTop: "3cqw",
                maxWidth: "92%",
              }}
            >
              {wedding.dressCode.description}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}