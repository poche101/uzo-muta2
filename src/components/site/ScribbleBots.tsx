import { SessionShowcase } from "./SessionShowcase";
import { roboticsVideos } from "./robotics-media";
import { scribbleBotSlides } from "@/lib/site-data";

export function ScribbleBots() {
  return (
    <SessionShowcase
      id="scribble-bots"
      eyebrow="Robotics and Technology"
      title="Scribble bots"
      intro="Children built robots from a cup, a battery, a small motor and markers. When the motor runs, the bot shakes and its marker legs draw. Then they compared the drawings to see how each design changed the path."
      videos={roboticsVideos.map((v) => ({ src: v.src, poster: v.poster, caption: v.note }))}
      photos={scribbleBotSlides.map((s) => ({ src: s.src, alt: s.alt }))}
      alt
    />
  );
}
