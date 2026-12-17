import { wedding } from "@/config/wedding";

// 👉 Save the frame image here (or change this path)
import frameImg from "@/assets/invitation_frame.png";

import { Reveal } from "./Reveal";

/**
 * TEXT AREA INSIDE THE FRAME (% of the frame image)
 * This is the open space inside the flowers. If text touches the flowers,
 * increase LEFT / RIGHT / TOP / BOTTOM. If there is too much empty space,
 * decrease them.
 */
const AREA = {
  left: 22,
  right: 22,
  top: 21, // larger because the arch curves in at the top
  bottom: 15,
};

export function InvitationMessage() {
  return (
    <section className="bg-blossom px-4 py-8 sm:px-6 sm:py-10">
      <Reveal>
        <div
          className="relative mx-auto -my-3 w-full max-w-[22rem] sm:max-w-[26rem]"
          style={{ containerType: "inline-size" }}
        >
          {/* Frame (sets the size of the whole block) */}
          <img
            src={frameImg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block h-auto w-full select-none mix-blend-multiply drop-shadow-[0_10px_18px_color-mix(in_oklab,var(--deep-text)_14%,transparent)]"
          />

          {/* Text area: sits only in the open space inside the flowers */}
          <div
            className="absolute flex flex-col items-center justify-center text-center"
            style={{
              left: `${AREA.left}%`,
              right: `${AREA.right}%`,
              top: `${AREA.top}%`,
              bottom: `${AREA.bottom}%`,
              gap: "3.2cqw",
            }}
          >
            {/* Heading */}
            <h3
              className="text-deep"
              style={{
                fontSize: "max(13px, 4.6cqw)",
                lineHeight: 1.2,
                maxWidth: "12em",
              }}
            >
              {wedding.welcomeLine}
            </h3>

            {/* Names only */}
            <p
              className="font-script flex flex-wrap items-baseline justify-center text-deep"
              style={{
                fontSize: "max(22px, 8.6cqw)",
                lineHeight: 1.1,
                columnGap: "2cqw",
              }}
            >
              <span>{wedding.bride.firstName}</span>
              <span
                className="text-gold"
                style={{ fontSize: "max(16px, 5.6cqw)" }}
              >
                &amp;
              </span>
              <span>{wedding.groom.firstName}</span>
            </p>

            {/* Small gold divider */}
            <div
              className="flex items-center justify-center"
              style={{ gap: "1.6cqw" }}
            >
              <span
                className="bg-gold/60"
                style={{ width: "6cqw", height: "1px" }}
              />
              <span
                className="rotate-45 bg-gold"
                style={{ width: "1.4cqw", height: "1.4cqw" }}
              />
              <span
                className="bg-gold/60"
                style={{ width: "6cqw", height: "1px" }}
              />
            </div>

            {/* Invitation message */}
            <p
              className="text-balance text-deep/90"
              style={{
                fontSize: "max(9.5px, 3.15cqw)",
                lineHeight: 1.6,
              }}
            >
              {wedding.invitationMessage}
            </p>

            {/* Quote */}
            <p
              className="font-script italic text-gold"
              style={{
                fontSize: "max(12px, 4.2cqw)",
                lineHeight: 1.35,
              }}
            >
              {wedding.quote}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}