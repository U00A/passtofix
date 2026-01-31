import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const availabilitySchema = z.object({
  status: z.enum(['AVAILABLE', 'BUSY', 'AWAY']),
});

export async function PATCH(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const { status } = availabilitySchema.parse(body);

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        availabilityStatus: status
      }
    });

    return NextResponse.json({ success: true, status: user.availabilityStatus });
  } catch (error) {
    if (error instanceof z.ZodError) {
        return new NextResponse('Invalid status', { status: 400 });
    }
    console.error('Error updating availability:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
