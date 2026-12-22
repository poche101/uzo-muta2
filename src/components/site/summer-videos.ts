import v1 from "@/assets/summer-2025-video-1.mp4";
import v2 from "@/assets/summer-2025-video-2.mp4";
import v3 from "@/assets/summer-2025-video-3.mp4";
import p1 from "@/assets/summer-2025-video-1-poster.jpg";
import p2 from "@/assets/summer-2025-video-2-poster.jpg";
import p3 from "@/assets/summer-2025-video-3-poster.jpg";

/** The three 2025 Summer clips, shared by the home page, events page and gallery. */
export const summerVideos = [
  { src: v1, poster: p1, title: "2025 Summer", note: "Building together" },
  { src: v2, poster: p2, title: "2025 Summer", note: "Testing the build" },
  { src: v3, poster: p3, title: "2025 Summer", note: "Trying it again" },
] as const;
