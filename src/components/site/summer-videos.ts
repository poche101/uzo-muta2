import v1 from "@/assets/summer-2025-video-1.mp4";
import v2 from "@/assets/summer-2025-video-2.mp4";
import v3 from "@/assets/summer-2025-video-3.mp4";
import p1 from "@/assets/summer-2025-video-1-poster.jpg";
import p2 from "@/assets/summer-2025-video-2-poster.jpg";
import p3 from "@/assets/summer-2025-video-3-poster.jpg";

/** The three 2025 Summer clips, shared by the home page, events page and gallery. Review the notes for accuracy. */
export const summerVideos = [
  { src: v1, poster: p1, title: "Biomedical Engineering", note: "Testing an artificial leg design against the challenge" },
  { src: v2, poster: p2, title: "Biomedical Engineering", note: "A hydraulic arm lifts a ball: liquid pressure creates the movement" },
  { src: v3, poster: p3, title: "Biomedical Engineering", note: "Adjusting the hydraulic arm and testing it again" },
] as const;
