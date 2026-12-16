import { wedding } from "@/config/wedding";

// 👉 Save the frame image here (or change this path)
import frameImg from "@/assets/invitation_frame.png";

import { Reveal } from "./Reveal";

export function InvitationMessage() {
  return (
    <section className="bg-blossom px-4 py-8 sm:px-6 sm:py-10">
      <Reveal>
        {/* Frame with the text inside it.
            Text sizes use cqw (1cqw = 1% of this box's width), so the
            text scales together with the frame on every screen.
            -my-3 cancels the small transparent margin of the frame image. */}
        <div
          className="relative mx-auto -my-3 w-full max-w-[20rem] sm:max-w-[22rem]"
          style={{ containerType: "inline-size" }}
        >
          {/* Frame (sets the size of the whole block).
              mix-blend-multiply makes the white background disappear
              into the page color. */}
          <img
            src={frameImg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block h-auto w-full select-none mix-blend-multiply drop-shadow-[0_10px_18px_color-mix(in_oklab,var(--deep-text)_14%,transparent)]"
          />

          {/* Text area inside the frame */}
          <div
            className="absolute flex flex-col items-center justify-center text-center"
            style={{
              left: "13%",
              right: "13%",
              top: "11%",
              bottom: "11%",
              gap: "5cqw",
            }}
          >
            {/* Heading */}
            <h3
              className="text-deep"
              style={{
                fontSize: "max(18px, 6.4cqw)",
                lineHeight: 1.15,
                maxWidth: "11em",
              }}
            >
              {wedding.welcomeLine}
            </h3>

            {/* Names only (no parents) */}
            <p
              className="font-script flex flex-wrap items-baseline justify-center text-deep"
              style={{
                fontSize: "max(28px, 10.5cqw)",
                lineHeight: 1.1,
                columnGap: "3cqw",
              }}
            >
              <span>{wedding.bride.firstName}</span>
              <span
                className="text-gold"
                style={{ fontSize: "max(20px, 7cqw)" }}
              >
                &amp;
              </span>
              <span>{wedding.groom.firstName}</span>
            </p>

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

            {/* Invitation message */}
            <p
              className="text-deep/90"
              style={{
                fontSize: "max(11px, 3.9cqw)",
                lineHeight: 1.75,
              }}
            >
              {wedding.invitationMessage}
            </p>

            {/* Quote (delete this block if you want it even simpler) */}
            <p
              className="font-script italic text-gold"
              style={{
                fontSize: "max(15px, 5.2cqw)",
                lineHeight: 1.45,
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