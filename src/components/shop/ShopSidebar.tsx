import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Grid, Phone, MessageSquare } from 'lucide-react';

interface CategoryCount {
  name: string;
  count: number;
  icon?: string | null;
}

export default function ShopSidebar({ categories }: { categories: CategoryCount[] }) {
  return (
    <div className="w-full md:w-64 flex-shrink-0 space-y-8">
       {/* Search THIS Shop */}
       <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-bold mb-3 text-zinc-900 dark:text-white uppercase tracking-wider">Search Shop</h3>
          <div className="relative">
             <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
             <Input placeholder="Search items..." className="pl-9 bg-zinc-50 dark:bg-black" />
          </div>
       </div>

       {/* Shop Categories */}
       <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-bold mb-4 text-zinc-900 dark:text-white uppercase tracking-wider">Categories</h3>
          <div className="space-y-1">
             <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 text-sm transition-colors group font-semibold text-primary">
                 <div className="flex items-center gap-3">
                     <Grid className="w-4 h-4" />
                     <span>All Items</span>
                 </div>
             </button>
             {categories.map((cat) => (
               <button key={cat.name} className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 text-sm transition-colors group">
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white">
                     {/* We can map icons later, defaulting to Grid for now if null */}
                     <Grid className="w-4 h-4" />
                     <span>{cat.name}</span>
                  </div>
                  <span className="text-xs text-zinc-400 bg-zinc-100 dark:bg-white/10 px-2 py-0.5 rounded-full">
                     {cat.count}
                  </span>
               </button>
             ))}
          </div>
       </div>

       {/* Contact Widget */}
       <div className="bg-zinc-900 text-white rounded-xl p-6 shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-bl-full -mr-4 -mt-4" />
           
           <h3 className="font-bold text-lg mb-4">Contact Us</h3>
           <div className="space-y-4">
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white border-0">
                 <MessageSquare className="mr-2 h-4 w-4" /> WhatsApp
              </Button>
              <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white hover:text-white">
                 <Phone className="mr-2 h-4 w-4" /> Call Shop
              </Button>
           </div>
       </div>
    </div>
  );
}
