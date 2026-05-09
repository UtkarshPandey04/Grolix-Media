import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Admin } from "@/lib/models/admin";
import { generateToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    // Check if admin already exists - reject if it does
    const existingAdmin = await Admin.findOne({});

    if (existingAdmin) {
      console.warn(`[AUTH] Init blocked: Admin account already exists. Attempted by: ${req.headers.get("x-forwarded-for") || "unknown"}`);
      return NextResponse.json(
        { success: false, error: "Admin account already initialized. This endpoint is now disabled." },
        { status: 403 }
      );
    }

    // Require init secret for additional security
    const initSecret = req.headers.get("x-init-secret");
    const expectedSecret = process.env.ADMIN_INIT_SECRET;

    if (!expectedSecret) {
      console.error("[AUTH] ADMIN_INIT_SECRET not configured");
      return NextResponse.json(
        { success: false, error: "Server not properly configured" },
        { status: 500 }
      );
    }

    if (!initSecret || initSecret !== expectedSecret) {
      console.warn(`[AUTH] Init rejected: Invalid or missing init secret`);
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return NextResponse.json(
        {
          success: false,
          error: "Email, password, and name are required",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Create admin account
    const admin = new Admin({
      email,
      passwordHash: password,
      name,
      role: "owner",
    });

    await admin.save();

    const token = generateToken(admin._id.toString());

    console.log(`[ADMIN] Created initial owner account: ${email} (IP: ${req.headers.get("x-forwarded-for") || "unknown"})`);

    const response = NextResponse.json(
      {
        success: true,
        message: "Admin account created successfully",
        token,
      },
      { status: 201 }
    );

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error("[AUTH] Init admin error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
