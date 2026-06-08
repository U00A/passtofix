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
  const businessName = profile?.businessProfile?.businessName || profile?.name || "Business Profile";
  const rating = profile?.businessProfile?.rating || 0;
  const reviewCount = profile?.businessProfile?.reviewCount || 0;
  const isOpen = true;
  const address = profile?.businessProfile?.address || "Address not provided";
  const phone = profile?.phone || profile?.businessProfile?.phone || "Phone not provided";
  const website = profile?.businessProfile?.website || "Website not provided";
  const email = profile?.email || "Email not provided";
  const description = profile?.bio || profile?.businessProfile?.description || "No description provided.";
  
  const services = profile?.businessProfile?.services || [];
  const gallery = profile?.businessProfile?.gallery || [];
  const teamMembers = profile?.businessProfile?.teamMembers || [];
  
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 pb-20">
      {/* Banner & Header Section */}
      <div className="relative rounded-xl overflow-hidden bg-muted border">
        {/* Banner Image */}
        <div className="h-48 md:h-64 w-full bg-gradient-to-r from-slate-800 to-slate-900 relative">
          <img 
            src={profile?.banner || profile?.businessProfile?.banner || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"} 
            alt="Business Banner"
            className="w-full h-full object-cover opacity-60"
          />
          {isOwnProfile && (
            <Link href="/settings" className="absolute top-4 right-4 z-20">
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/40 backdrop-blur-md text-white border-0">
                Edit Cover
              </Button>
            </Link>
          )}
        </div>
        
        {/* Profile Info Overlapping Banner */}
        <div className="px-6 pb-6 pt-0 relative flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16 md:-mt-20">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background shadow-xl rounded-xl">
            <AvatarImage src={profile?.image || "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=500&auto=format&fit=crop&q=60"} alt={businessName} className="object-cover" />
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
                  <Link href="/settings">
                    <Button>Edit Profile</Button>
                  </Link>
                ) : (
                  <>
                    <Button variant="outline" asChild>
                      <Link href={`/chat/${profile.id}`}>Message</Link>
                    </Button>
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
              {services.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground border rounded-xl bg-card">No services listed yet.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service: any) => (
                    <Card key={service.id} className="group hover:border-primary/50 transition-colors cursor-pointer overflow-hidden flex flex-col">
                      <div className="h-32 bg-muted relative">
                         <img src={service.image || `https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=60`} alt={service.name} className="w-full h-full object-cover" />
                      </div>
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">{service.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-sm text-muted-foreground flex-1">
                        {service.description || "Professional service execution."}
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <span className="font-semibold text-lg">{service.price ? `From $${service.price}` : "Contact for price"}</span>
                        <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                          Details <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="gallery" className="animate-in fade-in-50 duration-500">
              {gallery.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground border rounded-xl bg-card">No gallery items yet.</div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {gallery.map((item: any, i: number) => (
                    <div key={item.id || i} className="aspect-square rounded-xl overflow-hidden bg-muted group relative">
                      <img 
                        src={item.imageUrl} 
                        alt={item.caption || `Gallery item ${i}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="reviews" className="animate-in fade-in-50 duration-500 space-y-6">
              <div className="text-center py-12 text-muted-foreground border rounded-xl bg-card">No reviews yet.</div>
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
