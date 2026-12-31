import { EmailTemplate } from "@/components/email-template";
import { NextRequest } from "next/server";
import { Resend } from "resend";
import { apiProblem, validateContactPayload } from "@/lib/api-errors";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return apiProblem(400, "MALFORMED_JSON", "Malformed JSON", "The request body could not be parsed as JSON.", "Send a valid JSON object with name, email, and message.");
  }

  const validated = validateContactPayload(payload);
  if (!validated.ok) return validated.problem;
  if (!process.env.RESEND_API_KEY) {
    return apiProblem(503, "EMAIL_SERVICE_UNAVAILABLE", "Contact form unavailable", "The email service is not configured.", "Try again later or use the email address on /contact.");
  }

  const { name, email, message } = validated.data;
  try {

    const { data, error } = await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: [email],
      subject: `New Message from ${name}`,
      react: EmailTemplate({ name: name, message: message }),
    });

    if (error) {
      return apiProblem(502, "EMAIL_DELIVERY_FAILED", "Message could not be sent", "The email provider rejected the request.", "Try again later or use the email address on /contact.");
    }

    return Response.json(data);
  } catch {
    return apiProblem(500, "INTERNAL_ERROR", "Unexpected server error", "The request could not be completed.", "Try again later or use the email address on /contact.");
  }
}

export function GET() {
  const response = apiProblem(405, "METHOD_NOT_ALLOWED", "Method not allowed", "This endpoint accepts POST requests only.", "Send a POST request with a JSON contact payload.");
  response.headers.set("Allow", "POST");
  return response;
}
