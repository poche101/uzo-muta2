import afterSchoolImg from "@/assets/fall-2026-2.jpg";
import summerCampImg from "@/assets/lab-coats-trio.jpg";
import workshopImg from "@/assets/summer-2025-s25-01.jpg";
import scienceImg from "@/assets/lab-pipetting.jpg";
import biomedImg from "@/assets/summer-2025-s25-11.jpg";
import customImg from "@/assets/summer-2025-s25-05.jpg";
import engineeringImg from "@/assets/summer-2025-s25-09.jpg";
import roboticsVideo from "@/assets/robotics-card.mp4";
import roboticsPoster from "@/assets/robotics-card-poster.jpg";
import scribbleGroup from "@/assets/robotics-scribble-group.jpg";
import scribbleTable1 from "@/assets/robotics-scribble-table-1.jpg";
import scribbleTable2 from "@/assets/robotics-scribble-table-2.jpg";
import birthdayImg from "@/assets/summer-2025-s25-04.jpg";

/*
 * PROGRAM DETAILS
 * Fill in any empty value below and it appears on the site automatically.
 * Empty values show "To be announced" so nothing is invented.
 * Set `open: true` and a real `registrationUrl` when registration opens.
 * While `open` is false the button reads "Join Our Interest List".
 */
export type ProgramDetails = {
  grades: string;
  location: string;
  dates: string;
  times: string;
  fees: string;
  open: boolean;
  registrationUrl: string; // internal path like "/register" or a full https:// link
};

export type Program = {
  slug: string;
  name: string;
  kind: "format" | "area" | "other";
  tagline: string;
  summary: string;
  activities: string[];
  outcomes: string[];
  image?: string;
  imagePosition?: string;
  imageAlt?: string;
  /** A short looping video shown instead of the image on cards. */
  video?: { src: string; poster: string };
  /** Photo slides shown wherever this learning area is shown in detail. */
  slides?: { src: string; alt: string; caption: string }[];
  details: ProgramDetails;
};

const baseDetails: ProgramDetails = {
  grades: "Grades K-5 (ages 5-12)",
  location: "",
  dates: "",
  times: "",
  fees: "",
  open: false,
  registrationUrl: "/register",
};

/** Programs are the FORMATS families choose from. Learning areas are what children explore inside them. */
export const programFormats: Program[] = [
  {
    slug: "after-school",
    name: "After-School STEM",
    kind: "format",
    tagline: "Weekly sessions that connect ideas to evidence.",
    summary:
      "A recurring program where children investigate one concept at a time, from why liquids behave the way they do to how a simple circuit works, and apply it to a real challenge.",
    activities: ["Water, density and surface tension investigations", "Building simple circuits and motorized models", "Designing, testing and improving a prototype"],
    outcomes: ["Scientific curiosity and understanding", "Critical thinking", "Confidence and independence"],
    image: afterSchoolImg,
    imagePosition: "center 18%",
    imageAlt: "Children working with cups of water and wooden sticks at an after-school session",
    details: { ...baseDetails },
  },
  {
    slug: "summer-camps",
    name: "STEM Summer Camps",
    kind: "format",
    tagline: "Multi-day missions with a real problem to solve.",
    summary:
      "Longer sessions let children work through a complete project, such as developing an artificial limb or testing a structure, and explain what they learned, how it works and why.",
    activities: ["Biomedical engineering: hydraulic arms and prosthetic limbs", "Chemistry and biology laboratory work in lab coats", "Presenting a finished project and explaining the science behind it"],
    outcomes: ["Problem-solving", "Collaboration and teamwork", "Resilience and perseverance"],
    image: summerCampImg,
    imagePosition: "center 30%",
    imageAlt: "Three children in lab coats and goggles smiling at a summer camp",
    details: { ...baseDetails },
  },
  {
    slug: "workshops",
    name: "Workshops & Special Events",
    kind: "format",
    tagline: "One focused session around one big question.",
    summary:
      "Single sessions for families, schools and community groups, built around a theme and designed so children leave able to explain what they discovered.",
    activities: ["A guided investigation on a single theme", "A hands-on build with a take-home explanation", "Group discussion of what happened and why"],
    outcomes: ["Creativity and innovation", "Application of knowledge to real-world challenges", "Collaboration and teamwork"],
    image: workshopImg,
    imagePosition: "center 30%",
    imageAlt: "An instructor holding up a sample while learners gather around a table to look",
    details: { ...baseDetails },
  },
];

