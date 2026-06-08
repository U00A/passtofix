import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Star, Clock, Briefcase, Video, Users, Eye, CheckCircle } from 'lucide-react';
import { cn } from "@/lib/utils";
import Link from 'next/link';

interface ExpertViewProps {
  profile: any;
  isOwnProfile?: boolean;
}

export function ExpertView({ profile, isOwnProfile = false }: ExpertViewProps) {
  const expertProfile = {
    name: profile?.name || "Expert",
    avatar: profile?.image || "",
    title: profile?.expertBio || profile?.bio || "Expert Professional",
    bio: profile?.expertBio || profile?.bio || "No description provided.",
    yearsExperience: profile?.expertYearsExp || 0,
    isOnline: profile?.availabilityStatus === "ONLINE",
    hourlyRate: profile?.consultationRate || 0,
    rating: profile?.stats?.helpfulVotes ? Math.min(5, Math.max(0, 4 + profile.stats.helpfulVotes / 100)) : 0,
    reviewsCount: profile?.stats?.answers || 0,
    totalConsultations: profile?.stats?.consultationsAsExpert || 0,
    monthlyViews: "N/A",
    skills: profile?.interests || []
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto p-4 md:p-6">
      
      {/* Left Column - Main Content */}
      <div className="md:col-span-2 space-y-6">
        
        {/* Header Profile Card */}
        <Card className="border-none shadow-md overflow-hidden relative">
          {profile?.banner ? (
            <div 
              className="h-32 w-full absolute top-0 left-0 bg-cover bg-center" 
              style={{ backgroundImage: `url(${profile.banner})` }}
            ></div>
          ) : (
            <div className="h-32 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 w-full absolute top-0 left-0"></div>
          )}
          <CardContent className="pt-16 pb-6 px-6 relative z-10 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            
            <div className="relative group">
              {/* Gold animated ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 rounded-full animate-[spin_4s_linear_infinite] opacity-75 blur-sm group-hover:opacity-100 transition duration-500"></div>
              <Avatar className="h-24 w-24 border-4 border-background relative z-10">
                <AvatarImage src={expertProfile.avatar} alt={expertProfile.name} />
                <AvatarFallback className="text-2xl font-bold">{expertProfile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              {/* Online Dot */}
              {expertProfile.isOnline && (
                <div className="absolute bottom-1 right-1 h-5 w-5 bg-green-500 rounded-full border-4 border-background z-20" title="Online now"></div>
              )}
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-bold tracking-tight">{expertProfile.name}</h1>
                <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.2)] animate-pulse">
                  <CheckCircle className="w-3 h-3 mr-1" /> EXPERT
                </Badge>
              </div>
              <p className="text-muted-foreground font-medium text-lg flex items-center gap-2">
                {expertProfile.title}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
                <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {expertProfile.yearsExperience} Years Exp</span>
                <span className="flex items-center gap-1 text-amber-500 font-medium"><Star className="w-4 h-4 fill-current" /> {expertProfile.rating} ({expertProfile.reviewsCount})</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6 mt-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {expertProfile.bio}
                </p>
                
                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {expertProfile.skills.map((skill: string) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1 bg-secondary/50 hover:bg-secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Client Reviews</CardTitle>
                <CardDescription>Based on {expertProfile.reviewsCount} consultations</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
                <p>Review components to be implemented</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="portfolio" className="mt-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Portfolio</CardTitle>
                <CardDescription>Featured projects and case studies</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
                <p>Portfolio items to be implemented</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="marketplace" className="mt-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Marketplace Offerings</CardTitle>
                <CardDescription>Templates, boilerplates, and resources</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
                <p>Marketplace items to be implemented</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Right Column - Sidebar */}
      <div className="space-y-6">
        
        {/* Action Card - Sticky */}
        <div className="sticky top-6 space-y-6">
          <Card className="shadow-lg border-primary/10 overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-amber-400 to-amber-600"></div>
            <CardHeader className="pb-4">
              <CardTitle className="text-xl">Consultation</CardTitle>
              <CardDescription>Book a 1-on-1 session</CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold tracking-tight">${expertProfile.hourlyRate}</span>
                <span className="text-muted-foreground font-medium">/ hour</span>
              </div>
              
              <ul className="space-y-3 mb-6 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-primary" /> HD Video Call
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Flexible Scheduling
                </li>
              </ul>
              
              {!isOwnProfile ? (
                <div className="flex flex-col gap-2 w-full">
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md transition-all hover:shadow-lg font-semibold py-6 text-lg">
                    Book Consultation
                  </Button>
                  <Button variant="outline" className="w-full font-semibold" asChild>
                    <Link href={`/chat/${profile.id}`}>Send Message</Link>
                  </Button>
                </div>
              ) : (
                <Link href="/expert/setup" className="w-full">
                  <Button variant="outline" className="w-full font-semibold">
                    Edit Availability & Rates
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Expert Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4" /> Rating
                </div>
                <div className="font-semibold">{expertProfile.rating} / 5.0</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4" /> Consultations
                </div>
                <div className="font-semibold">{expertProfile.totalConsultations}+</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="w-4 h-4" /> Monthly Views
                </div>
                <div className="font-semibold">{expertProfile.monthlyViews}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

    </div>
  );
}

export default ExpertView;
