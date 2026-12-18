"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { SITE } from "@/lib/site";

export type FormState = {
  ok?: boolean;
  error?: string;
  errors?: Record<string, string[] | undefined>;
  /** What was typed, so a failed submit does not empty the form. */
  values?: Record<string, string>;
};

const text = (max: number) =>
  z.string().trim().max(max, "Please keep this shorter.");
const email = z
  .string()
  .trim()
  .max(200)
  .pipe(z.email("Enter an email address like name@firm.nl."));
const name = text(120).min(1, "Enter your name.");

const contactSchema = z.object({
  topic: text(60),
  name,
  email,
  firm: text(160),
  message: text(5000).min(1, "Write your question."),
});
const scanSchema = z.object({
  name,
  email,
  firm: text(160).min(1, "Enter the name of your firm."),
  size: z.enum(
    ["1 to 4", "5 to 19", "20 to 49", "50 or more"],
    "Choose a size.",
  ),
  task: text(2000),
});
const newsletterSchema = z.object({ email });

function read<T extends z.ZodRawShape>(schema: z.ZodObject<T>, form: FormData) {
  const values = Object.fromEntries(
    Object.keys(schema.shape).map((k) => [k, String(form.get(k) ?? "")]),
  );
  return { values, result: schema.safeParse(values) };
}
/** Hidden field that people leave empty and most bots fill in. */
const isBot = (form: FormData) => Boolean(form.get("website"));

async function sendMail(
  subject: string,
  replyTo: string,
  lines: Record<string, string>,
) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY is not set, the form cannot send.");
    return false;
  }
  const { error } = await new Resend(key).emails.send({
    from:
      process.env.RESEND_FROM ??
      "Assembly Engine website <website@assembly-engine.com>",
    to: process.env.FORM_TO ?? SITE.email,
    replyTo,
    subject,
    text: Object.entries(lines)
      .map(([k, v]) => `${k}: ${v || "(empty)"}`)
      .join("\n\n"),
  });
  if (error)
    console.error("Resend refused the message:", error.name, error.message);
  return !error;
}

const oneLine = (s: string) => s.replace(/\s+/g, " ");
const failed = `This did not send. Please email ${SITE.email} instead.`;

export async function sendContact(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  if (isBot(form)) return { ok: true };
  const { values, result } = read(contactSchema, form);
  if (!result.success)
    return { values, errors: z.flattenError(result.error).fieldErrors };
  const d = result.data;
  const sent = await sendMail(
    oneLine(`Question from ${d.name}: ${d.topic}`),
    d.email,
    {
      Topic: d.topic,
      Name: d.name,
      Email: d.email,
      Firm: d.firm,
      Question: d.message,
    },
  );
  return sent ? { ok: true } : { values, error: failed };
}

export async function requestScan(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  if (isBot(form)) return { ok: true };
  const { values, result } = read(scanSchema, form);
  if (!result.success)
    return { values, errors: z.flattenError(result.error).fieldErrors };
  const d = result.data;
  const sent = await sendMail(
    oneLine(`Scan request from ${d.name}, ${d.firm}`),
    d.email,
    {
      Name: d.name,
      Email: d.email,
      Firm: d.firm,
      "People at the firm": d.size,
      "Costs the most time": d.task,
    },
  );
  return sent ? { ok: true, values } : { values, error: failed };
}

export async function subscribe(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  if (isBot(form)) return { ok: true };
  const { values, result } = read(newsletterSchema, form);
  if (!result.success)
    return { values, errors: z.flattenError(result.error).fieldErrors };
  const key = process.env.LAPOSTA_API_KEY;
  const list = process.env.LAPOSTA_LIST_ID;
  const error = `Subscribing did not work. Email ${SITE.email} and we will add you.`;
  if (!key || !list) {
    console.error(
      "LAPOSTA_API_KEY or LAPOSTA_LIST_ID is not set, the newsletter form cannot subscribe.",
    );
    return { values, error };
  }
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ??
    "127.0.0.1";
  try {
    const res = await fetch("https://api.laposta.nl/v2/member", {
      method: "POST",
      headers: { Authorization: `Basic ${btoa(`${key}:`)}` },
      body: new URLSearchParams({
        list_id: list,
        ip,
        email: result.data.email,
        source_url: SITE.url,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { ok: true };
    const body = await res.json().catch(() => null);
    // 204: the address is already on the list. Same answer, so nobody can probe who subscribed.
    if (body?.error?.code === 204) return { ok: true };
    console.error(
      "Laposta refused the address:",
      res.status,
      body?.error?.code,
    );
  } catch (e) {
    console.error("Laposta could not be reached:", e);
  }
  return { values, error };
}
