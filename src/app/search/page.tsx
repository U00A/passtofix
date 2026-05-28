'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Package, MessageCircle, User, ArrowRight, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials, formatPrice } from '@/lib/utils';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

interface SearchResults {
  problems: {
    id: string;
    title: string;
    createdAt: string;
    category: { name: string };
    author: { name: string; image: string | null };
  }[];
  marketplaceItems: {
    id: string;
    title: string;
    price: number;
    condition: string;
    createdAt: string;
  }[];
  users: {
    id: string;
    name: string | null;
    image: string | null;
    username: string | null;
  }[];
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const [results, setResults] = useState<SearchResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'problems' | 'items' | 'users'>('all');

  useEffect(() => {
    if (!query) {
      setResults({ problems: [], marketplaceItems: [], users: [] });
      return;
    }

    const fetchResults = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        } else {
          setResults({ problems: [], marketplaceItems: [], users: [] });
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    const timerId = setTimeout(() => {
        fetchResults();
    }, 300); // 300ms debounce

    return () => clearTimeout(timerId);
  }, [query]);

  const renderTabs = () => (
    <div className="flex bg-muted/50 p-1 rounded-xl mb-8 overflow-x-auto no-scrollbar">
      <TabButton
        active={activeTab === 'all'}
        onClick={() => setActiveTab('all')}
        label="All Results"
      />
      <TabButton
        active={activeTab === 'problems'}
        onClick={() => setActiveTab('problems')}
        label={`Problems (${results?.problems?.length || 0})`}
        icon={<MessageCircle className="w-4 h-4" />}
      />
      <TabButton
        active={activeTab === 'items'}
        onClick={() => setActiveTab('items')}
        label={`Marketplace (${results?.marketplaceItems?.length || 0})`}
        icon={<Package className="w-4 h-4" />}
      />
      <TabButton
        active={activeTab === 'users'}
        onClick={() => setActiveTab('users')}
        label={`Users (${results?.users?.length || 0})`}
        icon={<User className="w-4 h-4" />}
      />
    </div>
  );

  return (
    <>
      <MobilePageHeader title="Search Results" fallbackHref="/" />
      <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">
        <div className="mb-6">
          <h1 className="text-3xl font-bold font-mono tracking-tighter">
            {query ? (
              <>
                <span className="text-muted-foreground mr-2">Search results for:</span>
                "{query}"
              </>
            ) : null}
          </h1>
        </div>

        {query && renderTabs()}

        {!query ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mb-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary opacity-80">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3">What are you looking for?</h2>
            <p className="text-muted-foreground max-w-[500px] mb-8">
              Search the SGMHA platform for electronics parts, community problems, expert solutions, or specific users.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl">
              {[
                { label: 'Components', icon: <Package className="w-5 h-5 mb-2" /> },
                { label: 'Problems', icon: <MessageCircle className="w-5 h-5 mb-2" /> },
                { label: 'Experts', icon: <User className="w-5 h-5 mb-2" /> },
                { label: 'Solutions', icon: <ArrowRight className="w-5 h-5 mb-2" /> },
              ].map((suggestion) => (
                <div key={suggestion.label} className="bg-card border border-border rounded-xl p-4 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors cursor-default">
                  {suggestion.icon}
                  <span className="text-sm font-medium">{suggestion.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !results ? null : (
          <div className="space-y-12">
            {/* Problems Section */}
            {(activeTab === 'all' || activeTab === 'problems') && (
              <div>
                {(activeTab === 'all' && results.problems.length > 0) && (
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-blue-500" />
                    Community Problems
                  </h2>
                )}
                {results.problems.length === 0 && activeTab === 'problems' ? (
                  <EmptyState message="No problems found." />
                ) : (
                  <div className="grid gap-4">
                    {results.problems.map((p) => (
                      <Link key={p.id} href={`/problems/${p.id}`} className="group bg-card border border-border rounded-xl p-5 hover:border-blue-500/50 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg group-hover:text-blue-500 transition-colors line-clamp-1">{p.title}</h3>
                          <span className="text-xs bg-muted px-2 py-1 rounded-md ml-4 shrink-0">{p.category.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Avatar className="w-5 h-5">
                              <AvatarImage src={p.author.image || undefined} />
                              <AvatarFallback>{getInitials(p.author.name)}</AvatarFallback>
                            </Avatar>
                            <span>{p.author.name}</span>
                          </div>
                          <span>•</span>
                          <span>{formatDistanceToNow(new Date(p.createdAt), { addSuffix: true })}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Marketplace Items Section */}
            {(activeTab === 'all' || activeTab === 'items') && (
              <div>
                {(activeTab === 'all' && results.marketplaceItems.length > 0) && (
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-500" />
                    Marketplace Items
                  </h2>
                )}
                {results.marketplaceItems.length === 0 && activeTab === 'items' ? (
                  <EmptyState message="No marketplace items found." />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {results.marketplaceItems.map((item) => (
                      <Link key={item.id} href={`/marketplace/${item.id}`} className="group bg-card border border-border rounded-xl p-5 hover:border-green-500/50 hover:shadow-md transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2 gap-4">
                            <h3 className="font-semibold text-lg group-hover:text-green-500 transition-colors line-clamp-2">{item.title}</h3>
                            <span className="font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-lg shrink-0">
                              {formatPrice(item.price)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 ext-sm text-muted-foreground">
                           <span className="text-xs">{item.condition.replace('_', ' ')}</span>
                          <span className="text-xs">{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Users Section */}
            {(activeTab === 'all' || activeTab === 'users') && (
              <div>
                {(activeTab === 'all' && results.users.length > 0) && (
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-500" />
                    Users
                  </h2>
                )}
                {results.users.length === 0 && activeTab === 'users' ? (
                  <EmptyState message="No users found." />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {results.users.map((user) => (
                      <Link key={user.id} href={`/profile/${user.id}`} className="group bg-card border border-border rounded-xl p-4 hover:border-purple-500/50 hover:shadow-md transition-all flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user.image || undefined} />
                          <AvatarFallback className="text-lg bg-primary/10 text-primary">{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate group-hover:text-purple-500 transition-colors">{user.name}</h3>
                          <p className="text-xs text-muted-foreground truncate">@{user.username || 'user'}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-purple-500 transition-colors shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'all' && results.problems.length === 0 && results.marketplaceItems.length === 0 && results.users.length === 0 && (
              <EmptyState message="No results found for your query. Try different keywords." />
            )}
          </div>
        )}
      </div>
    </>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
  icon?: React.ReactNode;
}

function TabButton({ active, onClick, label, icon }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-1 sm:flex-none justify-center ${
        active 
          ? 'bg-background text-foreground shadow-sm ring-1 ring-border' 
          : 'text-muted-foreground hover:text-foreground hover:bg-muted/80'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="bg-muted/30 border border-dashed border-border rounded-xl p-8 text-center text-muted-foreground">
      {message}
    </div>
  );
}
