# Updating programs, locations, dates, fees and registration links

Edit one file: `src/lib/programs-data.ts`. The Schedule page, the category pages
(After-School, Weekend, Summer Camps, School Vacation, Design Challenge), the location
dropdowns and the home page "Upcoming Programs" section all read from it.

## Add a town, state or country
Add a line to `locations`:
```ts
{ slug: "andover", name: "Andover", region: "MA", country: "USA" },
```
It appears in the navigation dropdowns, the location filters and the Schedule filters.

## Add or change a program
Add an entry to `offerings` (copy the Bedford example). Fields:
- `category`: after-school, weekend, summer-camps, school-vacation or design-challenge
- `location`: the `slug` of a location
- `season`, `grades` (`["K-2"]`, `["3-5"]` or both), `startDate` and `endDate` (`"2027-01-12"`, needed for the calendar), `schedule`, `fee`, `description`
- `status`: `"open"` (Register Now), `"interest"` (Join the Interest List), `"waitlist"` (Join the Waitlist), `"coming-soon"` (Coming Soon)
- `registrationUrl`: a full https:// link for a partner site such as a recreation department. Leave it out to use UzoMuta's own form.

## Winter banner
Edit `winterBanner` in the same file. Set `show: false` to hide it.

## Other text
- Policies: `src/lib/policies.ts`
- Birthday party details and prices: the `partyFacts` block in `src/routes/birthday-parties.tsx`
- Testimonials and social links: `src/lib/site-data.ts`
