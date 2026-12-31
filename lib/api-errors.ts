import { getSiteUrl } from "./site";

export type ApiProblem = {
  type: string;
  title: string;
  status: number;
  code: string;
  detail: string;
  resolution: string;
};

export function apiProblem(
  status: number,
  code: string,
  title: string,
  detail: string,
  resolution: string
): Response {
  const body: ApiProblem = {
    type: `${getSiteUrl()}/docs#${code.toLowerCase().replaceAll("_", "-")}`,
    title,
    status,
    code,
    detail,
    resolution,
  };
  return Response.json(body, {
    status,
    headers: { "Content-Type": "application/problem+json; charset=utf-8" },
  });
}

export function validateContactPayload(value: unknown):
  | { ok: true; data: { name: string; email: string; message: string } }
  | { ok: false; problem: Response } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, problem: apiProblem(400, "INVALID_BODY", "Invalid request body", "Expected a JSON object.", "Send name, email, and message as JSON strings.") };
  }
  const body = value as Record<string, unknown>;
  if (["name", "email", "message"].some((key) => typeof body[key] !== "string" || !(body[key] as string).trim())) {
    return { ok: false, problem: apiProblem(422, "INVALID_FIELDS", "Invalid contact fields", "name, email, and message must be non-empty strings.", "Provide all three fields; email must be a valid email address.") };
  }
  const { name, email, message } = body as { name: string; email: string; message: string };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { ok: false, problem: apiProblem(422, "INVALID_EMAIL", "Invalid email address", "email is not a valid email address.", "Provide an address such as name@example.com.") };
  }
  return { ok: true, data: { name: name.trim(), email: email.trim(), message: message.trim() } };
}
