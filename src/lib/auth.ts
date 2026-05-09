import { sign, verify } from "jsonwebtoken";
import dbConnect from "@/lib/db";
import { Admin } from "@/lib/models/admin";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    "JWT_SECRET is not defined. Set JWT_SECRET in your environment variables."
  );
}

export function generateToken(adminId: string): string {
  return sign({ adminId }, JWT_SECRET as string, { expiresIn: "7d" });
}

export function verifyToken(token: string): { adminId: string } | null {
  try {
    const decoded = verify(token, JWT_SECRET as string) as {
      adminId: string;
    };
    return decoded;
  } catch {
    return null;
  }
}

export async function getOrCreateAdmin(
  email: string,
  password: string,
  name: string
) {
  await dbConnect();

  let admin = await Admin.findOne({ email });

  if (!admin) {
    admin = new Admin({ email, passwordHash: password, name, role: "owner" });
    await admin.save();
    console.log(`[ADMIN] Created new admin account: ${email}`);
  }

  return admin;
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ success: boolean; token?: string; error?: string }> {
  await dbConnect();

  const admin = await Admin.findOne({ email });

  if (!admin) {
    return { success: false, error: "Invalid credentials" };
  }

  const isValidPassword = await admin.comparePassword(password);

  if (!isValidPassword) {
    return { success: false, error: "Invalid credentials" };
  }

  // Update last login
  admin.lastLogin = new Date();
  await admin.save();

  const token = generateToken(admin._id.toString());

  return { success: true, token };
}
