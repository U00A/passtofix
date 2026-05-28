import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  MapPin, 
  Phone, 
  Globe, 
  Clock, 
  Star, 
  CheckCircle2, 
  Mail, 
  Instagram, 
  Facebook,
  Twitter,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';

interface BusinessViewProps {
  profile: any;
  isOwnProfile: boolean;
}

export function BusinessView({ profile, isOwnProfile }: BusinessViewProps) {
  // Dummy data fallbacks for showcase
  const businessName = profile?.businessName || "Acme Services Ltd.";
  const rating = profile?.rating || 4.8;
  const reviewCount = profile?.reviewCount || 124;
  const isOpen = profile?.isOpen ?? true;
  const address = profile?.address || "123 Business Avenue, Tech District, City 10001";
  const phone = profile?.phone || "+1 (555) 123-4567";
  const website = profile?.website || "www.acmeservices.com";
  const email = profile?.email || "contact@acmeservices.com";
  const description = profile?.description || "Providing top-tier services for our community since 2010. We specialize in fast, reliable, and high-quality solutions for all your needs.";
  
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 pb-20">
      {/* Banner & Header Section */}
      <div className="relative rounded-xl overflow-hidden bg-muted border">
        {/* Banner Image */}
        <div className="h-48 md:h-64 w-full bg-gradient-to-r from-slate-800 to-slate-900 relative">
          <img 
            src={profile?.bannerUrl || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"} 
            alt="Business Banner"
            className="w-full h-full object-cover opacity-60"
          />
          {isOwnProfile && (
            <Button variant="secondary" size="sm" className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white border-0">
              Edit Cover
            </Button>
          )}
        </div>
        
        {/* Profile Info Overlapping Banner */}
        <div className="px-6 pb-6 pt-0 relative flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16 md:-mt-20">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background shadow-xl rounded-xl">
            <AvatarImage src={profile?.logoUrl || "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=500&auto=format&fit=crop&q=60"} alt={businessName} className="object-cover" />
            <AvatarFallback className="rounded-xl text-4xl">{businessName.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 pb-2">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-3xl font-bold tracking-tight">{businessName}</h1>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
                <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
                  {description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                {isOwnProfile ? (
                  <Button>Edit Profile</Button>
                ) : (
                  <>
                    <Button variant="outline">Message</Button>
                    <Button>Book Now</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column - Main Content (Tabs) */}
        <div className="flex-1 min-w-0">
          <Tabs defaultValue="services" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-6 overflow-x-auto">
              <TabsTrigger 
                value="services" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none data-[state=active]:bg-transparent"
              >
                Services
              </TabsTrigger>
              <TabsTrigger 
                value="gallery" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none data-[state=active]:bg-transparent"
              >
                Gallery
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none data-[state=active]:bg-transparent"
              >
                Reviews
              </TabsTrigger>
              <TabsTrigger 
                value="team" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none data-[state=active]:bg-transparent"
              >
                Team
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="services" className="space-y-6 animate-in fade-in-50 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="group hover:border-primary/50 transition-colors cursor-pointer overflow-hidden flex flex-col">
                    <div className="h-32 bg-muted relative">
                       <img src={`https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=60&sig=${i}`} alt="Service" className="w-full h-full object-cover" />
                    </div>
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">Premium Service {i}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 text-sm text-muted-foreground flex-1">
                      Professional execution with high quality materials. Includes consultation and follow-up.
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                      <span className="font-semibold text-lg">From $199</span>
                      <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                        Details <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="gallery" className="animate-in fade-in-50 duration-500">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-muted group relative">
                    <img 
                      src={`https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&auto=format&fit=crop&q=60&sig=${i}`} 
                      alt={`Gallery item ${i}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button variant="secondary" size="icon" className="rounded-full w-10 h-10">
                        <Star className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="animate-in fade-in-50 duration-500 space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl border bg-card text-card-foreground">
                  <Avatar>
                    <AvatarFallback>U{i}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm">Customer Name {i}</h4>
                      <span className="text-xs text-muted-foreground">2 weeks ago</span>
                    </div>
                    <div className="flex text-yellow-400">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Absolutely fantastic experience. The team was professional, on time, and delivered exactly what was promised. Would highly recommend to anyone looking for these services!
                    </p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">Load More Reviews</Button>
            </TabsContent>

            <TabsContent value="team" className="animate-in fade-in-50 duration-500">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {/* Placeholders for BusinessTeamMember components */}
                 {[1, 2].map((i) => (
                   <Card key={i} className="flex flex-row items-center p-4 gap-4">
                     <Avatar className="w-16 h-16">
                       <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                       <AvatarFallback>TM</AvatarFallback>
                     </Avatar>
                     <div>
                       <h4 className="font-semibold">Team Member {i}</h4>
                       <p className="text-sm text-muted-foreground">Specialist Role</p>
                     </div>
                   </Card>
                 ))}
               </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          {/* Shop CTA */}
          <Card className="border-primary/20 shadow-sm overflow-hidden sticky top-6 z-10">
            <div className="h-1 bg-primary w-full"></div>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                Browse Shop
              </CardTitle>
              <CardDescription>
                View our products, merchandise, and special offers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full group">
                <Link href={`/shops/${profile?.businessProfile?.slug || profile?.id}`}>
                  Go to Shop
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Rating Block */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Ratings & Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold">{rating.toFixed(1)}</div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground mt-1">Based on {reviewCount} reviews</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Info Block */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Business Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Hours</span>
                    {isOpen ? (
                      <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 text-[10px] h-5">Open Now</Badge>
                    ) : (
                      <Badge variant="outline" className="text-rose-600 border-rose-200 bg-rose-50 text-[10px] h-5">Closed</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Mon-Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-medium block mb-1">Address</span>
                  <span className="text-muted-foreground leading-relaxed">{address}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Block */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <a href={`tel:${phone}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{phone}</span>
              </a>
              
              <a href={`mailto:${email}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{email}</span>
              </a>
              
              <a href={`https://${website}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10">
                  <Globe className="w-4 h-4" />
                </div>
                <span>{website}</span>
              </a>

              <div className="flex items-center gap-2 pt-2">
                <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10">
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10">
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10">
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
