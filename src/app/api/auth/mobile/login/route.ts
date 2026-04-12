import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { supabase, supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // 1. Try to login with Supabase Auth first
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!authError && authData.user) {
      // User found in Supabase Auth, fetch Prisma user data
      const user = await prisma.user.findUnique({
        where: { id: authData.user.id },
      });

      return NextResponse.json({
        success: true,
        user: {
          id: user?.id || authData.user.id,
          email: user?.email || authData.user.email,
          name: user?.name,
          role: user?.role,
          isExpert: user?.isExpert,
          image: user?.image,
        },
        session: authData.session,
      });
    }

    // 2. If Supabase login fails, check if user exists in Prisma (Migration logic)
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (user && user.password) {
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (isPasswordValid) {
        // User exists in Prisma but not in Supabase Auth yet. Migrate them.
        const { data: newData, error: newError } = await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
          user_metadata: { name: user.name },
        });

        if (!newError && newData.user) {
          // Update Prisma user with Supabase ID if it was different (Careful with relations!)
          // If we used id: cuid() before, we might want to keep it or update it.
          // For now, let's assume we want to use the Supabase UUID everywhere.
          
          if (user.id !== newData.user.id) {
             // This is risky if user has many relations. 
             // Ideally we should have planned for this by having a supabase_id field in Prisma.
             // But if this is a fresh setup, using the same ID is best.
             // We can update the existing record's ID (Prisma doesn't like this)
             // Or just store the mapping.
          }

          // Try signing in again now that they exist in Supabase
          const { data: finalAuthData } = await supabase.auth.signInWithPassword({
            email,
            password,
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
            session: finalAuthData.session,
          });
        }
      }
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Mobile login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
