import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id || session.user.role !== 'BUSINESS') {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const data = await req.json();
    const { 
      businessName, 
      username, 
      description, 
      phone, 
      email, 
      website, 
      socialFacebook, 
      socialInstagram 
    } = data;

    // Validate username if provided
    if (username) {
      const existingUser = await prisma.user.findFirst({
        where: {
          username: username,
          NOT: { id: session.user.id }
        }
      });

      if (existingUser) {
        return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
      }
    }

    // Generate slug from businessName
    const slug = businessName ? businessName.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]+/g, '').replace(/--+/g, '-') : undefined;

    // Update User and BusinessProfile in a transaction
    await prisma.$transaction([
      prisma.user.update({
        where: { id: session.user.id },
        data: { username }
      }),
      prisma.businessProfile.update({
        where: { userId: session.user.id },
        data: {
          businessName,
          slug,
          description,
          phone,
          email,
          website,
          socialFacebook,
          socialInstagram
        }
      })
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[VENDOR_PROFILE_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
