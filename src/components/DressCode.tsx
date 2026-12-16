import frameImg from "@/assets/dress-code-frame.png";
import dressImg from "@/assets/dress-code.png";
import { wedding } from "@/config/wedding";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function DressCode() {
  return (
    <section className="relative bg-blossom-flip px-4 py-8 sm:px-6 sm:py-10">
      <div className="relative mx-auto max-w-md text-center">
        <Reveal>
          <SectionHeading eyebrow="What to wear" title="Dress Code" />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Frame: top half = dress, bottom half = text.
              Text sizes use cqw (1cqw = 1% of this box's width),
              so the text scales together with the frame.
              -mb-3 pulls the section edge closer to the frame, and
              mt-1 keeps the frame close to the heading. */}
          <div
            className="relative mx-auto -mb-3 mt-1 w-full max-w-[20rem] sm:max-w-[22rem]"
            style={{ containerType: "inline-size" }}
          >
            {/* Frame (sets the size of the whole block) */}
            <img
              src={frameImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="block h-auto w-full select-none mix-blend-multiply drop-shadow-[0_10px_18px_color-mix(in_oklab,var(--deep-text)_14%,transparent)]"
            />

            {/* Top half: dress illustration.
                Change top-[31%] to move the dress up or down,
                and w-[84%] to make it bigger or smaller. */}
            <img
              src={dressImg}
              alt="Dress code illustration: a blush and peach gown with a cream and gold sherwani"
              loading="lazy"
              draggable={false}
              className="absolute left-1/2 top-[31%] h-auto w-[84%] -translate-x-1/2 -translate-y-1/2 select-none mix-blend-multiply"
            />

            {/* Bottom half: text inside the frame */}
            <div
              className="absolute flex flex-col items-center justify-start text-center"
              style={{
                left: "14%",
                right: "14%",
                top: "55%",
                bottom: "10%",
              }}
            >
              {/* Small gold divider */}
              <div
                className="flex items-center justify-center"
                style={{ gap: "2cqw" }}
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

              <p
                className="font-serif italic text-deep/90"
                style={{
                  fontSize: "max(10px, 4.3cqw)",
                  lineHeight: 1.6,
                  marginTop: "3.5cqw",
                }}
              >
                {wedding.dressCode.description}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}