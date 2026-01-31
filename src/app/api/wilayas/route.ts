import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const wilayas = await prisma.wilaya.findMany({
      orderBy: { id: 'asc' },
      select: {
        id: true,
        name: true,
      },
    });

    return NextResponse.json(wilayas);
  } catch (error) {
    console.error("Failed to fetch wilayas:", error);
    return NextResponse.json(
      { error: "Failed to fetch wilayas" },
      { status: 500 }
    );
  }
}
