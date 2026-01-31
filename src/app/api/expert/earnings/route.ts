import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const expertId = session.user.id;

    // Get all completed consultations
    const completed = await prisma.consultation.findMany({
      where: {
        expertId,
        status: 'COMPLETED',
      },
      select: {
        amount: true,
        startedAt: true,
      }
    });

    const totalEarnings = completed.reduce((sum, c) => sum + (c.amount || 0), 0);
    
    // This Month Earnings
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthlyEarnings = completed
      .filter(c => c.startedAt && new Date(c.startedAt) >= firstDay)
      .reduce((sum, c) => sum + (c.amount || 0), 0);

    // Pending Payments (In Progress or Accepted but not completed - potential revenue)
    const pending = await prisma.consultation.findMany({
      where: {
        expertId,
        status: { in: ['ACCEPTED', 'IN_PROGRESS', 'SCHEDULED'] }
      },
      select: { amount: true }
    });
    
    const pendingRevenue = pending.reduce((sum, c) => sum + (c.amount || 0), 0);

    return NextResponse.json({
      totalEarnings,
      monthlyEarnings,
      pendingRevenue,
      completedCount: completed.length,
      platformFeePercentage: 10, // Hardcoded for now, or fetch from config
      netEarnings: totalEarnings * 0.9 // Assuming 10% take rate
    });
  } catch (error) {
    console.error('Error fetching earnings:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
