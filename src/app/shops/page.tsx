import prisma from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import { Store, MapPin, Star, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shops Directory | PassToFix',
  description: 'Browse verified repair shops and businesses on PassToFix',
};

export default async function ShopsDirectoryPage() {
  const shops = await prisma.businessProfile.findMany({
    where: { verified: true },
    include: {
      user: {
        select: { username: true }
      },
      wilaya: true,
      reviews: {
        select: { rating: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Shops Directory</h1>
        <p className="text-muted-foreground mt-2">
          Discover verified repair businesses and parts stores across Algeria.
        </p>
      </div>

      {shops.length === 0 ? (
        <div className="text-center py-20 border rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
          <Store className="mx-auto h-12 w-12 text-muted-foreground opacity-50 mb-4" />
          <h3 className="text-lg font-medium">No shops found</h3>
          <p className="text-muted-foreground">Check back later for newly verified businesses.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {shops.map((shop) => {
            const avgRating = shop.reviews.length > 0 
              ? shop.reviews.reduce((acc, r) => acc + r.rating, 0) / shop.reviews.length 
              : 0;

            const shopUrl = shop.slug ? `/shops/${shop.slug}` : `/shops/${shop.user.username || shop.id}`;

            return (
              <Link key={shop.id} href={shopUrl} className="block group">
                <Card className="h-full overflow-hidden hover:shadow-lg transition-all hover:border-primary/50">
                  <div className="h-32 bg-muted relative w-full overflow-hidden">
                    {shop.banner ? (
                      <Image src={shop.banner} alt={shop.businessName} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900" />
                    )}
                    
                    {/* Logo */}
                    <div className="absolute -bottom-6 left-6 w-16 h-16 rounded-full border-4 border-background bg-card overflow-hidden shadow-sm">
                      {shop.logo ? (
                        <Image src={shop.logo} alt="Logo" fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold text-xl">
                          {shop.businessName.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>

                  <CardHeader className="pt-10 pb-4">
                    <div className="flex items-start justify-between">
                      <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
                        {shop.businessName}
                      </h3>
                      {shop.verified && (
                        <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0 ml-2" />
                      )}
                    </div>
                    {shop.wilaya && (
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {shop.wilaya.name}
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="pb-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                      {shop.description || "No description provided."}
                    </p>
                  </CardContent>

                  <CardFooter className="pt-0 border-t mt-auto pt-4 flex justify-between items-center text-sm">
                    <div className="flex items-center">
                      <Star className={`w-4 h-4 mr-1 ${avgRating > 0 ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-300 dark:text-zinc-700'}`} />
                      <span className="font-medium">{avgRating > 0 ? avgRating.toFixed(1) : 'New'}</span>
                      {shop.reviews.length > 0 && <span className="text-muted-foreground ml-1">({shop.reviews.length})</span>}
                    </div>
                    <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                      Visit Shop
                    </Badge>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