export const scribbleBotSlides = [
  { src: scribbleGroup, alt: "Five children holding up the scribble bots they built", caption: "Scribble bots: each child built a robot from a cup, a battery, a motor and markers." },
  { src: scribbleTable1, alt: "Four children watching scribble bots draw on a long sheet of paper", caption: "The motor shakes the bot, and the marker legs draw as it moves." },
  { src: scribbleTable2, alt: "Scribble bots drawing colorful lines on paper while children watch", caption: "Comparing the drawings to see how each bot's design changed its path." },
];

function robotSlides() {
  return scribbleBotSlides;
}

/** Learning areas appear inside every format. */
export const learningAreas: Program[] = [
  {
    slug: "science",
    name: "Science & Chemistry",
    kind: "area",
    tagline: "Observe, predict, measure, explain.",
    summary:
      "Children use real laboratory tools such as pipettes, graduated cylinders and well plates to see how substances interact and to explain why.",
    activities: ["Chemical reactions between substances", "Density towers and surface tension", "DNA and the biology of living things"],
    outcomes: ["Scientific curiosity and understanding", "Critical thinking"],
    image: scienceImg,
    imagePosition: "center 30%",
    imageAlt: "A girl in a lab coat using a pipette",
    details: { ...baseDetails },
  },
  {
    slug: "engineering",
    name: "Engineering & Design",
    kind: "area",
    tagline: "Design it, test it, find out why it works.",
    summary:
      "Children work like engineers: define the problem, pick materials, build a prototype and improve it using what the test shows.",
    activities: ["Balloon-powered cars and force", "Structures and civil engineering missions", "Choosing materials against design constraints"],
    outcomes: ["Problem-solving", "Creativity and innovation", "Resilience and perseverance"],
    image: engineeringImg,
    imagePosition: "center 62%",
    imageAlt: "Two learners assembling a model from craft sticks, small parts and tubing at a worktable",
    details: { ...baseDetails },
  },
  {
    slug: "biomedical",
    name: "Biomedical Engineering",
    kind: "area",
    tagline: "How the body moves, and how engineers help it.",
    summary:
      "Learners study how the human body moves, then design working models. In the hydraulic arm project, children explore how liquid pressure creates movement by designing and building working hydraulic arm models.",
    activities: ["Hydraulic arm models using craft sticks and syringes", "Artificial leg and knee joint models", "Testing a design against a challenge"],
    outcomes: ["Application of knowledge to real-world challenges", "Problem-solving", "Collaboration and teamwork"],
    image: biomedImg,
    imagePosition: "center 40%",
    imageAlt: "Two learners building a hydraulic arm model with craft sticks and syringes",
    details: { ...baseDetails },
  },
  {
    slug: "robotics",
    name: "Robotics & Technology",
    kind: "area",
    tagline: "Circuits, motors and the logic behind a machine.",
    summary:
      "Children build simple robots from batteries, circuits, switches, motors and mechanical parts, and learn why each part is needed.",
    activities: ["Building electrical circuits", "Constructing simple robots", "Designing motorized creations"],
    outcomes: ["Critical thinking", "Creativity and innovation", "Confidence and independence"],
    video: { src: roboticsVideo, poster: roboticsPoster },
    slides: robotSlides(),
    details: { ...baseDetails },
  },
];

export const otherPrograms: Program[] = [
  {
    slug: "custom-programs",
    name: "Customized STEM Programs",
    kind: "other",
    tagline: "Made for your group.",
    summary: "A starting point for schools, recreation departments and community partners who want a program shaped around their learners.",
    activities: [],
    outcomes: [],
    image: customImg,
    imagePosition: "center 58%",
    imageAlt: "An instructor and a group of learners gathered around a table",
    details: { ...baseDetails },
  },
  {
    slug: "birthday-parties",
    name: "STEM Birthday Parties",
    kind: "other",
    tagline: "A celebration built around discovery.",
    summary: "Bring friends together for a party centered on a guided hands-on project.",
    activities: [],
    outcomes: [],
    image: birthdayImg,
    imagePosition: "center 28%",
    imageAlt: "Two smiling learners standing beside the leg model they built",
    details: { ...baseDetails },
  },
];

export const programs: Program[] = [...programFormats, ...learningAreas, ...otherPrograms];

