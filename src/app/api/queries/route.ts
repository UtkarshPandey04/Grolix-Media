/* eslint-disable @typescript-eslint/no-require-imports */
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Query } from "@/lib/models/query";

function isValidEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const { firstName, lastName, email, company, service, budget, message, source } = body;

    const errors: string[] = [];
    if (!firstName?.trim()) errors.push("First name is required");
    if (!lastName?.trim()) errors.push("Last name is required");
    if (!isValidEmail(email ?? "")) errors.push("Valid email is required");
    if (!message?.trim()) errors.push("Message is required");

    if (errors.length) {
      return NextResponse.json(
        { success: false, error: errors[0], details: errors },
        { status: 422 }
      );
    }

    const queryId = `QR-${Date.now().toString(36).toUpperCase()}${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const newQuery = new Query({
      queryId,
      firstName,
      lastName,
      email,
      company: company ?? undefined,
      service: service ?? undefined,
      budget: budget ?? undefined,
      message,
      status: "pending",
    });

    await newQuery.save();

    console.log(`[QUERY] ${queryId} | ${email}`);

    // Send emails without blocking the response
    void (async () => {
      try {
        const { sendQueryConfirmation, sendAdminQueryAlert } =
          await import("@/app/services/email");
        const queryData = {
          id: queryId,
          firstName,
          lastName,
          email,
          company: company ?? "",
          service: service ?? "",
          budget: budget ?? "",
          message,
          status: "pending",
          type: "query",
          createdAt: new Date().toISOString(),
        };
        await Promise.all([
          sendQueryConfirmation(queryData),
          sendAdminQueryAlert(queryData),
        ]);
      } catch (emailErr) {
        console.error("[EMAIL ERROR]", emailErr);
      }
    })();

    return NextResponse.json(
      {
        success: true,
        message: "Query submitted. We will respond within 24 hours.",
        data: { id: queryId },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[QUERY POST]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();

    const allQueries = await Query.find().sort({ createdAt: -1 }).limit(100);
    return NextResponse.json({
      success: true,
      data: allQueries,
      total: await Query.countDocuments(),
    });
  } catch (err) {
    console.error("[QUERY GET]", err);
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
    const allowed = ["pending", "read", "replied", "archived"];
    if (!allowed.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status" },
        { status: 400 }
      );
    }

    const query = await Query.findByIdAndUpdate(id, { status }, { new: true });

    if (!query) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: query });
  } catch (err) {
    console.error("[QUERY PATCH]", err);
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

    const result = await Query.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Query deleted successfully",
    });
  } catch (err) {
    console.error("[QUERY DELETE]", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
