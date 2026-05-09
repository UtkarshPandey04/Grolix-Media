import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function withAdminAuth(handler: Function) {
  return async (req: NextRequest, ...args: unknown[]) => {
    try {
      // Get token from cookie or Authorization header
      const token =
        req.cookies.get("auth_token")?.value ||
        req.headers.get("authorization")?.replace("Bearer ", "");

      if (!token) {
        return NextResponse.json(
          { success: false, error: "Unauthorized: No token provided" },
          { status: 401 }
        );
      }

      const decoded = verifyToken(token);

      if (!decoded) {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Invalid token" },
          { status: 401 }
        );
      }

      // Attach adminId to request for use in handler
      (req as Request & { adminId?: string }).adminId = decoded.adminId;

      return handler(req, ...args);
    } catch (error) {
      console.error("[AUTH MIDDLEWARE]", error);
      return NextResponse.json(
        { success: false, error: "Internal server error" },
        { status: 500 }
      );
    }
  };
}
