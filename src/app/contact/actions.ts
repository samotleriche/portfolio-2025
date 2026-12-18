"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getSql } from "@/lib/db";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HOUR_LIMIT = 5;
const MIN_FILL_MS = 2000;

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function clientAddress(headerStore: Headers) {
  const forwarded = headerStore.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || headerStore.get("x-real-ip") || "local";
}

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (field(formData, "company")) {
    return {
      status: "success",
      message: "Message received. I’ll write back.",
    };
  }

  const opened = Number(field(formData, "opened"));
  if (!Number.isFinite(opened) || Date.now() - opened < MIN_FILL_MS) {
    return {
      status: "error",
      message: "Please wait a moment, then send it again.",
    };
  }

  const name = field(formData, "name");
  const email = field(formData, "email");
  const message = field(formData, "message");

  if (name.length < 1 || name.length > 80) {
    return { status: "error", message: "Add your name." };
  }
  if (!EMAIL.test(email) || email.length > 160) {
    return { status: "error", message: "Add a valid email address." };
  }
  if (message.length < 8 || message.length > 4000) {
    return {
      status: "error",
      message: "Write a short note, at least a sentence.",
    };
  }

  const headerStore = await headers();
  const ipHash = createHash("sha256")
    .update(`portfolio-contact:${clientAddress(headerStore)}`)
    .digest("hex");

  try {
    const sql = getSql();
    const recent = (await sql`
      SELECT count(*)::int AS count
      FROM contact_requests
      WHERE ip_hash = ${ipHash}
        AND created_at > now() - interval '1 hour'
    `) as { count: number }[];
    const count = Number(recent[0]?.count ?? 0);
    if (count >= HOUR_LIMIT) {
      return {
        status: "error",
        message: "Too many notes from this connection. Try again later.",
      };
    }

    await sql`
      INSERT INTO contact_requests (name, email, message, ip_hash)
      VALUES (${name}, ${email}, ${message}, ${ipHash})
    `;
  } catch {
    return {
      status: "error",
      message: "The note didn’t save. Try again in a moment.",
    };
  }

  return {
    status: "success",
    message: "Message received. I’ll write back.",
  };
}
