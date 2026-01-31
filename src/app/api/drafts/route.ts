
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import * as z from "zod";

const draftSchema = z.object({
  type: z.enum(["PROBLEM", "LISTING", "COMMENT"]),
  content: z.string(), // JSON string
});

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    if (!type) {
        return NextResponse.json({ error: "Type required" }, { status: 400 });
    }

    const draft = await prisma.draft.findFirst({
      where: {
        userId: session.user.id,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        type: type as any,
      },
      orderBy: { updatedAt: 'desc' }
    });

    return NextResponse.json(draft || { content: null });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const json = await req.json();
    const body = draftSchema.parse(json);

    // Check for existing draft to simulate Upsert without unique constraint
    const existingDraft = await prisma.draft.findFirst({
      where: {
        userId: session.user.id,
        type: body.type,
      },
    });

    let draft;

    if (existingDraft) {
      draft = await prisma.draft.update({
        where: { id: existingDraft.id },
        data: {
          content: body.content,
        },
      });
    } else {
      draft = await prisma.draft.create({
        data: {
          userId: session.user.id,
          type: body.type,
          content: body.content,
        },
      });
    }
    
    return NextResponse.json(draft);
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
