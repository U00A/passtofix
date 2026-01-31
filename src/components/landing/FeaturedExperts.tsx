"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Expert {
  id: string;
  name: string;
  image?: string;
  expertBio?: string;
  averageRating: number;
  totalRatings: number;
  consultationsCount: number;
  expertCategories: Array<{
    category: {
      name: string;
    };
  }>;
  wilaya?: {
    nameAr: string;
  };
}

export default function FeaturedExperts() {
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperts();
  }, []);

  const fetchExperts = async () => {
    try {
      const response = await fetch('/api/experts/featured?limit=6');
      const data = await response.json();
      
      if (data.success) {
        setExperts(data.experts);
      }
    } catch (error) {
      console.error('Error fetching experts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Experts</h2>
            <p className="text-muted-foreground text-lg">Loading top-rated professionals...</p>
          </div>
        </div>
      </section>
    );
  }

  if (experts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Award className="h-3 w-3 mr-1" />
            Top Rated Professionals
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Experts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect with verified repair experts and technicians in your area
          </p>
        </div>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {experts.map((expert) => (
            <Card key={expert.id} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                {/* Expert Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    {expert.image ? (
                      <Image
                        src={expert.image}
                        alt={expert.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold text-xl">
                        {expert.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                      {expert.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{expert.averageRating.toFixed(1)}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({expert.totalRatings} reviews)
                      </span>
                    </div>

                    {/* Location */}
                    {expert.wilaya && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{expert.wilaya.nameAr}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bio */}
                {expert.expertBio && (
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {expert.expertBio}
                  </p>
                )}

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {expert.expertCategories.slice(0, 3).map((cat, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {cat.category.name}
                    </Badge>
                  ))}
                  {expert.expertCategories.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{expert.expertCategories.length - 3} more
                    </Badge>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>{expert.consultationsCount} consultations</span>
                </div>

                {/* CTA */}
                <Link href={`/experts/${expert.id}`}>
                  <Button className="w-full group-hover:bg-primary/90 transition-colors">
                    View Profile
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/experts">
            <Button size="lg" variant="outline" className="gap-2">
              View All Experts
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
