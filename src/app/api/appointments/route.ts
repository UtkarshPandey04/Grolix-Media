/* eslint-disable @typescript-eslint/no-require-imports */
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Appointment } from "@/lib/models/appointment";

function isValidEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}
function isValidPhone(p: string) {
  return /^[\d\s\+\-\(\)]{7,20}$/.test(p?.trim() ?? "");
}

const MAX_APPOINTMENTS_PER_SLOT = 5;

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const { firstName, lastName, email, phone, company, purpose, date, timeSlot, notes } = body;

    // Validate
    const errors: string[] = [];
    if (!firstName?.trim()) errors.push("First name is required");
    if (!lastName?.trim()) errors.push("Last name is required");
    if (!isValidEmail(email ?? "")) errors.push("Valid email is required");
    if (!isValidPhone(phone ?? "")) errors.push("Valid phone is required");
    if (!date) errors.push("Date is required");
    if (!timeSlot) errors.push("Time slot is required");

    if (errors.length) {
      return NextResponse.json(
        { success: false, error: errors[0], details: errors },
        { status: 422 }
      );
    }

    // Check past date
    const selectedDate = new Date(date);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (selectedDate < now) {
      return NextResponse.json(
        { success: false, error: "Date cannot be in the past" },
        { status: 400 }
      );
    }

    // Format date as YYYY-MM-DD for database
    const formattedDate = selectedDate.toISOString().split("T")[0];

    // Check slot availability (max 5 appointments per slot)
    const slotCount = await Appointment.countDocuments({
      date: formattedDate,
      timeSlot: timeSlot,
      status: { $in: ["pending", "confirmed"] },
    });

    if (slotCount >= MAX_APPOINTMENTS_PER_SLOT) {
      return NextResponse.json(
        {
          success: false,
          error: `This time slot is fully booked (max ${MAX_APPOINTMENTS_PER_SLOT} appointments). Please choose another.`,
        },
        { status: 409 }
      );
    }

    // Create appointment
    const appointmentId = `AM-${Date.now().toString(36).toUpperCase()}${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const appointment = new Appointment({
      appointmentId,
      firstName,
      lastName,
      email,
      phone,
      company: company ?? undefined,
      purpose: purpose ?? undefined,
      date: formattedDate,
      timeSlot,
      notes: notes ?? undefined,
      status: "pending",
    });

    await appointment.save();

    console.log(
      `[APPT] ${appointmentId} | ${email} | ${formattedDate} ${timeSlot}`
    );

    // Send emails without blocking the response
    void (async () => {
      try {
        const { sendAppointmentConfirmation, sendAdminAppointmentAlert } =
          await import("@/app/services/email");
        const apptData = {
          id: appointmentId,
          firstName,
          lastName,
          email,
          phone,
          company: company ?? "",
          purpose: purpose ?? "",
          date: formattedDate,
          timeSlot,
          notes: notes ?? "",
          status: "pending",
          type: "appointment",
          createdAt: new Date().toISOString(),
        };
        await Promise.all([
          sendAppointmentConfirmation(apptData),
          sendAdminAppointmentAlert(apptData),
        ]);
      } catch (emailErr) {
        console.error("[EMAIL ERROR]", emailErr);
      }
    })();

    return NextResponse.json(
      {
        success: true,
        message: "Appointment booked successfully.",
        data: { id: appointmentId, date: formattedDate, timeSlot, status: "pending" },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[APPT POST]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);

    // Availability check
    const dateStr = searchParams.get("date");
    if (dateStr) {
      const appointments = await Appointment.find({
        date: dateStr,
        status: { $in: ["pending", "confirmed"] },
      });

      // Return booked slots and full availability info
      const booked = appointments.map((a) => a.timeSlot);
      const bookedCount = appointments.reduce(
        (acc, a) => {
          const slot = a.timeSlot;
          acc[slot] = (acc[slot] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return NextResponse.json({
        success: true,
        data: {
          date: dateStr,
          bookedSlots: booked,
          slotAvailability: bookedCount,
          maxPerSlot: MAX_APPOINTMENTS_PER_SLOT,
        },
      });
    }

    // All appointments (admin)
    const appointments = await Appointment.find()
      .sort({ createdAt: -1 })
      .limit(100);
    return NextResponse.json({
      success: true,
      data: appointments,
      total: await Appointment.countDocuments(),
    });
  } catch (err) {
    console.error("[APPT GET]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const { id, status } = body;
    const allowed = ["pending", "confirmed", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status" },
        { status: 400 }
      );
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!appointment) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: appointment });
  } catch (err) {
    console.error("[APPT PATCH]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID is required" },
        { status: 400 }
      );
    }

    const result = await Appointment.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Appointment deleted successfully",
    });
  } catch (err) {
    console.error("[APPT DELETE]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
