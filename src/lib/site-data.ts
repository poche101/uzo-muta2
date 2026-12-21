import waterGroup from "@/assets/fall-2026-2.jpg";
import waterPair from "@/assets/fall-2026-1.jpg";
import waterCompare from "@/assets/fall-2026-4.jpg";
import eggTest from "@/assets/session-eggs.jpg";
import fallRoom from "@/assets/fall-2025-3.jpg";
import summerRoom from "@/assets/summer-2025-2.jpg";

export const programs = [
  {
    slug: "after-school",
    name: "After-School STEM",
    category: "Where curious kids build big.",
    summary:
      "After the bell, Uzo Muta STEM turns learning into play. Kids ages 5-12 experiment, build, and problem-solve in small, supportive groups, and they build confidence along the way.",
    image: waterGroup,
    imageAlt: "Children working with cups of water and wooden sticks",
  },
  {
    slug: "summer-camps",
    name: "STEM Summer Camps",
    category: "Dream it. Build it. Blast off!",
    summary:
      "Uzo Muta STEM Summer Camp turns curious kids ages 5-12 into inventors, engineers, and explorers. Every day brings hands-on experiments, building challenges, and team projects, so kids go home with new skills, new friends, and big ideas.",
    image: summerRoom,
    imageAlt: "Learners seated at tables during a summer session, with name cards in front of them",
  },
  {
    slug: "workshops",
    name: "Workshops & Special Events",
    category: "A day to discover",
    summary:
      "Focused, project-based sessions shaped around a shared question, theme or special occasion.",
    image: fallRoom,
    imageAlt: "Learners and an instructor gathered in the room for a session",
  },
  {
    slug: "engineering",
    name: "Engineering & Design",
    category: "Imagine · make · improve",
    summary:
      "Turn a first idea into a model, test what works and learn from every new attempt.",
    image: waterPair,
    imageAlt: "Two learners at a table of water cups, with an adult nearby",
  },
  {
    slug: "science",
    name: "Science Experiments",
    category: "Look a little closer",
    summary:
      "Observe, predict, experiment and make sense of the surprising things happening around us.",
    image: eggTest,
    imageAlt: "Cups of water holding eggs during a hands-on test",
  },
  {
    slug: "technology",
    name: "Technology & Innovation",
    category: "Create what comes next",
    summary:
      "Explore coding ideas, robotics and digital creativity through approachable projects.",
    image: waterCompare,
    imageAlt: "Two boys comparing cups of water and holding wooden sticks",
  },
  {
    slug: "custom-programs",
    name: "Customized STEM Programs",
    category: "Made for your group",
    summary:
      "A collaborative starting point for schools, recreation departments and community partners.",
    image: fallRoom,
    imageAlt: "Learners gathered in the room for an after-school session",
  },
  {
    slug: "birthday-parties",
    name: "STEM Birthday Parties",
    category: "A celebration with a spark",
    summary:
      "Bring friends together for a celebration centered on hands-on projects and discovery.",
    image: waterGroup,
    imageAlt: "Children gathered around a table for a hands-on activity",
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