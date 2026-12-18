import type { Metadata } from "next";
import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Figure } from "@/EngineDS/Atoms/Figure/Figure";
import { Article } from "@/EngineDS/Organisms/Article/Article";

// TODO: remove robots when this is ready for search engines to list
export const metadata: Metadata = {
  title: "Broadcast: a video layer for the Bolt Design System | CJ White",
  description:
    "How I built Broadcast, a Bolt Design System component with background video and an animated mask, and covered what the design left out.",
  robots: { index: false },
};

const BroadcastCaseStudy = () => {
  return (
    <Article
      eyebrow="Pegasystems, Bolt Design System"
      title="Broadcast: a video layer for the Bolt Design System"
    >
      <p>
        <Anchor href="https://boltdesignsystem.com/pattern-lab/?p=viewall-components-broadcast">
          See it in the Bolt docs
        </Anchor>{" "}
        ·{" "}
        <Anchor href="https://www.pega.com/about">
          See it live on pega.com
        </Anchor>
      </p>

      <h2>The request</h2>
      <p>
        The design for this component was intended for a page celebrating Pega’s
        founder and CEO, Alan Trefler. It needed to ship quickly, so I set my
        other work aside to focus on it.
      </p>

      <h2>Starting small</h2>
      <p>
        Bolt already had a layout component, some basic animations, and an
        example of how we’d handled background videos elsewhere. Rather than
        build the whole design at once, I started with the smallest version that
        worked: a layout with a button that expands the section and plays a
        video.
      </p>
      <Figure
        src="/media/broadcast-play.webp"
        video="/media/broadcast-play.mp4"
        alt="Someone clicks the play button in the “A history of AI innovation” section. The text disappears, the section gets taller and a video plays inside it. They click the close button in the top corner, and the section returns to how it was."
        width={1192}
        height={686}
        caption="In the finished version, pressing play expands the section and starts the video. Closing the video brings the section back."
      />
      <p>
        Broadcast takes its layout options (padding, gutters, alignment and
        full-bleed) straight from the layout component, so they work the same
        way they do everywhere else in Bolt. On top of that, I added two options
        of its own, the video and the mask, and a play button that expands the
        section and starts the video.
      </p>

      <h2>The mask</h2>
      <p>
        The centerpiece of the design is a chess-piece-shaped mask that animates
        as the section scrolls into view. Most of the work there was timing. The
        animation had to play as the section arrived, not before it or after it.
      </p>
      <Figure
        src="/media/broadcast-mask.webp"
        video="/media/broadcast-mask.mp4"
        alt="A blue knight chess piece grows until it fills the section. The title “A history of AI innovation” and its text appear, then the background video fades in and a yellow pause button shows in the corner."
        width={1190}
        height={572}
        caption="The mask opening as the section scrolls into view."
      />

      <h2>What the design didn’t cover</h2>
      <p>
        <strong>A way to stop the background video.</strong> The design had a
        background video that played on its own with no way to stop it. Moving
        content that starts automatically needs a pause control (WCAG 2.2.2,
        Pause, Stop, Hide), so I added one.
      </p>
      <p>
        <strong>Keyboard use.</strong> The play button and the background
        video’s pause control can both be reached with Tab and used with Space,
        so neither depends on a mouse.
      </p>
      <p>
        <strong>Reduced motion.</strong> I added styles for people who have
        asked their device to reduce animation.
      </p>
      <Figure
        src="/media/broadcast-reduced-motion.webp"
        alt="A dark blue section titled “A history of AI innovation”, with a play button, two short paragraphs about Alan Trefler and a yellow pause button in the corner."
        width={1190}
        height={557}
        caption="Broadcast with reduced motion turned on."
      />
      <p>
        <strong>Mobile.</strong> With only a desktop design to go on, I worked
        out how the layout, the mask and the video should behave on small
        screens.
      </p>

      <h2>Where it ended up</h2>
      <p>
        I can’t find the original page online now, but Broadcast is live on
        Pega’s About page, in the “A history of AI innovation” section.
      </p>
    </Article>
  );
};

export default BroadcastCaseStudy;
