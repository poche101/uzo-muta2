import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { assertAdmin, adminConfigured, clearAdminCookie, credentialsMatch, readAdminSession, writeAdminCookie } from "@/lib/admin-auth.server";
import { ensureContentTable, ensureRegistrationLocation, getPool } from "@/lib/db.server";
import { removeUpload, saveUpload } from "@/lib/uploads.server";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200),
});

const postSchema = z.object({
  title: z.string().trim().min(2, "Add a title.").max(160),
  body: z.string().trim().min(2, "Add the content.").max(5000),
  imageType: z.enum(["image/jpeg", "image/png", "image/webp"]).optional(),
  imageBase64: z.string().max(6_000_000).optional(),
});

function dbError(error: unknown): never {
  const message = error instanceof Error ? error.message : "unknown";
  console.error("Admin database request failed", message);
  if (message === "Database is not configured.") {
    throw new Error("MySQL is not set up on this server yet. Add MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE, then restart the app.");
  }
  throw new Error("The database is not available. Check the MySQL settings on the server.");
}

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
  return { signedIn: readAdminSession(), configured: adminConfigured() };
});

export const loginAdmin = createServerFn({ method: "POST" })
  .inputValidator((input) => loginSchema.parse(input))
  .handler(async ({ data }) => {
    if (!adminConfigured()) {
      return { ok: false as const, error: "Admin sign-in is not configured on the server yet." };
    }
    if (!credentialsMatch(data.email, data.password)) {
      return { ok: false as const, error: "Those details do not match." };
    }
    writeAdminCookie();
    return { ok: true as const };
  });

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  clearAdminCookie();
  return { ok: true };
});

export const getAdminOverview = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  try {
    await ensureContentTable();
    const pool = getPool();
    const [registrations] = await pool.query("SELECT COUNT(*) AS total FROM registrations");
    const [inquiries] = await pool.query("SELECT COUNT(*) AS total FROM inquiries");
    const [posts] = await pool.query("SELECT COUNT(*) AS total FROM posts");
    const count = (rows: unknown) => Number((rows as Array<{ total: number }>)[0]?.total ?? 0);
    return {
      registrations: count(registrations),
      inquiries: count(inquiries),
      posts: count(posts),
    };
  } catch (error) {
    dbError(error);
  }
});

export const listRegistrations = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  try {
    await ensureRegistrationLocation();
    const [rows] = await getPool().query(
      `SELECT id, guardian_name, guardian_email, guardian_phone, participant_name, participant_age,
              program, location, preferred_session, notes, DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') AS created_at
       FROM registrations ORDER BY id DESC LIMIT 200`,
    );
    return rows;
  } catch (error) {
    dbError(error);
  }
});

export const listInquiries = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  try {
    const [rows] = await getPool().query(
      `SELECT id, contact_name, contact_email, phone, organization, interest, message,
              preferred_date, child_age, participant_count, activity_preferences,
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') AS created_at
       FROM inquiries ORDER BY id DESC LIMIT 200`,
    );
    return rows;
  } catch (error) {
    dbError(error);
  }
});

export const listPosts = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  try {
    await ensureContentTable();
    const [rows] = await getPool().query(
      `SELECT id, title, body, image_path, DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') AS created_at
       FROM posts ORDER BY id DESC LIMIT 100`,
    );
    return rows;
  } catch (error) {
    dbError(error);
  }
});

export const getPublishedPosts = createServerFn({ method: "GET" }).handler(async () => {
  try {
    await ensureContentTable();
    const [rows] = await getPool().query(
      `SELECT id, title, body, image_path, DATE_FORMAT(created_at, '%Y-%m-%d') AS created_at
       FROM posts ORDER BY id DESC LIMIT 24`,
    );
    return { posts: rows as PublishedPost[] };
  } catch {
    return { posts: [] as PublishedPost[] };
  }
});

export type PublishedPost = {
  id: number;
  title: string;
  body: string;
  image_path: string | null;
  created_at: string;
};

export const createPost = createServerFn({ method: "POST" })
  .inputValidator((input) => postSchema.parse(input))
  .handler(async ({ data }) => {
    assertAdmin();
    try {
      await ensureContentTable();
      let imagePath: string | null = null;
      if (data.imageBase64 && data.imageType) {
        imagePath = await saveUpload(data.imageType, data.imageBase64);
      }
      await getPool().execute("INSERT INTO posts (title, body, image_path) VALUES (?, ?, ?)", [data.title, data.body, imagePath]);
      return { ok: true };
    } catch (error) {
      if (error instanceof Error && /image|JPG|PNG|WebP|4 MB/i.test(error.message)) throw error;
      dbError(error);
    }
  });

export const deletePost = createServerFn({ method: "POST" })
  .inputValidator((input: { id: number }) => z.object({ id: z.number().int().positive() }).parse(input))
  .handler(async ({ data }) => {
    assertAdmin();
    try {
      const [rows] = await getPool().query("SELECT image_path FROM posts WHERE id = ? LIMIT 1", [data.id]);
      const imagePath = (rows as Array<{ image_path: string | null }>)[0]?.image_path ?? null;
      await getPool().execute("DELETE FROM posts WHERE id = ?", [data.id]);
      await removeUpload(imagePath);
      return { ok: true };
    } catch (error) {
      dbError(error);
    }
  });
