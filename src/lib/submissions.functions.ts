import { createServerFn } from "@tanstack/react-start";

import { ensureRegistrationLocation, getPool } from "@/lib/db.server";
import { inquirySchema, registrationSchema } from "@/lib/submission-schemas";

function nullableText(value: string | undefined) {
  const cleanValue = value?.trim();
  return cleanValue ? cleanValue : null;
}

async function insertRow(sql: string, values: Array<string | number | null>) {
  try {
    await getPool().execute(sql, values);
  } catch (error) {
    console.error("Database write failed", error instanceof Error ? error.message : "unknown");
    throw new Error("We couldn't save your request. Please try again.");
  }
}

export const createInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { ok: true };

    await insertRow(
      `INSERT INTO inquiries (
        contact_name, contact_email, phone, organization, interest, message,
        preferred_date, child_age, participant_count, activity_preferences
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.contactName,
        data.contactEmail,
        nullableText(data.phone),
        nullableText(data.organization),
        data.interest,
        data.message,
        data.preferredDate || null,
        data.childAge ?? null,
        data.participantCount ?? null,
        nullableText(data.activityPreferences),
      ],
    );

    return { ok: true };
  });

export const createRegistration = createServerFn({ method: "POST" })
  .inputValidator((input) => registrationSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { ok: true };

    await ensureRegistrationLocation();
    await insertRow(
      `INSERT INTO registrations (
        guardian_name, guardian_email, guardian_phone, participant_name,
        participant_age, program, location, preferred_session, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.guardianName,
        data.guardianEmail,
        nullableText(data.guardianPhone),
        data.participantName,
        data.participantAge,
        data.program,
        data.location,
        nullableText(data.preferredSession),
        nullableText(data.notes),
      ],
    );

    return { ok: true };
  });