/** Eight learning outcomes from the UzoMuta STEM curriculum. */
export const learningOutcomes = [
  { title: "Scientific curiosity and understanding", copy: "Asking why, and finding out." },
  { title: "Critical thinking", copy: "Weighing evidence before deciding." },
  { title: "Creativity and innovation", copy: "Finding new ways to solve a problem." },
  { title: "Problem-solving", copy: "Breaking a challenge into testable steps." },
  { title: "Collaboration and teamwork", copy: "Sharing ideas and dividing the work." },
  { title: "Confidence and independence", copy: "Trusting their own thinking." },
  { title: "Resilience and perseverance", copy: "Learning from a failed test and trying again." },
  { title: "Application to real-world challenges", copy: "Using what they know outside the classroom." },
] as const;

/** Home page "Upcoming Programs" section. Edit dates here when they are confirmed. */
export const upcomingPrograms = programFormats.map((p) => ({
  slug: p.slug,
  name: p.name,
  grades: p.details.grades,
  status: p.details.open ? "Registration open" : "Coming soon",
  when: p.details.dates || "Dates to be announced",
  where: p.details.location || "Location to be announced",
  open: p.details.open,
  registrationUrl: p.details.registrationUrl,
}));

export const registrationPrograms = [
  "After-School",
  "Weekend",
  "Summer Camps",
  "School Vacation Programs",
  "Design Challenge",
  "Birthday Party",
  "Other",
] as const;

export const programNames = registrationPrograms;

export const programHighlights = [
  {
    number: "01",
    title: "Start with a question",
    copy: "Every experience begins with something worth exploring.",
  },
  {
    number: "02",
    title: "Make it tangible",
    copy: "Learners use real materials, ideas and teamwork to build an answer.",
  },
  {
    number: "03",
    title: "Keep experimenting",
    copy: "Testing, adjusting and trying again are all part of the discovery.",
  },
] as const;

export const learningNotes = [
  {
    number: "01",
    title: "The engineer’s loop",
    category: "Design thinking",
    excerpt:
      "Imagine, build, test and refine. A simple cycle gives young makers permission to improve an idea instead of expecting a perfect first try.",
  },
  {
    number: "02",
    title: "Make room for a better question",
    category: "Curiosity in practice",
    excerpt:
      "A prediction turns an experiment into an investigation. Ask what might happen, test it safely and talk about what changed.",
  },
  {
    number: "03",
    title: "Small materials, big possibilities",
    category: "Learning at home",
    excerpt:
      "Cardboard, paper and everyday objects can become the start of a design challenge when children have room to imagine and try.",
  },
] as const;

/*
 * Social media buttons shown in the footer and on the Contact page.
 * Only entries with a real `href` are displayed. To add a network, paste its
 * profile address into the matching `href` below.
 */
export type SocialNetwork = "instagram" | "tiktok" | "facebook" | "youtube" | "linkedin" | "x";

export const socialLinks: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/uzomutastemprogram/" },
  { network: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@uzomutastemprogram" },
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/share/19zPW6y7vQ/" },
  { network: "youtube", label: "YouTube", href: "" },
  { network: "linkedin", label: "LinkedIn", href: "" },
  { network: "x", label: "X", href: "" },
];


/*
 * Testimonials shown on the home page ("What families say").
 * The section appears only when at least one entry has `published: true`.
 * Add REAL quotes from parents, teachers or partners, with their permission.
 * `photo` is optional (import an image, or leave it out to show initials).
 * Copy one of the template entries below, replace its text and set published: true.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  photo?: string;
  published: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "My child absolutely loves the sessions at UzoMuta STEM! I love how they make learning fun through practical experiments and activities. It's exciting to see my child come home talking about what they discovered and the things they built. It's truly a wonderful learning experience.",
    name: "Sarah Johnson",
    role: "UzoMuta STEM Parent",
    published: true,
  },
  {
    quote:
      "One thing I really appreciate about UzoMuta STEM is how it encourages children to think for themselves. My child is becoming more curious, asking questions and showing more interest in how things work. I believe experiences like this help prepare children for the future.",
    name: "Michael Thompson",
    role: "UzoMuta STEM Parent",
    published: true,
  },
  {
    quote:
      "UzoMuta STEM offers a refreshing approach to learning. Instead of just reading about science, children get to experiment, make observations and discover things firsthand. My child enjoys every opportunity to participate, and I love seeing that excitement for learning grow.",
    name: "Emily Carter",
    role: "UzoMuta STEM Parent",
    published: true,
  },
  {
    quote:
      "I'm impressed by the creativity and thoughtfulness behind the UzoMuta STEM program. The activities give children room to explore, make mistakes, try again and learn from the experience. It's a great way to develop curiosity, confidence and problem-solving skills.",
    name: "David Williams",
    role: "UzoMuta STEM Parent",
    published: true,
  },
];
