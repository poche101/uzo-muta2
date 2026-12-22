import waterGroup from "@/assets/fall-2026-2.jpg";
import workshopImg from "@/assets/summer-2025-s25-01.jpg";
import engineeringImg from "@/assets/summer-2025-s25-11.jpg";
import scienceImg from "@/assets/summer-2025-s25-07.jpg";
import technologyImg from "@/assets/summer-2025-s25-13.jpg";
import customImg from "@/assets/summer-2025-s25-05.jpg";
import birthdayImg from "@/assets/summer-2025-s25-04.jpg";
import summerRoom from "@/assets/summer-2025-2.jpg";

export const programs = [
  {
    slug: "after-school",
    name: "After-School STEM",
    category: "Where curious kids build big.",
    summary:
      "After the bell, Uzo Muta STEM turns learning into play. Kids ages 5-12 experiment, build, and problem-solve in small, supportive groups, and they build confidence along the way.",
    image: waterGroup,
    imagePosition: "center 18%",
    imageAlt: "Children working with cups of water and wooden sticks",
  },
  {
    slug: "summer-camps",
    name: "STEM Summer Camps",
    category: "Dream it. Build it. Blast off!",
    summary:
      "Uzo Muta STEM Summer Camp turns curious kids ages 5-12 into inventors, engineers, and explorers. Every day brings hands-on experiments, building challenges, and team projects, so kids go home with new skills, new friends, and big ideas.",
    image: summerRoom,
    imagePosition: "center 40%",
    imageAlt: "Learners seated at tables during a summer session, with name cards in front of them",
  },
  {
    slug: "workshops",
    name: "Workshops & Special Events",
    category: "A day to discover",
    summary:
      "Focused, project-based sessions shaped around a shared question, theme or special occasion.",
    image: workshopImg,
    imagePosition: "center 30%",
    imageAlt: "An instructor holding up a sample while learners gather around a table to look",
  },
  {
    slug: "engineering",
    name: "Engineering & Design",
    category: "Imagine · make · improve",
    summary:
      "Turn a first idea into a model, test what works and learn from every new attempt.",
    image: engineeringImg,
    imagePosition: "center 40%",
    imageAlt: "Two learners building a model with wooden craft sticks and small blocks",
  },
  {
    slug: "science",
    name: "Science Experiments",
    category: "Look a little closer",
    summary:
      "Observe, predict, experiment and make sense of the surprising things happening around us.",
    image: scienceImg,
    imagePosition: "center 55%",
    imageAlt: "Learners working together with test tubes, colored liquids and a knee joint model",
  },
  {
    slug: "technology",
    name: "Technology & Innovation",
    category: "Create what comes next",
    summary:
      "Explore coding ideas, robotics and digital creativity through approachable projects.",
    image: technologyImg,
    imagePosition: "center 45%",
    imageAlt: "Learners and an instructor building at a table beneath a screen showing a build guide",
  },
  {
    slug: "custom-programs",
    name: "Customized STEM Programs",
    category: "Made for your group",
    summary:
      "A collaborative starting point for schools, recreation departments and community partners.",
    image: customImg,
    imagePosition: "center 58%",
    imageAlt: "An instructor and a group of learners gathered around a table",
  },
  {
    slug: "birthday-parties",
    name: "STEM Birthday Parties",
    category: "A celebration with a spark",
    summary:
      "Bring friends together for a celebration centered on hands-on projects and discovery.",
    image: birthdayImg,
    imagePosition: "center 28%",
    imageAlt: "Two smiling learners standing beside the leg model they built",
  },
] as const;

export const registrationPrograms = [
  "After school",
  "Summer",
  "Feb/April break",
  "Weekend events",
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
export type SocialNetwork = "instagram" | "facebook" | "youtube" | "linkedin" | "x";

export const socialLinks: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/uzomutastemprogram" },
  { network: "facebook", label: "Facebook", href: "" },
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
      "My child absolutely loves the sessions at Uzo Muta STEM! I love how they make learning fun through practical experiments and activities. It's exciting to see my child come home talking about what they discovered and the things they built. It's truly a wonderful learning experience.",
    name: "Sarah Johnson",
    role: "Uzo Muta STEM family",
    published: true,
  },
  {
    quote:
      "One thing I really appreciate about Uzo Muta STEM is how it encourages children to think for themselves. My child is becoming more curious, asking questions and showing more interest in how things work. I believe experiences like this help prepare children for the future.",
    name: "Michael Thompson",
    role: "Uzo Muta STEM family",
    published: true,
  },
  {
    quote:
      "Uzo Muta STEM offers a refreshing approach to learning. Instead of just reading about science, children get to experiment, make observations and discover things firsthand. My child enjoys every opportunity to participate, and I love seeing that excitement for learning grow.",
    name: "Emily Carter",
    role: "Uzo Muta STEM family",
    published: true,
  },
  {
    quote:
      "I'm impressed by the creativity and thoughtfulness behind the Uzo Muta STEM program. The activities give children room to explore, make mistakes, try again and learn from the experience. It's a great way to develop curiosity, confidence and problem-solving skills.",
    name: "David Williams",
    role: "Uzo Muta STEM family",
    published: true,
  },
];
