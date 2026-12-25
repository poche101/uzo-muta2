import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import "@/components/site/program-parts.css";
import { OfferingCard } from "@/components/site/OfferingCard";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import { InterestCta, RegisterCta } from "@/components/site/RegisterCta";
import { categories, locationLabel, locations, offerings, statusBadge, statusLabel, type Offering, type RegistrationStatus } from "@/lib/programs-data";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule | UzoMuta STEM" },
      { name: "description", content: "See every current and upcoming UzoMuta STEM program in one place. Filter by location, category, grade, season and registration status." },
      { property: "og:title", content: "Schedule | UzoMuta STEM" },
      { property: "og:description", content: "All current and upcoming UzoMuta STEM programs, with registration." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SchedulePage,
});

const statuses: RegistrationStatus[] = ["open", "interest", "waitlist", "coming-soon"];

function ymd(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function covers(o: Offering, day: string) {
  if (!o.startDate) return false;
  return day >= o.startDate && day <= (o.endDate ?? o.startDate);
}

function Calendar({ items }: { items: Offering[] }) {
  const dated = items.filter((o) => o.startDate);
  const first = dated.map((o) => o.startDate!).sort()[0];
  const [cursor, setCursor] = useState(() => {
    const base = first ? new Date(`${first}T12:00:00`) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const startPad = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(startPad).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const label = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="cal">
      <div className="cal__bar">
        <button type="button" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month">‹</button>
        <strong aria-live="polite">{label}</strong>
        <button type="button" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month">›</button>
      </div>
      <div className="cal__grid" role="grid" aria-label={label}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div className="cal__dow" key={d}>{d}</div>
        ))}
        {cells.map((n, i) => {
          if (n === null) return <div className="cal__cell cal__cell--pad" key={`p${i}`} />;
          const key = ymd(new Date(year, month, n));
          const here = dated.filter((o) => covers(o, key));
          return (
            <div className="cal__cell" key={key}>
              <span className="cal__num">{n}</span>
              {here.map((o) => (
                <span className={`cal__event cal__event--${o.status}`} key={o.id} title={`${o.title}, ${locationLabel(o.location)}`}>
                  {o.title}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      {dated.length === 0 ? <p className="cal__empty">No listed program has confirmed dates yet. They appear here as soon as dates are added.</p> : null}
    </div>
  );
}

function SchedulePage() {
  const [view, setView] = useState<"list" | "calendar">("list");
  const [location, setLocation] = useState("all");
  const [category, setCategory] = useState("all");
  const [grade, setGrade] = useState("all");
  const [season, setSeason] = useState("all");
  const [status, setStatus] = useState("all");

  const seasons = useMemo(() => Array.from(new Set(offerings.map((o) => o.season))), []);

  const shown = offerings.filter(
    (o) =>
      (location === "all" || o.location === location) &&
      (category === "all" || o.category === category) &&
      (grade === "all" || o.grades.includes(grade as "K-2" | "3-5")) &&
      (season === "all" || o.season === season) &&
      (status === "all" || o.status === status),
  );
  const undated = shown.filter((o) => !o.startDate);

  return (
    <SiteLayout page="schedule">
      <div className="site-content">
        <PageIntro eyebrow="Schedule" title="All programs in one place." description="Every current and upcoming program, across every location. Filter to find the right fit, then register." />

        <section className="section-block section-block--compact">
          <form className="filters" onSubmit={(e) => e.preventDefault()} aria-label="Filter programs">
            <label>Location
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="all">All locations</option>
                {locations.map((l) => <option key={l.slug} value={l.slug}>{l.name}, {l.region}</option>)}
              </select>
            </label>
            <label>Program category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">All categories</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
              </select>
            </label>
            <label>Grade level
              <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                <option value="all">All grades</option>
                <option value="K-2">Grades K-2</option>
                <option value="3-5">Grades 3-5</option>
              </select>
            </label>
            <label>Season
              <select value={season} onChange={(e) => setSeason(e.target.value)}>
                <option value="all">All seasons</option>
                {seasons.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label>Registration
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">Any status</option>
                {statuses.map((s) => <option key={s} value={s}>{statusBadge[s]}</option>)}
              </select>
            </label>
          </form>

          <div className="gallery-tabs" role="tablist" aria-label="Schedule view">
            <button type="button" role="tab" aria-selected={view === "list"} onClick={() => setView("list")}>List</button>
            <button type="button" role="tab" aria-selected={view === "calendar"} onClick={() => setView("calendar")}>Calendar</button>
          </div>

          <p className="schedule-count" aria-live="polite">{shown.length} {shown.length === 1 ? "program" : "programs"}</p>

          {shown.length === 0 ? (
            <div className="offering offering--empty">
              <h3>No programs match these filters.</h3>
              <p className="offering__desc">Try a different filter, or join the interest list and we will let you know when something opens near you.</p>
              <InterestCta />
            </div>
          ) : view === "list" ? (
            <div className="offerings">
              {shown.map((o) => <OfferingCard key={o.id} offering={o} showCategory />)}
            </div>
          ) : (
            <>
              <Calendar items={shown} />
              {undated.length > 0 ? (
                <div className="cal__undated">
                  <h2>Dates to be announced</h2>
                  <ul>
                    {undated.map((o) => (
                      <li key={o.id}>
                        <span><strong>{o.title}</strong>, {locationLabel(o.location)} ({statusLabel[o.status]})</span>
                        <RegisterCta offering={o} big={false} />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </SiteLayout>
  );
}
