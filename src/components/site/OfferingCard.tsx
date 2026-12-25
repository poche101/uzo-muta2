import "./program-parts.css";
import { RegisterCta } from "./RegisterCta";
import { categoryName } from "./RegisterCta";
import { formatDateRange, locationLabel, statusBadge, type Offering } from "@/lib/programs-data";

export function OfferingCard({ offering, showCategory = false }: { offering: Offering; showCategory?: boolean }) {
  return (
    <article className="offering">
      <div className="offering__top">
        <span className={`offering__badge offering__badge--${offering.status}`}>{statusBadge[offering.status]}</span>
        <span className="offering__season">{offering.season}</span>
      </div>
      <h3>{offering.title}</h3>
      {offering.description ? <p className="offering__desc">{offering.description}</p> : null}
      <dl className="offering__facts">
        {showCategory ? (
          <div><dt>Category</dt><dd>{categoryName(offering.category)}</dd></div>
        ) : null}
        <div><dt>Location</dt><dd>{locationLabel(offering.location)}{offering.venue ? `, ${offering.venue}` : ""}</dd></div>
        <div><dt>Grades</dt><dd>{offering.grades.length === 2 ? "K-5 (K-2 and 3-5 models)" : `Grades ${offering.grades[0]}`}</dd></div>
        <div><dt>Dates</dt><dd>{formatDateRange(offering)}</dd></div>
        <div><dt>Class times</dt><dd>{offering.schedule ?? "To be announced"}</dd></div>
        <div><dt>Fee</dt><dd>{offering.fee ?? "To be announced"}</dd></div>
      </dl>
      <RegisterCta offering={offering} />
    </article>
  );
}
