import { Button } from '@/components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import prisma from '@/lib/prisma';
import Image from 'next/image';

import { auth } from '@/lib/auth';

async function getInventory() {
    const session = await auth();
    if (!session?.user?.id) return [];
    
    const user = await prisma.user.findUnique({
        where: { id: session.user.id }
    });
    
    if (!user) return [];

    return await prisma.marketplaceItem.findMany({
        where: { sellerId: user.id },
        orderBy: { createdAt: 'desc' },
        include: { images: true }
    });
}

export default async function InventoryPage() {
  const items = await getInventory();

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <div>
             <h1 className="text-2xl font-bold tracking-tight">Inventory Manager</h1>
             <p className="text-zinc-500">Manage your stock, prices, and availability.</p>
          </div>
          <Button>
             <Plus className="mr-2 h-4 w-4" /> Add New Item
          </Button>
       </div>

       {/* Toolbar */}
       <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
          <div className="relative flex-1 max-w-sm">
             <Filter className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
             <Input placeholder="Search inventory..." className="pl-9 bg-zinc-50 dark:bg-black" />
          </div>
          {/* Add more filters here later */}
       </div>

       {/* Table Header */}
       <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <table className="w-full text-sm text-left">
             <thead className="bg-zinc-50 dark:bg-zinc-800 text-zinc-500 font-medium">
                <tr>
                   <th className="px-6 py-3">Item</th>
                   <th className="px-6 py-3">Category</th>
                   <th className="px-6 py-3">Stock</th>
                   <th className="px-6 py-3">Price</th>
                   <th className="px-6 py-3">Status</th>
                   <th className="px-6 py-3 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {items.length === 0 ? (
                    <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                            No items found. Click &quot;Add New Item&quot; to start selling.
                        </td>
                    </tr>
                ) : (
                    items.map((item) => (
                        <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <div className="relative w-10 h-10 rounded-md overflow-hidden bg-zinc-100 flex-shrink-0">
                                     {item.images[0] ? (
                                         <Image src={item.images[0].url} alt={item.title} fill className="object-cover" />
                                     ) : (
                                         <div className="w-full h-full bg-zinc-200" />
                                     )}
                                 </div>
                                 <span className="font-medium truncate max-w-[200px]">{item.title}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-zinc-500">N/A</td> {/* Need to include category */}
                           <td className="px-6 py-4">{item.quantity}</td>
                           <td className="px-6 py-4 font-mono">{item.price.toLocaleString()} DA</td>
                           <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-zinc-100 text-zinc-500'}`}>
                                 {item.status}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="sm">Edit</Button>
                           </td>
                        </tr>
                    ))
                )}
             </tbody>
          </table>
       </div>
    </div>
  );
}
