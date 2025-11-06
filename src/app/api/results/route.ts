import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const resultSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  resultsData: z.string().optional(),
  eventId: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  published: z.boolean(),
});

export async function POST(req: NextRequest) {
  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = resultSchema.parse(body);

    const result = await prisma.result.create({
      data: {
        title: data.title,
        description: data.description,
        resultsData: data.resultsData,
        eventId: data.eventId || null,
        imageUrl: data.imageUrl || null,
        published: data.published,
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error creating result:", error);
    return NextResponse.json(
      { error: "Failed to create result" },
      { status: 500 }
    );
  }
}

