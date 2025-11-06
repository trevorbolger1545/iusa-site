import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const events = await prisma.event.findMany({
    select: {
      id: true,
      title: true,
    },
    orderBy: { startDate: "desc" },
  });

  return NextResponse.json(events);
}

