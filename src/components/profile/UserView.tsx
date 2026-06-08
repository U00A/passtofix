import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ActivityFeed } from './ActivityFeed';

export function UserView({ profile, isOwnProfile }: { profile: any, isOwnProfile: boolean }) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="relative h-48 rounded-xl bg-gradient-to-r from-slate-100 to-gray-200 overflow-hidden">
        {profile?.banner && (
          <img src={profile.banner} alt="Banner" className="w-full h-full object-cover" />
        )}
      </div>

      {/* Profile Info */}
      <div className="px-6 -mt-16 flex flex-col sm:flex-row gap-6 relative z-10">
        <Avatar className="w-32 h-32 border-4 border-gray-200 bg-white">
          <AvatarImage src={profile?.image} />
          <AvatarFallback className="text-2xl">{profile?.name?.charAt(0) || 'U'}</AvatarFallback>
        </Avatar>
        
        <div className="mt-16 sm:mt-0 flex-1 pt-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{profile?.name || 'User Profile'}</h1>
              <p className="text-gray-500">{profile?.email || 'No email provided'}</p>
            </div>
            {isOwnProfile ? (
              <Link href="/settings">
                <Button variant="outline">Edit Profile</Button>
              </Link>
            ) : (
              <Button asChild>
                <Link href={`/chat/${profile.id}`}>Message</Link>
              </Button>
            )}
          </div>
          
          <div className="flex gap-6 mt-4">
            <div className="flex flex-col">
              <span className="text-sm text-gray-500">Level</span>
              <span className="font-semibold text-lg">{profile?.level || 1}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-gray-500">Reputation</span>
              <span className="font-semibold text-lg">{profile?.reputationPoints || 0} pts</span>
            </div>
          </div>

          {profile?.interests && profile.interests.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((interest: string, i: number) => (
                <Badge key={i} variant="secondary">{interest}</Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="activity" className="w-full mt-8">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
          <TabsTrigger value="activity" className="data-[state=active]:border-b-2 data-[state=active]:border-gray-900 rounded-none px-6 py-3">Activity</TabsTrigger>
          <TabsTrigger value="achievements" className="data-[state=active]:border-b-2 data-[state=active]:border-gray-900 rounded-none px-6 py-3">Achievements</TabsTrigger>
        </TabsList>
        <TabsContent value="activity" className="pt-6">
          <ActivityFeed userId={profile.id} />
        </TabsContent>
        <TabsContent value="achievements" className="pt-6">
          <Card>
            <CardContent className="p-8 text-gray-500 text-center">
              No achievements unlocked yet.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
