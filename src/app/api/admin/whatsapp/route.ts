import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Appointment } from "@/lib/models/appointment";
import { Query } from "@/lib/models/query";
import { sendWhatsAppMessage } from "@/lib/whatsapp";
import { verifyToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    // Verify admin token
    const token =
      req.cookies.get("auth_token")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await req.json();
    const { appointmentId, queryId, message } = body;

    if (!message) {
      return NextResponse.json(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    let phone: string | null = null;

    if (appointmentId) {
      const appointment = await Appointment.findById(appointmentId);
      if (!appointment) {
        return NextResponse.json(
          { success: false, error: "Appointment not found" },
          { status: 404 }
        );
      }
      phone = appointment.phone;

      // Update status to confirmed/replied
      appointment.status = "confirmed";
      await appointment.save();
    } else if (queryId) {
      const query = await Query.findById(queryId);
      if (!query) {
        return NextResponse.json(
          { success: false, error: "Query not found" },
          { status: 404 }
        );
      }
      // Get phone from appointment if available, or use email
      // For queries, we'll need to ask for phone number on submission
      // For now, we'll just log a message
      console.log(`[WHATSAPP] Reply to query ${queryId}: "${message}"`);

      query.status = "replied";
      await query.save();

      return NextResponse.json({
        success: true,
        message: "Reply logged. Integration with WhatsApp Business API pending.",
        data: { queryId, message, status: "logged" },
      });
    } else {
      return NextResponse.json(
        { success: false, error: "appointmentId or queryId is required" },
        { status: 400 }
      );
    }

    // Send WhatsApp message
    const result = await sendWhatsAppMessage(
      phone || "",
      message,
      appointmentId,
      queryId
    );

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || "Failed to send message" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully via WhatsApp",
      data: { appointmentId, queryId, phone, message, status: "sent" },
    });
  } catch (error) {
    console.error("[ADMIN/WHATSAPP]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
