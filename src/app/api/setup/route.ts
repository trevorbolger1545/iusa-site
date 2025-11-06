import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// This endpoint creates the first admin user if none exists
// Only works if there are no users in the database
export async function POST(req: NextRequest) {
  try {
    // Test database connection first
    await prisma.$connect();
    
    // Check if any users exist
    const userCount = await prisma.user.count();
    
    if (userCount > 0) {
      return NextResponse.json(
        { error: "Users already exist. Use the admin login instead." },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { email, password, name } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || "Admin User",
        role: "admin",
      },
    });

    return NextResponse.json({
      message: "Admin user created successfully",
      email: user.email,
    });
  } catch (error: any) {
    console.error("Error creating admin user:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to create admin user. Check server logs for details." },
      { status: 500 }
    );
  }
}

