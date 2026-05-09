import dbConnect from "@/lib/db";
import { Message } from "@/lib/models/message";

export async function sendWhatsAppMessage(
  phone: string,
  message: string,
  appointmentId?: string,
  queryId?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await dbConnect();

    // Store message in database
    const msg = new Message({
      appointmentId,
      queryId,
      senderType: "admin",
      recipientPhone: phone,
      message,
      status: "pending",
    });

    await msg.save();

    // TODO: Integrate with Twilio or WhatsApp Business API
    // Example Twilio integration:
    // const twilio = require("twilio");
    // const accountSid = process.env.TWILIO_ACCOUNT_SID;
    // const authToken = process.env.TWILIO_AUTH_TOKEN;
    // const client = twilio(accountSid, authToken);
    // const result = await client.messages.create({
    //   from: "whatsapp:" + process.env.TWILIO_WHATSAPP_NUMBER,
    //   to: "whatsapp:" + phone,
    //   body: message,
    // });
    // msg.status = "sent";
    // await msg.save();

    console.log(
      `[WHATSAPP] Message queued for ${phone}: "${message.substring(0, 50)}..."`
    );

    // For now, just mark as sent in development
    if (process.env.NODE_ENV === "development") {
      msg.status = "sent";
      await msg.save();
    }

    return { success: true };
  } catch (error) {
    console.error("[WHATSAPP ERROR]", error);
    return { success: false, error: String(error) };
  }
}
