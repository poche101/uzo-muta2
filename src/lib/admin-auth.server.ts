import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { getCookie, setCookie } from "@tanstack/react-start/server";

const COOKIE = "um_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function safeEqual(left: string, right: string) {
  return timingSafeEqual(digest(left), digest(right));
}

function sessionSecret() {
  return process.env["ADMIN_SESSION_SECRET"]?.trim() || "";
}

export function adminConfigured() {
  return Boolean(process.env["ADMIN_EMAIL"]?.trim() && process.env["ADMIN_PASSWORD"] && sessionSecret());
}

function sign(payload: string) {
  const secret = sessionSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function readAdminSession() {
  const cookie = getCookie(COOKIE);
  if (!cookie) return false;
  const [version, exp, signature] = cookie.split(".");
  if (version !== "v1" || !exp || !signature) return false;
  const payload = `v1.${exp}`;
  const expected = sign(payload);
  if (!expected || !safeEqual(expected, signature)) return false;
  const expiresAt = Number(exp);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}

export function assertAdmin() {
  if (!readAdminSession()) {
    throw new Error("Please sign in again.");
  }
}

export function credentialsMatch(email: string, password: string) {
  const expectedEmail = process.env["ADMIN_EMAIL"]?.trim() ?? "";
  const expectedPassword = process.env["ADMIN_PASSWORD"] ?? "";
  if (!adminConfigured()) return false;
  return safeEqual(email.trim().toLowerCase(), expectedEmail.toLowerCase()) && safeEqual(password, expectedPassword);
}

export function writeAdminCookie() {
  const exp = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `v1.${exp}`;
  setCookie(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env["NODE_ENV"] === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export function clearAdminCookie() {
  setCookie(COOKIE, "", {
    httpOnly: true,
    secure: process.env["NODE_ENV"] === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
