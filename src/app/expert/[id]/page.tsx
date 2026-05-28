import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import BookConsultationButton from '@/components/expert/BookConsultationButton';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

interface ExpertProfilePageProps {
  params: { id: string };
}

export default async function ExpertProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const expert = await prisma.user.findUnique({
    where: { 
      id,
      expertVerified: true,
      isExpert: true,
    },
    select: {
      id: true,
      name: true,
      username: true,
      image: true,
      bio: true,
      expertBio: true,
      expertYearsExp: true,
      consultationRate: true,
      minConsultation: true,
      consultationsCount: true,
      consultationRevenue: true,
      averageRating: true,
      totalRatings: true,
      subscriptionTier: true,
      createdAt: true,
      wilaya: {
        select: {
          id: true,
          name: true,
        }
      },
      expertCategories: {
        select: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              icon: true,
            }
          }
        }
      },
      _count: {
        select: {
          problems: true,
          comments: true,
        }
      }
    }
  });

  if (!expert) {
    notFound();
  }

  // Get recent reviews
  const recentReviews = await prisma.consultationReview.findMany({
    where: { 
      consultation: {
        expertId: id,
        status: 'COMPLETED'
      }
    },
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      consultation: {
        select: {
          customer: {
            select: {
              name: true,
              image: true,
            }
          }
        }
      }
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  // Get similar experts
  const similarExperts = await prisma.user.findMany({
    where: {
      isExpert: true,
      expertVerified: true,
      id: { not: id }
    },
    take: 3,
    select: {
      id: true,
      name: true,
      image: true,
      averageRating: true,
      consultationRate: true,
      expertCategories: {
        select: { category: { select: { name: true } } }
      }
    }
  });

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const hourlyRate = expert.consultationRate ? expert.consultationRate / 100 : 0;
  const now = new Date();
  const accountAgeMonths = Math.floor((now.getTime() - expert.createdAt.getTime()) / (1000 * 60 * 60 * 24 * 30));

  return (
    <>
      <MobilePageHeader fallbackHref="/experts" />
      <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-8">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-br from-primary to-primary/60" />

        <div className="px-8 pb-8">
          {/* Profile Info */}
          <div className="flex flex-col md:flex-row gap-6 items-start -mt-16 mb-6">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-card border-4 border-card overflow-hidden shadow-xl shrink-0">
              {expert.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={expert.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold">
                  {getInitials(expert.name || 'Expert')}
                </div>
              )}
            </div>

            <div className="flex-1 pt-16 md:pt-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{expert.name}</h1>
                  {expert.username && (
                    <p className="text-lg text-primary mb-3">@{expert.username}</p>
                  )}
                  
                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {expert.expertYearsExp} years experience
                    </span>
                    {expert.wilaya && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {expert.wilaya.name}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Joined {new Date(expert.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-2">
                    {expert.expertCategories.map(ec => (
                      <Link 
                        key={ec.category.id} 
                        href={`/experts?category=${ec.category.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full hover:bg-primary/20 transition-colors"
                      >
                        {ec.category.icon && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={ec.category.icon} alt="" className="w-4 h-4" />
                        )}
                        {ec.category.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {hourlyRate.toLocaleString()} DA/h
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Min {expert.minConsultation} minutes
                  </div>
                </div>
              </div>

              <BookConsultationButton expertId={expert.id} />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
            <div className="text-center p-4 bg-secondary/30 rounded-lg">
              <div className="text-2xl font-bold text-foreground">{expert.consultationsCount}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Consultations</div>
            </div>
            <div className="text-center p-4 bg-secondary/30 rounded-lg">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {expert.averageRating.toFixed(1)}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{expert.totalRatings} Reviews</div>
            </div>
            <div className="text-center p-4 bg-secondary/30 rounded-lg">
              <div className="text-2xl font-bold text-foreground">{expert._count.comments}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Answers</div>
            </div>
            <div className="text-center p-4 bg-secondary/30 rounded-lg">
              <div className="text-2xl font-bold text-foreground">{accountAgeMonths}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Months Active</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">About</h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
              {expert.expertBio?.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Recent Reviews</h2>
            {recentReviews.length > 0 ? (
              <div className="space-y-4">
                {recentReviews.map(review => (
                  <div key={review.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold overflow-hidden shrink-0">
                        {review.consultation.customer.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={review.consultation.customer.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          getInitials(review.consultation.customer.name || 'User')
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-foreground">{review.consultation.customer.name}</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                              <svg 
                                key={star} 
                                className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'}`} 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{review.comment}</p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No reviews yet</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-semibold text-foreground mb-4">Expertise Highlights</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-foreground">
                  {expert.averageRating > 0 ? Math.round((expert.averageRating / 5) * 100) : 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Response Time</span>
                <span className="font-semibold text-foreground">~ 2 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subscription Tier</span>
                <span className="font-semibold text-primary">{expert.subscriptionTier}</span>
              </div>
            </div>
          </div>

          {/* Similar Experts */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-semibold text-foreground mb-4">Similar Experts</h3>
            {similarExperts.length > 0 ? (
              <div className="space-y-4 mb-4">
                {similarExperts.map(sim => (
                  <Link key={sim.id} href={`/expert/${sim.id}`} className="flex items-center gap-3 p-2 hover:bg-secondary/50 rounded-lg transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 overflow-hidden shrink-0 flex items-center justify-center font-bold text-primary">
                      {sim.image ? <img src={sim.image} alt={sim.name || ''} className="w-full h-full object-cover" /> : getInitials(sim.name || 'E')}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="font-medium text-sm truncate">{sim.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{sim.expertCategories[0]?.category.name || 'Expert'}</div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : null}
            <Link href="/experts" className="btn btn-secondary w-full">
              Browse All Experts
            </Link>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
