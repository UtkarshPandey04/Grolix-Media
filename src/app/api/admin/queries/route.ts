import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Query } from "@/lib/models/query";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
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

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "50", 10);

    if (id) {
      const query = await Query.findById(id);

      if (!query) {
        return NextResponse.json(
          { success: false, error: "Query not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: query,
      });
    }

    // Build filter
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const queries = await Query.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: queries,
      total: await Query.countDocuments(filter),
    });
  } catch (error) {
    console.error("[ADMIN/QUERIES]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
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
  } catch (error) {
    console.error("[ADMIN/QUERIES DELETE]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
