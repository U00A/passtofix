import { prisma } from '@/lib/prisma';
import ExpertsClient from '@/components/expert/ExpertsClient';
import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

// Helper to get experts directly (Server Component pattern)
async function getExpertsData() {
  try {
    const experts = await prisma.user.findMany({
      where: {
        expertVerified: true,
        isExpert: true,
      },
      select: {
        id: true,
        name: true,
        username: true,
        image: true,
        expertBio: true,
        expertYearsExp: true,
        consultationRate: true,
        minConsultation: true,
        consultationsCount: true,
        averageRating: true,
        totalRatings: true,
        subscriptionTier: true,
        expertCategories: {
          select: {
            category: {
              select: {
                id: true,
                name: true,
                icon: true,
              }
            }
          }
        }
      },
      orderBy: [
        { consultationsCount: 'desc' },
        { averageRating: 'desc' },
      ],
      take: 12,
    });

    const total = await prisma.user.count({ 
      where: { expertVerified: true, isExpert: true } 
    });

    // Transform
    const transformedExperts = experts.map(expert => ({
      id: expert.id,
      name: expert.name || 'Anonymous',
      username: expert.username || 'user',
      image: expert.image,
      bio: expert.expertBio || '',
      yearsOfExperience: expert.expertYearsExp || 0,
      hourlyRate: expert.consultationRate ? expert.consultationRate / 100 : 0,
      minimumDuration: expert.minConsultation || 30,
      completedConsultations: expert.consultationsCount || 0,
      rating: expert.averageRating || 0,
      reviewCount: expert.totalRatings || 0,
      tier: expert.subscriptionTier as string,
      categories: expert.expertCategories.map(ec => ec.category),
    }));

    return { experts: transformedExperts, pagination: { total } };
  } catch (error) {
    console.error('Failed to load experts', error);
    return { experts: [], pagination: { total: 0 } };
  }
}

export default async function ExpertsPage() {
  const initialData = await getExpertsData();
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      icon: true,
    },
    orderBy: { name: 'asc' }
  });

  return (
    <>
      <MobilePageHeader title="Experts" />
      <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 mb-4">
          Find an Expert
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Get personalized help from verified tech experts. Book a consultation and solve your problems faster.
        </p>
      </div>

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-foreground text-lg mb-1">Are you an expert?</h3>
            <p className="text-muted-foreground text-sm">Share your knowledge and earn money by helping others</p>
          </div>
          <Link href="/expert/apply" className="btn btn-primary whitespace-nowrap">
            Become an Expert
          </Link>
        </div>
      </div>

      {/* Expert Listing */}
      <ExpertsClient 
        initialExperts={initialData.experts || []} 
        initialTotal={initialData.pagination?.total || 0}
        categories={categories}
      />
    </div>
    </>
  );
}
