import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const editProblemSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const validation = editProblemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    // 1. Fetch current problem
    const currentProblem = await prisma.problem.findUnique({
      where: { id },
      include: { author: true }
    });

    if (!currentProblem) {
      return NextResponse.json({ error: "Problem not found" }, { status: 404 });
    }

    // 2. Authorize (Only author can edit) - In future, Mods too
    if (currentProblem.authorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 3. Create EditHistory entry
    // We store a snapshot of the *content* before change. 
    // If title changes too, we might want to store that or just the content for now as per schema.
    await prisma.editHistory.create({
      data: {
        originalContent: currentProblem.content, // Schema only has originalContent, maybe add title later
        problemId: currentProblem.id,
        editorId: session.user.id,
      },
    });

    // 4. Update Problem
    const updatedProblem = await prisma.problem.update({
      where: { id },
      data: {
        title: validation.data.title,
        content: validation.data.content,
      },
    });

    return NextResponse.json(updatedProblem);

  } catch (error) {
    console.error("Error editing problem:", error);
    return NextResponse.json(
      { error: "Failed to update problem" },
      { status: 500 }
    );
  }
  }


export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const currentProblem = await prisma.problem.findUnique({
      where: { id },
    });

    if (!currentProblem) {
      return NextResponse.json({ error: "Problem not found" }, { status: 404 });
    }

    if (currentProblem.authorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Soft delete
    await prisma.problem.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting problem:", error);
    return NextResponse.json(
      { error: "Failed to delete problem" },
      { status: 500 }
    );
  }
}
