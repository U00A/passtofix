import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function AdminView({ profile, isOwnProfile }: { profile: any, isOwnProfile: boolean }) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Minimalistic Header */}
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <Avatar className="w-24 h-24 border-4 border-orange-500 bg-white">
          <AvatarImage src={profile?.avatarUrl} />
          <AvatarFallback className="bg-orange-50 text-orange-600 font-bold text-xl">{profile?.name?.charAt(0) || 'A'}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 text-center sm:text-left pt-2">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{profile?.name || 'Admin User'}</h1>
            <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-0 flex items-center gap-1.5 px-3 py-1 mt-1 sm:mt-0">
              <Shield className="w-3.5 h-3.5" />
              {profile?.role === 'SGMHA' ? 'SGMHA TEAM' : 'MODERATOR'}
            </Badge>
          </div>
          <p className="text-gray-500 mt-2">{profile?.email || 'admin@example.com'}</p>
          {!isOwnProfile && (
            <div className="mt-4">
              <Button asChild size="sm" className="bg-orange-500 hover:bg-orange-600 text-white border-0">
                <Link href={`/chat/${profile.id}`}>Message</Link>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="moderation" className="w-full mt-6">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
          <TabsTrigger value="moderation" className="data-[state=active]:border-b-2 data-[state=active]:border-orange-500 data-[state=active]:text-orange-600 rounded-none px-6 py-3 transition-colors">
            Moderation Log
          </TabsTrigger>
          <TabsTrigger value="posts" className="data-[state=active]:border-b-2 data-[state=active]:border-orange-500 data-[state=active]:text-orange-600 rounded-none px-6 py-3 transition-colors">
            Posts
          </TabsTrigger>
        </TabsList>
        <TabsContent value="moderation" className="pt-6">
          <Card>
            <CardContent className="p-8 text-gray-500 text-center">
              No recent moderation actions.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="posts" className="pt-6">
          <Card>
            <CardContent className="p-8 text-gray-500 text-center">
              No admin posts available.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
