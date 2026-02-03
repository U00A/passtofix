import { PostCard } from "@/components/ui/post-card";
import Header from "@/components/layout/Header";
import { Users, Filter, Plus, Flame, Clock, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function CommunityPage() {
  const mockPosts = [
    {
      id: 1,
      author: {
        name: "Amine Tech",
        handle: "@amine_repair",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
      },
      content: "Just solved a persistent boot loop issue on a Samsung S21. It was a faulty capacitor near the power IC. Great to have the schematics from PassToFix! 💎💻",
      image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1200&q=80",
      timestamp: "12m",
      likes: 45,
      comments: 8
    },
    {
      id: 2,
      author: {
        name: "Yassine DZ",
        handle: "@yassine_elec",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
      },
      content: "Looking for a donor board for an iPhone 13 Pro Max. Need the cellular baseband components. If anyone has a dead board for sale, please DM me! 📱🚀",
      image: "https://images.unsplash.com/photo-1621333100656-7f41de821b38?w=1200&q=80",
      timestamp: "1h",
      likes: 12,
      comments: 3
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-violet-500/30">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Sidebar */}
          <div className="lg:w-1/4 hidden lg:block space-y-6">
            <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-2">
                   <Users className="w-5 h-5 text-violet-500" /> Community
                </h3>
                <nav className="space-y-2">
                   <Link href="/community" className="flex items-center gap-3 p-3 rounded-2xl bg-violet-600 text-white font-bold text-sm shadow-lg shadow-violet-600/20">
                      <Flame className="w-4 h-4" /> Popular Posts
                   </Link>
                   <Link href="/community/latest" className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-all font-bold text-sm">
                      <Clock className="w-4 h-4" /> Latest
                   </Link>
                   <Link href="/community/trending" className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-all font-bold text-sm">
                      <TrendingUp className="w-4 h-4" /> Trending
                   </Link>
                </nav>
            </div>

            <div className="p-6 rounded-[2rem] border border-dashed border-white/10 text-center">
               <p className="text-sm text-white/40 mb-4 font-medium">Have an issue you can&apos;t solve?</p>
               <Link href="/problems/new" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                  <Plus className="w-4 h-4" /> Ask Community
               </Link>
            </div>
          </div>

          {/* Feed */}
          <div className="lg:w-2/4 flex-1">
            <div className="flex items-center justify-between mb-8">
               <h2 className="text-3xl font-black tracking-tighter uppercase">Feed<span className="text-violet-500">_</span></h2>
               <button className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white/60 hover:text-white">
                  <Filter className="w-5 h-5" />
               </button>
            </div>

            <div className="space-y-6">
               {mockPosts.map((post) => (
                 <PostCard 
                   key={post.id}
                   author={post.author}
                   content={post.content}
                   image={post.image}
                   timestamp={post.timestamp}
                   likes={post.likes}
                   comments={post.comments}
                 />
               ))}
               
               {/* Default instance from user request */}
               <PostCard />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-1/4 hidden lg:block space-y-6">
            <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <h3 className="text-sm font-black uppercase tracking-widest text-white/40 mb-6">Expert Contributors</h3>
                <div className="space-y-4">
                   {[1, 2, 3].map((i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/20" />
                        <div className="flex-1">
                           <div className="h-2.5 w-20 bg-white/10 rounded-full mb-1.5" />
                           <div className="h-2 w-12 bg-white/5 rounded-full" />
                        </div>
                        <div className="px-2 py-1 rounded-md bg-violet-500/10 text-[10px] font-bold text-violet-500 uppercase tracking-widest">Top</div>
                     </div>
                   ))}
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
