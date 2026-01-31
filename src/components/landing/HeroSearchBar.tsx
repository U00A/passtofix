"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Wrench, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HeroSearchBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'parts' | 'experts'>('parts');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) return;

    if (activeTab === 'parts') {
      router.push(`/marketplace?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push(`/experts?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const placeholders = {
    parts: 'Search for parts, devices, or accessories...',
    experts: 'Find repair experts, technicians, or specialists...'
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'parts' | 'experts')} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="parts" className="gap-2">
            <Wrench className="h-4 w-4" />
            Find Parts
          </TabsTrigger>
          <TabsTrigger value="experts" className="gap-2">
            <Users className="h-4 w-4" />
            Find Experts
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={placeholders[activeTab]}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 h-14 text-lg rounded-full border-2 focus-visible:ring-2 focus-visible:ring-primary"
              />
              <Button
                type="submit"
                size="lg"
                className="absolute right-2 rounded-full px-8"
              >
                Search
              </Button>
            </div>
          </form>

          {/* Quick suggestions */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {activeTab === 'parts' ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('iPhone screen');
                    router.push('/marketplace?q=iPhone+screen');
                  }}
                >
                  iPhone Screen
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('laptop battery');
                    router.push('/marketplace?q=laptop+battery');
                  }}
                >
                  Laptop Battery
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('phone charger');
                    router.push('/marketplace?q=phone+charger');
                  }}
                >
                  Phone Charger
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('phone repair');
                    router.push('/experts?q=phone+repair');
                  }}
                >
                  Phone Repair
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('laptop repair');
                    router.push('/experts?q=laptop+repair');
                  }}
                >
                  Laptop Repair
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery('data recovery');
                    router.push('/experts?q=data+recovery');
                  }}
                >
                  Data Recovery
                </Button>
              </>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
