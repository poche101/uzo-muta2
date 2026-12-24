import { SessionShowcase } from "./SessionShowcase";
import video from "@/assets/fall-2025-after-school.mp4";
import poster from "@/assets/fall-2025-after-school-poster.jpg";
import p1 from "@/assets/fall-2025-as-1.jpg";
import p2 from "@/assets/fall-2025-as-2.jpg";
import p3 from "@/assets/fall-2025-as-3.jpg";
import p4 from "@/assets/fall-2025-as-4.jpg";
import p5 from "@/assets/fall-2025-as-5.jpg";
import p6 from "@/assets/fall-2025-as-6.jpg";
import p7 from "@/assets/fall-2025-as-7.jpg";
import p8 from "@/assets/fall-2025-as-8.jpg";
import p9 from "@/assets/fall-2025-as-9.jpg";
import p10 from "@/assets/fall-2025-as-10.jpg";

const photos = [
  { src: p2, alt: "Learners in lab coats building with balloons and paper at a shared table" },
  { src: p3, alt: "A learner holding a balloon, with her hair lifting toward it" },
  { src: p6, alt: "An instructor talking with learners seated at newspaper-covered tables" },
  { src: p4, alt: "Learners in paper-strip headbands writing on question sheets" },
  { src: p1, alt: "Learners in lab coats moving around the room with balloons while others build at tables" },
  { src: p9, alt: "A learner holding up a drawing made with brown liquid on white paper" },
  { src: p8, alt: "An instructor explaining an idea to learners at their tables" },
  { src: p5, alt: "Two groups of learners writing at tables across the room" },
  { src: p7, alt: "An instructor leading a discussion with learners seated around the room" },
  { src: p10, alt: "Learners' drawings laid out on a table, including one that reads UzoMuta" },
];

export function FallAfterSchool() {
  return (
    <SessionShowcase
      id="fall-2025-after-school"
      eyebrow="2025 Fall After School"
      title="After-school investigations"
      intro="Photos and video from Fall After School: learners in lab coats investigating static electricity with balloons, writing up what they noticed, and discussing why it happened with their instructor."
      videos={[{ src: video, poster, caption: "A session in action: balloons, observations and discussion" }]}
      photos={photos}
    />
  );
}
