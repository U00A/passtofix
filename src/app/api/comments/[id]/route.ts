
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import * as z from "zod";

const updateCommentSchema = z.object({
  content: z.string().min(1).optional(),
  isSolution: z.boolean().optional(),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const json = await req.json();
    const body = updateCommentSchema.parse(json);

    // Get the comment and the associated problem to check permissions
    const comment = await prisma.comment.findUnique({
      where: { id },
      include: {
        problem: {
          select: {
            authorId: true,
          },
        },
      },
    });

    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    // Permission Logic:
    // 1. Author of comment can edit content
    // 2. Author of problem can toggle isSolution
    
    const dataToUpdate: { content?: string; isSolution?: boolean } = {};

    // Handle Content Edit
    if (body.content !== undefined) {
      if (comment.authorId !== session.user.id) {
        return NextResponse.json({ error: "Forbidden: You sort of need to write the comment to edit it." }, { status: 403 });
      }
      dataToUpdate.content = body.content;
    }

    // Handle Solution Toggle
    if (body.isSolution !== undefined) {
      if (comment.problem.authorId !== session.user.id) {
        return NextResponse.json({ error: "Forbidden: Only the problem author can mark solutions." }, { status: 403 });
      }
      dataToUpdate.isSolution = body.isSolution;
    }

    if (Object.keys(dataToUpdate).length === 0) {
       return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
    }

    const updatedComment = await prisma.comment.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json(updatedComment);
  } catch (error) {
    if (error instanceof z.ZodError) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return NextResponse.json({ error: (error as any).errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const comment = await prisma.comment.findUnique({
      where: { id },
    });

    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    if (comment.authorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await prisma.comment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
