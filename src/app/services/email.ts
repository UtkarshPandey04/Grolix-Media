import { sendEmail } from "@/lib/mailer";
import { AppointmentPayload, QueryPayload } from "@/types";

/* ── Send Appointment Confirmation ── */
export async function sendAppointmentConfirmation(
  appt: AppointmentPayload & { id: string; createdAt: string }
) {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@grolixmedia.com";
    const date = new Date(appt.date);
    const formattedDate = date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
            .header { background: linear-gradient(135deg, #3B82F6 0%, #1F2937 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: white; padding: 30px; }
            .details { background: #f0f4ff; padding: 15px; border-left: 4px solid #3B82F6; margin: 20px 0; }
            .footer { background: #1F2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
            strong { color: #3B82F6; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Appointment Confirmed ✓</h1>
              <p>Thank you for booking with Grolix Media</p>
            </div>
            <div class="content">
              <p>Dear <strong>${appt.firstName}</strong>,</p>
              <p>Your appointment has been successfully confirmed. Here are the details:</p>
              
              <div class="details">
                <p><strong>Appointment ID:</strong> ${appt.id}</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${appt.timeSlot}</p>
                <p><strong>Purpose:</strong> ${appt.purpose || "N/A"}</p>
                ${appt.company ? `<p><strong>Company:</strong> ${appt.company}</p>` : ""}
                ${appt.notes ? `<p><strong>Notes:</strong> ${appt.notes}</p>` : ""}
              </div>
              
              <p>We look forward to meeting with you. If you need to reschedule, please contact us at least 24 hours in advance.</p>
              
              <p>Best regards,<br><strong>Grolix Media Team</strong></p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Grolix Media. All rights reserved.</p>
              <p>This is an automated message. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await sendEmail({
      to: appt.email,
      subject: `Appointment Confirmed - ${appt.id} | Grolix Media`,
      html,
      text: `Your appointment has been confirmed for ${formattedDate} at ${appt.timeSlot}. ID: ${appt.id}`,
      emailBody: `Your appointment has been successfully confirmed for ${formattedDate} at ${appt.timeSlot}. Appointment ID: ${appt.id}. Purpose: ${appt.purpose || "N/A"}. ${appt.company ? `Company: ${appt.company}. ` : ""}${appt.notes ? `Notes: ${appt.notes}.` : ""}`,
      templateId:
        process.env.EMAILJS_CLIENT_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CLIENT,
      toName: `${appt.firstName} ${appt.lastName}`,
    });

    if (adminEmail.toLowerCase() !== appt.email.toLowerCase()) {
      await sendEmail({
        to: adminEmail,
        subject: `[COPY] Appointment Confirmed - ${appt.id} | ${appt.firstName} ${appt.lastName}`,
        html,
        text: `COPY: ${appt.firstName} ${appt.lastName} booked an appointment for ${formattedDate} at ${appt.timeSlot}. ID: ${appt.id}`,
        emailBody: `Appointment confirmed for ${appt.firstName} ${appt.lastName}. Email: ${appt.email}. Phone: ${appt.phone}. Date: ${formattedDate}. Time: ${appt.timeSlot}. Purpose: ${appt.purpose || "N/A"}. ${appt.company ? `Company: ${appt.company}. ` : ""}${appt.notes ? `Notes: ${appt.notes}.` : ""}`,
        extraParams: {
          type: "Appointment",
          name: `${appt.firstName} ${appt.lastName}`,
          email: appt.email,
          phone: appt.phone,
          company: appt.company || "N/A",
          service: appt.purpose || "N/A",
          budget: "N/A",
          date: formattedDate,
          time: appt.timeSlot,
          message: appt.notes || "N/A",
        },
        templateId:
          process.env.EMAILJS_ADMIN_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN,
        toName: "Grolix Media Admin",
      });
    }

    console.log(`[EMAIL] Appointment confirmation sent to ${appt.email}`);
  } catch (error) {
    console.error("[EMAIL ERROR] Appointment confirmation failed:", error);
    throw error;
  }
}

/* ── Send Admin Appointment Alert ── */
export async function sendAdminAppointmentAlert(
  appt: AppointmentPayload & { id: string; createdAt: string }
) {
  try {
    const date = new Date(appt.date);
    const formattedDate = date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
            .header { background: linear-gradient(135deg, #3B82F6 0%, #1F2937 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: white; padding: 30px; }
            .alert { background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; margin: 20px 0; }
            .details { background: #f0f4ff; padding: 15px; border-left: 4px solid #3B82F6; margin: 20px 0; }
            .footer { background: #1F2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
            strong { color: #3B82F6; }
            a { color: #3B82F6; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔔 New Appointment Booking</h1>
              <p>A new appointment has been submitted</p>
            </div>
            <div class="content">
              <div class="alert">
                <strong>ID:</strong> ${appt.id} | <strong>Status:</strong> Pending
              </div>
              
              <h2>Customer Details</h2>
              <div class="details">
                <p><strong>Name:</strong> ${appt.firstName} ${appt.lastName}</p>
                <p><strong>Email:</strong> ${appt.email}</p>
                <p><strong>Phone:</strong> ${appt.phone}</p>
                ${appt.company ? `<p><strong>Company:</strong> ${appt.company}</p>` : ""}
                <p><strong>Purpose:</strong> ${appt.purpose || "N/A"}</p>
              </div>
              
              <h2>Appointment Details</h2>
              <div class="details">
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${appt.timeSlot}</p>
                ${appt.notes ? `<p><strong>Notes:</strong> ${appt.notes}</p>` : ""}
              </div>
              
              <p>Please review this appointment and respond to the customer if needed.</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Grolix Media. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await sendEmail({
      to: process.env.ADMIN_EMAIL || "admin@grolixmedia.com",
      subject: `[NEW] Appointment - ${appt.firstName} ${appt.lastName}`,
      html,
      text: `New appointment from ${appt.firstName} ${appt.lastName} on ${formattedDate} at ${appt.timeSlot}`,
      emailBody: `A new appointment was submitted by ${appt.firstName} ${appt.lastName}. Email: ${appt.email}. Phone: ${appt.phone}. Date: ${formattedDate}. Time: ${appt.timeSlot}. Purpose: ${appt.purpose || "N/A"}. ${appt.company ? `Company: ${appt.company}. ` : ""}${appt.notes ? `Notes: ${appt.notes}.` : ""}`,
      templateId:
        process.env.EMAILJS_ADMIN_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN,
      toName: "Grolix Media Admin",
    });

    console.log(`[EMAIL] Appointment admin alert sent`);
  } catch (error) {
    console.error("[EMAIL ERROR] Appointment admin alert failed:", error);
    throw error;
  }
}

/* ── Send Query Confirmation ── */
export async function sendQueryConfirmation(
  query: QueryPayload & { id: string; createdAt: string }
) {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@grolixmedia.com";
    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
            .header { background: linear-gradient(135deg, #3B82F6 0%, #1F2937 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: white; padding: 30px; }
            .details { background: #f0f4ff; padding: 15px; border-left: 4px solid #3B82F6; margin: 20px 0; }
            .footer { background: #1F2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
            strong { color: #3B82F6; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Query Received ✓</h1>
              <p>Thank you for reaching out</p>
            </div>
            <div class="content">
              <p>Dear <strong>${query.firstName}</strong>,</p>
              <p>We have received your query and will respond within 24 hours. Here's your reference ID:</p>
              
              <div class="details">
                <p><strong>Query ID:</strong> ${query.id}</p>
              </div>
              
              <p>Our team will carefully review your request and get back to you with the best solution for your needs.</p>
              
              <p>Best regards,<br><strong>Grolix Media Team</strong></p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Grolix Media. All rights reserved.</p>
              <p>This is an automated message. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await sendEmail({
      to: query.email,
      subject: `Query Received - ${query.id} | Grolix Media`,
      html,
      text: `We have received your query. Reference ID: ${query.id}`,
      emailBody: `We have received your query and will respond within 24 hours. Reference ID: ${query.id}. ${query.service ? `Service: ${query.service}. ` : ""}${query.budget ? `Budget: ${query.budget}. ` : ""}${query.message ? `Message: ${query.message}` : ""}`,
      templateId: process.env.EMAILJS_CLIENT_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CLIENT,
      toName: `${query.firstName} ${query.lastName}`,
    });

    if (adminEmail.toLowerCase() !== query.email.toLowerCase()) {
      await sendEmail({
        to: adminEmail,
        subject: `[COPY] Query Received - ${query.id} | ${query.firstName} ${query.lastName}`,
        html,
        text: `COPY: ${query.firstName} ${query.lastName} submitted a query. Reference ID: ${query.id}. Message: ${query.message}`,
        emailBody: `New query submitted by ${query.firstName} ${query.lastName}. Email: ${query.email}. ${query.company ? `Company: ${query.company}. ` : ""}${query.service ? `Service: ${query.service}. ` : ""}${query.budget ? `Budget: ${query.budget}. ` : ""}Message: ${query.message}`,
        extraParams: {
          type: "Query",
          name: `${query.firstName} ${query.lastName}`,
          email: query.email,
          phone: "N/A",
          company: query.company || "N/A",
          service: query.service || "N/A",
          budget: query.budget || "N/A",
          date: "N/A",
          time: "N/A",
          message: query.message,
        },
        templateId:
          process.env.EMAILJS_ADMIN_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN,
        toName: "Grolix Media Admin",
      });
    }

    console.log(`[EMAIL] Query confirmation sent to ${query.email}`);
  } catch (error) {
    console.error("[EMAIL ERROR] Query confirmation failed:", error);
    throw error;
  }
}

/* ── Send Admin Query Alert ── */
export async function sendAdminQueryAlert(
  query: QueryPayload & { id: string; createdAt: string }
) {
  try {
    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
            .header { background: linear-gradient(135deg, #3B82F6 0%, #1F2937 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: white; padding: 30px; }
            .alert { background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; margin: 20px 0; }
            .details { background: #f0f4ff; padding: 15px; border-left: 4px solid #3B82F6; margin: 20px 0; }
            .footer { background: #1F2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
            strong { color: #3B82F6; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔔 New Query Submitted</h1>
              <p>A new query has been received</p>
            </div>
            <div class="content">
              <div class="alert">
                <strong>ID:</strong> ${query.id} | <strong>Status:</strong> New
              </div>
              
              <h2>Customer Details</h2>
              <div class="details">
                <p><strong>Name:</strong> ${query.firstName} ${query.lastName}</p>
                <p><strong>Email:</strong> ${query.email}</p>
                ${query.company ? `<p><strong>Company:</strong> ${query.company}</p>` : ""}
              </div>
              
              <h2>Query Details</h2>
              <div class="details">
                ${query.service ? `<p><strong>Service:</strong> ${query.service}</p>` : ""}
                ${query.budget ? `<p><strong>Budget:</strong> ${query.budget}</p>` : ""}
                <p><strong>Message:</strong></p>
                <p>${query.message}</p>
              </div>
              
              <p>Please review this query and respond to the customer promptly.</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Grolix Media. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await sendEmail({
      to: process.env.ADMIN_EMAIL || "admin@grolixmedia.com",
      subject: `[NEW] Query - ${query.firstName} ${query.lastName}`,
      html,
      text: `New query from ${query.firstName} ${query.lastName}. Message: ${query.message}`,
      emailBody: `A new query was submitted by ${query.firstName} ${query.lastName}. Email: ${query.email}. ${query.company ? `Company: ${query.company}. ` : ""}${query.service ? `Service: ${query.service}. ` : ""}${query.budget ? `Budget: ${query.budget}. ` : ""}Message: ${query.message}`,
      templateId:
        process.env.EMAILJS_ADMIN_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN,
      toName: "Grolix Media Admin",
    });

    console.log(`[EMAIL] Query admin alert sent`);
  } catch (error) {
    console.error("[EMAIL ERROR] Query admin alert failed:", error);
    throw error;
  }
}
