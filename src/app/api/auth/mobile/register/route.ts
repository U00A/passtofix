import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    // 1. Check if user exists in Prisma
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 409 });
    }

    // 2. Create user in Supabase Auth (Service Role avoids email confirmation if desired)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name },
    });

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user in Prisma with the same ID or just link them
    // It's better to keep IDs in sync if possible, but Prisma User ID is cuid() by default.
    // We can store the supabase ID in a new field or just rely on email.
    const user = await prisma.user.create({
      data: {
        id: authData.user.id, // Syncing IDs makes things much easier for Realtime/RLS
        email,
        password: hashedPassword,
        name,
        role: 'USER',
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isExpert: user.isExpert,
        image: user.image,
      },
    });
  } catch (error) {
    console.error('Mobile register error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
