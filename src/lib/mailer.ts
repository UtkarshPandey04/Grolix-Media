const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

type SendEmailOptions = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  templateId?: string;
  toName?: string;
  emailBody?: string;
  extraParams?: Record<string, string>;
};

function requireEmailJsConfig() {
  const serviceId = process.env.EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !publicKey) {
    throw new Error(
      "EmailJS is not configured. Set EMAILJS_SERVICE_ID / NEXT_PUBLIC_EMAILJS_SERVICE_ID and EMAILJS_PUBLIC_KEY / NEXT_PUBLIC_EMAILJS_PUBLIC_KEY."
    );
  }

  return { serviceId, publicKey };
}

async function sendViaSmtp({
  to,
  subject,
  html,
  text,
}: Pick<SendEmailOptions, "to" | "subject" | "html" | "text">) {
  const host = process.env.EMAIL_HOST;
  const port = Number(process.env.EMAIL_PORT || 465);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const from = process.env.EMAIL_FROM || (user ? `Grolix Media <${user}>` : "Grolix Media <no-reply@grolixmedia.com>");

  if (!host || !user || !pass) {
    throw new Error("SMTP fallback is not configured. Set EMAIL_HOST, EMAIL_USER, and EMAIL_PASS.");
  }

  const { default: nodemailer } = await import("nodemailer");
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
  });

  const info = await transporter.sendMail({
    from,
    to,
    subject,
    html,
    text: text || undefined,
  });

  console.log(`[SMTP FALLBACK] Email sent to ${to}`, info?.messageId || info);
  return { success: true, messageId: info?.messageId ?? null, fallback: "smtp" };
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
  templateId,
  toName,
  emailBody,
  extraParams,
}: SendEmailOptions) {
  const config = requireEmailJsConfig();
  const resolvedTemplateId = templateId;
  if (!resolvedTemplateId) {
    throw new Error(
      "No EmailJS templateId provided. Pass `templateId` or set a template env like EMAILJS_<TYPE>_TEMPLATE_ID or NEXT_PUBLIC_EMAILJS_TEMPLATE_<TYPE>."
    );
  }
  const fromName = process.env.EMAILJS_FROM_NAME || "Grolix Media";
  const replyTo = process.env.EMAIL_REPLY_TO || process.env.EMAIL_FROM || to;

  const payload = {
    service_id: config.serviceId,
    template_id: resolvedTemplateId,
    user_id: config.publicKey,
    template_params: {
      to_email: to,
      email: to,
      recipient: to,
      to_name: toName || to,
      name: toName || to,
      subject,
      email_body: emailBody || text || html,
      html,
      text: text || "Please view this email in HTML.",
      from_name: fromName,
      reply_to: replyTo,
      ...extraParams,
    },
  };

  try {
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();
    if (!response.ok) {
      // If EmailJS blocks server-side API access, fallback to Resend if available
      if (
        response.status === 403 &&
        typeof responseText === "string" &&
        responseText.toLowerCase().includes("non-browser")
      ) {
        try {
          const { sendEmail: sendViaResend } = await import("./resend");
          console.warn("[EMAIL FALLBACK] EmailJS blocked server API access — falling back to Resend.");
          await sendViaResend({ to, subject, html, text });
          console.log(`[EMAIL SENT] Via Resend fallback | To: ${to}`);
          return { success: true, fallback: "resend" };
        } catch (fbErr) {
          console.error("[EMAIL FALLBACK ERROR] Resend fallback failed:", fbErr);
          throw new Error(
            `EmailJS failed (${response.status}): ${responseText}; Resend fallback error: ${String(fbErr)}`
          );
        }
      }

      if (response.status === 422 && responseText.toLowerCase().includes("recipients address is empty")) {
        try {
          console.warn("[EMAIL FALLBACK] EmailJS template recipient was empty — falling back to SMTP.");
          return await sendViaSmtp({ to, subject, html, text });
        } catch (fbErr) {
          console.error("[EMAIL FALLBACK ERROR] SMTP fallback failed:", fbErr);
          throw new Error(
            `EmailJS failed (${response.status}): ${responseText}; SMTP fallback error: ${String(fbErr)}`
          );
        }
      }

      throw new Error(`EmailJS request failed (${response.status}): ${responseText}`);
    }

    console.log(`[EMAIL SENT] Via EmailJS | To: ${to} | Template: ${resolvedTemplateId}`);
    return { success: true, messageId: responseText || null };
  } catch (error) {
    console.error(`[EMAIL ERROR] Failed to send to ${to}:`, error);
    throw error;
  }
}
