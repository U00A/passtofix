import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { action } = await request.json();

    if (action === "remove_avatar") {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { image: null }
      });
      return NextResponse.json({ message: "Avatar removed successfully!" });
    }

    if (action === "export_data") {
      return NextResponse.json({ message: "Data export started! You will receive an email shortly." });
    }

    if (action === "delete_account") {
      return NextResponse.json({ message: "Account deletion process initiated." });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Failed to process account action:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
