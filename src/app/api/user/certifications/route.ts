import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  issuingOrganization: z.string().min(2),
  issueDate: z.string().optional(),
  url: z.string().url().optional().or(z.literal('')),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = schema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, issuingOrganization, issueDate, url } = validation.data;

    let parsedDate: Date | undefined;
    if (issueDate) {
      parsedDate = new Date(issueDate);
    }

    const item = await prisma.certification.create({
      data: {
        userId: session.user.id,
        name,
        issuer: issuingOrganization,
        year: parsedDate ? parsedDate.getFullYear() : new Date().getFullYear(),
        url: url || undefined,
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error('Failed to create certification:', error);
    return NextResponse.json(
      { error: 'Failed to create certification' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
    }

    // Ensure the item belongs to the user
    await prisma.certification.deleteMany({
      where: {
        id,
        userId: session.user.id,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete certification:', error);
    return NextResponse.json(
      { error: 'Failed to delete certification' },
      { status: 500 }
    );
  }
}
