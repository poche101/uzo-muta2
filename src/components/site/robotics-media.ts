import v1 from "@/assets/robotics-scribble-1.mp4";
import v2 from "@/assets/robotics-scribble-2.mp4";
import p1 from "@/assets/robotics-scribble-1-poster.jpg";
import p2 from "@/assets/robotics-scribble-2-poster.jpg";

/** Scribble bot clips. Review the notes for accuracy. */
export const roboticsVideos = [
  { src: v1, poster: p1, title: "Robotics and Technology", note: "Scribble bots drawing on paper as their motors shake the marker legs" },
  { src: v2, poster: p2, title: "Robotics and Technology", note: "Watching the scribble bots draw, then comparing their paths" },
] as const;
