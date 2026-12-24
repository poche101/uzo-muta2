import { SessionShowcase } from "./SessionShowcase";
import { summerVideos } from "./summer-videos";
import s07 from "@/assets/summer-2025-s25-07.jpg";
import s11 from "@/assets/summer-2025-s25-11.jpg";
import s09 from "@/assets/summer-2025-s25-09.jpg";
import pixel from "@/assets/lab-pixel-art.jpg";
import certA from "@/assets/cert-dna-detective.jpg";
import certB from "@/assets/cert-stem-storyteller.jpg";
import s12 from "@/assets/summer-2025-s25-12.jpg";
import s08 from "@/assets/summer-2025-s25-08.jpg";
import s06 from "@/assets/summer-2025-s25-06.jpg";
import s02 from "@/assets/summer-2025-s25-02.jpg";
import s10 from "@/assets/summer-2025-s25-10.jpg";

const photos = [
  { src: s11, alt: "Two learners building a hydraulic arm model with craft sticks and syringes" },
  { src: s09, alt: "Two learners connecting craft sticks, small blocks and tubing" },
  { src: s12, alt: "Two learners building with craft sticks while an instructor watches" },
  { src: s08, alt: "An instructor lifting a craft-stick model while learners work at their tables" },
  { src: s10, alt: "A top-down view of craft sticks, a syringe and a knee joint model on a table" },
  { src: s07, alt: "Learners with test tubes, colored liquids and a knee joint model" },
  { src: s06, alt: "Learners at a table with notebooks, markers and small building pieces" },
  { src: s02, alt: "An instructor writing a math problem on a whiteboard while two learners watch" },
  { src: pixel, alt: "A smiley face made of colored liquid on a laboratory well plate" },
  { src: certA, alt: "A DNA Detective certificate" },
  { src: certB, alt: "A STEM Storyteller certificate" },
];

export function SummerShowcase() {
  return (
    <SessionShowcase
      id="summer-2025"
      alt
      eyebrow="2025 Summer"
      title="Biomedical engineering in action"
      intro="Photos and video from 2025 Summer. Children studied how the body moves, then designed hydraulic arm models and artificial limbs, using liquid pressure in syringes and tubing to create movement, and tested their designs against a challenge."
      videos={summerVideos.map((video) => ({ src: video.src, poster: video.poster, caption: video.note }))}
      photos={photos}
    />
  );
}
