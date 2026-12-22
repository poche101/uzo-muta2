import { SessionShowcase } from "./SessionShowcase";
import { summerVideos } from "./summer-videos";
import s13 from "@/assets/summer-2025-s25-13.jpg";
import s07 from "@/assets/summer-2025-s25-07.jpg";
import s01 from "@/assets/summer-2025-s25-01.jpg";
import s11 from "@/assets/summer-2025-s25-11.jpg";
import s09 from "@/assets/summer-2025-s25-09.jpg";
import s03 from "@/assets/summer-2025-s25-03.jpg";
import s05 from "@/assets/summer-2025-s25-05.jpg";
import s12 from "@/assets/summer-2025-s25-12.jpg";
import s14 from "@/assets/summer-2025-s25-14.jpg";
import s08 from "@/assets/summer-2025-s25-08.jpg";
import s04 from "@/assets/summer-2025-s25-04.jpg";
import s06 from "@/assets/summer-2025-s25-06.jpg";
import s02 from "@/assets/summer-2025-s25-02.jpg";
import s10 from "@/assets/summer-2025-s25-10.jpg";

const photos = [
  { src: s13, alt: "Learners and an instructor building at a table beneath a screen showing a build guide" },
  { src: s07, alt: "Learners working together with test tubes, colored liquids and a knee joint model" },
  { src: s01, alt: "An instructor holding up a sample while five learners lean in around a table" },
  { src: s11, alt: "Two learners building a model with craft sticks and syringes" },
  { src: s09, alt: "Two learners building with craft sticks, small blocks and tubing" },
  { src: s03, alt: "Learners standing around a round table with their instructor" },
  { src: s05, alt: "Learners standing in a circle around a table listening to an instructor" },
  { src: s12, alt: "Two learners building with craft sticks while an instructor watches" },
  { src: s14, alt: "An instructor helping learners fill syringes and tubing" },
  { src: s08, alt: "An instructor lifting a craft-stick model while learners work at their tables" },
  { src: s04, alt: "Two smiling learners standing beside the leg model they built from tape and cardboard" },
  { src: s06, alt: "Learners at a table with notebooks, markers and small building pieces" },
  { src: s02, alt: "An instructor writing a math problem on a whiteboard while two learners watch" },
  { src: s10, alt: "A top-down view of craft sticks, a syringe and a knee joint model on a table" },
];

export function SummerShowcase() {
  return (
    <SessionShowcase
      id="summer-2025"
      alt
      eyebrow="2025 Summer"
      title="Craft sticks, syringes and big ideas"
      intro="Photos and video from our 2025 Summer sessions: learners building models from craft sticks and tubing, testing them with syringes, and talking each design through with their instructor."
      videos={summerVideos.map((video) => ({ src: video.src, poster: video.poster, caption: `${video.title} · ${video.note}` }))}
      photos={photos}
    />
  );
}
