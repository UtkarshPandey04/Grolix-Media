import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const from = process.env.RESEND_FROM || process.env.EMAIL_FROM || "Grolix Media <no-reply@grolixmedia.com>";

  try {
    const resp = await resend.emails.send({
      from,
      to,
      subject,
      html,
      text: text || undefined,
    });

    const typed = resp as unknown as { data?: { id?: string } | null; error?: { message?: string; statusCode?: number } | null };
    if (typed?.error) {
      throw new Error(
        `Resend request failed${typed.error.statusCode ? ` (${typed.error.statusCode})` : ""}: ${typed.error.message || "Unknown error"}`
      );
    }

    const messageId = typed?.data?.id ?? null;
    console.log(`[RESEND] Email sent to ${to}`, resp);
    return { success: true, id: messageId };
  } catch (err) {
    console.error(`[RESEND ERROR] Failed to send to ${to}:`, err);
    throw err;
  }
}
