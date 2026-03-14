import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const preferenceSchema = z.object({
  showProblems: z.boolean().optional(),
  showMarketplace: z.boolean().optional(),
  preferredCategories: z.array(z.string()).optional(),
  hiddenCategories: z.array(z.string()).optional(),
  preferredWilayas: z.array(z.string()).optional(),
  minPrice: z.number().nullable().optional(),
  maxPrice: z.number().nullable().optional(),
  maxContentAge: z.number().optional(),
  recencyWeight: z.number().min(0).max(1).optional(),
  popularityWeight: z.number().min(0).max(1).optional(),
  relevanceWeight: z.number().min(0).max(1).optional(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

  let prefs = await prisma.feedPreference.findUnique({ where: { userId: session.user.id } });
  
  if (!prefs) {
    prefs = await prisma.feedPreference.create({
      data: { userId: session.user.id }
    });
  }

  return NextResponse.json(prefs);
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

  try {
    const body = await req.json();
    const data = preferenceSchema.parse(body);

    const prefs = await prisma.feedPreference.upsert({
      where: { userId: session.user.id },
      create: { userId: session.user.id, ...data },
      update: data,
    });

    return NextResponse.json(prefs);
  } catch (error) {
    console.error("Feed settings error:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
