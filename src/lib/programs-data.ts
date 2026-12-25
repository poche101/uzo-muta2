/*
 * ============================================================================
 *  PROGRAMS, LOCATIONS AND REGISTRATION: THE ONE FILE TO EDIT
 * ============================================================================
 *  Everything on the Schedule page, the category pages (After-School, Weekend,
 *  Summer Camps, School Vacation, Design Challenge), the location dropdowns and
 *  the home page "Upcoming Programs" section is built from this file.
 *
 *  ADD A TOWN / STATE / COUNTRY  -> add one entry to `locations`.
 *  ADD A PROGRAM                  -> add one entry to `offerings`.
 *  UPDATE DATES, FEES, LINKS      -> edit the entry. Every page updates.
 *
 *  Registration `status` decides the button:
 *    "open"         -> "Register Now"
 *    "interest"     -> "Join the Interest List"
 *    "waitlist"     -> "Join the Waitlist"
 *    "coming-soon"  -> "Coming Soon" (button is switched off)
 *  `registrationUrl`: a full https:// link (a partner site, opens in a new tab),
 *  or leave it empty to use UzoMuta's own registration form.
 * ============================================================================
 */

export type Location = {
  slug: string;
  name: string;
  region: string; // state or province
  country: string;
};

export const locations: Location[] = [
  { slug: "bedford", name: "Bedford", region: "MA", country: "USA" },
  { slug: "burlington", name: "Burlington", region: "MA", country: "USA" },
  { slug: "lexington", name: "Lexington", region: "MA", country: "USA" },
  { slug: "woburn", name: "Woburn", region: "MA", country: "USA" },
];

export type CategorySlug = "after-school" | "weekend" | "summer-camps" | "school-vacation" | "design-challenge";

export type Category = {
  slug: CategorySlug;
  path: "/after-school" | "/weekend" | "/summer-camps" | "/school-vacation" | "/design-challenge";
  label: string; // used in the navigation and on cards
  title: string; // page heading
  intro: string;
  /** Show a location dropdown for this category in the navigation. */
  hasLocations: boolean;
};

export const categories: Category[] = [
  {
    slug: "after-school",
    path: "/after-school",
    label: "After-School",
    title: "After-school STEM programs",
    intro: "Weekly sessions during the school year. Each week, children investigate one idea, test it and explain why it works.",
    hasLocations: true,
  },
  {
    slug: "weekend",
    path: "/weekend",
    label: "Weekend",
    title: "Weekend STEM programs",
    intro: "Focused weekend workshops where children work through one question or project from start to finish.",
    hasLocations: true,
  },
  {
    slug: "summer-camps",
    path: "/summer-camps",
    label: "Summer Camps",
    title: "STEM summer camps",
    intro: "Multi-day camps built around a real-world project, such as engineering a working model arm or testing a structure.",
    hasLocations: true,
  },
  {
    slug: "school-vacation",
    path: "/school-vacation",
    label: "School Vacation Programs",
    title: "School vacation programs",
    intro: "Short programs for February and April school breaks, so children can learn through the week off.",
    hasLocations: true,
  },
  {
    slug: "design-challenge",
    path: "/design-challenge",
    label: "Design Challenge",
    title: "UzoMuta Design Challenges",
    intro: "Real-world scientific and engineering challenges where children design, test and improve a solution.",
    hasLocations: false,
  },
];

export type RegistrationStatus = "open" | "interest" | "waitlist" | "coming-soon";

export type GradeBand = "K-2" | "3-5";

export type Offering = {
  id: string; // unique, lowercase, no spaces
  title: string;
  category: CategorySlug;
  location: string; // a `slug` from `locations`
  season: string; // for example "Winter 2027"
  grades: GradeBand[]; // ["K-2"], ["3-5"] or both
  startDate?: string; // "YYYY-MM-DD". Needed for the calendar view.
  endDate?: string; // "YYYY-MM-DD". Optional.
  schedule?: string; // for example "Tuesdays, 4:00-5:15 pm"
  venue?: string;
  fee?: string; // for example "$180"
  description?: string;
  status: RegistrationStatus;
  registrationUrl?: string; // leave empty to use UzoMuta's own registration form
};

export const BEDFORD_WINTER_2027_URL =
  "https://anc.apm.activecommunities.com/bedfordma/activity/search?onlineSiteId=0&activity_select_param=2&activity_keyword=Stem&viewMode=list";

export const offerings: Offering[] = [
  {
    // Registration is handled by Bedford Parks & Recreation on ActiveCommunities.
    // Add startDate/endDate, schedule, fee and grades here when confirmed.
    id: "bedford-winter-2027",
    title: "STEM Program, Winter 2027",
    category: "after-school", // change to "weekend" etc. if this program is not after-school
    location: "bedford",
    season: "Winter 2027",
    grades: ["K-2", "3-5"],
    description: "Register through the Bedford recreation registration site. Search results show current STEM listings, with dates, times and fees.",
    status: "open",
    registrationUrl: BEDFORD_WINTER_2027_URL,
  },
];

/** The announcement banner shown at the top of every page. Set `show` to false to hide it. */
export const winterBanner = {
  show: true,
  text: "Winter 2027 registration is open in Bedford.",
  linkLabel: "Register Now",
  url: BEDFORD_WINTER_2027_URL,
};

/* ----------------------------- helper functions ---------------------------- */

export const statusLabel: Record<RegistrationStatus, string> = {
  open: "Register Now",
  interest: "Join the Interest List",
  waitlist: "Join the Waitlist",
  "coming-soon": "Coming Soon",
};

export const statusBadge: Record<RegistrationStatus, string> = {
  open: "Registration open",
  interest: "Interest list",
  waitlist: "Waitlist",
  "coming-soon": "Coming soon",
};

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function locationLabel(slug: string) {
  const l = getLocation(slug);
  if (!l) return slug;
  return `${l.name}, ${l.region}`;
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function isExternal(url?: string) {
  return !!url && /^https?:\/\//.test(url);
}

/** Link target for an offering's button. External links open the partner site; others open our form. */
export function registrationTarget(o: Pick<Offering, "registrationUrl" | "category" | "location" | "title">) {
  if (isExternal(o.registrationUrl)) return { external: true as const, href: o.registrationUrl! };
  return {
    external: false as const,
    search: { category: o.category, location: o.location, program: o.title },
  };
}

export function formatDateRange(o: Offering) {
  const fmt = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  if (o.startDate && o.endDate) return `${fmt(o.startDate)} to ${fmt(o.endDate)}`;
  if (o.startDate) return `Starts ${fmt(o.startDate)}`;
  return "Dates to be announced";
}
