'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { followUser, unfollowUser } from '@/lib/actions/follow-actions';
import { toast } from 'sonner';


interface UserProfile {
  id: string;
  name: string | null;
  username: string | null;
  image: string | null;
  bio: string | null;
  reputationPoints: number;
  level: number;
  role: string | null;
  createdAt: string;
  wilaya: { name: string } | null;
  stats: {
    problems: number;
    answers: number;
    helpfulVotes: number;
    listings: number;
    followers: number;
    following: number;
  };
  isFollowing?: boolean;
}

import { Store, Briefcase, UserPlus, UserCheck, Users } from 'lucide-react';

export default function ProfilePage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [loadingFollow, setLoadingFollow] = useState(false);

  const isOwnProfile = session?.user?.id === id;

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch(`/api/user/profile?id=${id}`);
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
          setIsFollowing(!!data.isFollowing);
        } else {
          setError('Profile not found');
        }
      } catch {
        setError('Failed to load profile');
      } finally {
        setIsLoading(false);
      }
    }
    
    if (id) {
      fetchProfile();
    }
  }, [id]);

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleFollow = async () => {
    if (!profile) return;
    setLoadingFollow(true);
    try {
      if (isFollowing) {
        await unfollowUser(profile.id);
        setIsFollowing(false);
        setProfile(prev => prev ? { ...prev, stats: { ...prev.stats, followers: prev.stats.followers - 1 } } : prev);
        toast.success('Unfollowed');
      } else {
        await followUser(profile.id);
        setIsFollowing(true);
        setProfile(prev => prev ? { ...prev, stats: { ...prev.stats, followers: prev.stats.followers + 1 } } : prev);
        toast.success('Following!');
      }
    } catch (error) {
      toast.error('Failed to update follow status');
    } finally {
      setLoadingFollow(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-[900px]">
        <div className="text-center py-16 text-muted-foreground">Loading profile...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-[900px]">
        <div className="text-center py-16 text-muted-foreground">
          <h2 className="text-xl font-bold text-foreground mb-2">Profile Not Found</h2>
          <p className="mb-4">{error || 'The user you are looking for does not exist.'}</p>
          <Link href="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <MobilePageHeader fallbackHref="/" />
      <div className="container mx-auto px-4 py-8 max-w-[900px]">
      {/* Profile Header */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
        <div className="h-[150px] bg-gradient-to-br from-primary-500 to-primary-700 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
        
        <div className="p-6 pt-0 flex flex-wrap items-start gap-4">
          <div className="relative -mt-[50px]">
            {profile.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.image} alt="" className="w-[100px] h-[100px] rounded-full border-4 border-card object-cover" />
            ) : (
              <div className="w-[100px] h-[100px] rounded-full border-4 border-card bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center text-2xl font-bold">
                {getInitials(profile.name)}
              </div>
            )}
            {profile.level >= 5 && (
              <span className="absolute bottom-1 right-1 bg-primary rounded-full w-7 h-7 flex items-center justify-center text-sm shadow-md" title={`Level ${profile.level}`}>
                ⭐
              </span>
            )}
          </div>
          
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-2xl font-bold mb-1">{profile.name || 'Anonymous User'}</h1>
            {profile.username && (
              <p className="text-base text-primary-600 mb-2">@{profile.username}</p>
            )}
            {profile.bio && (
              <p className="text-muted-foreground mb-3 leading-relaxed">{profile.bio}</p>
            )}
            
            <div className="flex flex-wrap gap-4 mb-4">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                {profile.stats.followers} <span className="text-muted-foreground font-normal">Followers</span>
              </span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                {profile.stats.following} <span className="text-muted-foreground font-normal">Following</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              {profile.wilaya && (
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {profile.wilaya.name}
                </span>
              )}
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Joined {new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
          
          
          <div className="flex flex-col gap-2 mt-auto self-start">
            {isOwnProfile ? (
              <Link href="/settings" className="btn btn-secondary flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit Profile
              </Link>
            ) : (
              <button 
                onClick={handleFollow}
                disabled={loadingFollow}
                className={`btn flex items-center gap-2 ${isFollowing ? 'btn-secondary text-foreground' : 'btn-primary'}`}
              >
                {isFollowing ? (
                  <><UserCheck className="w-4 h-4" /> Following</>
                ) : (
                  <><UserPlus className="w-4 h-4" /> Follow</>
                )}
              </button>
            )}

            {/* Shop Actions */}
            {(profile.role === 'VENDOR' || profile.role === 'BUSINESS') && (
              <>
                {isOwnProfile ? (
                  <Link href="/dashboard/business" className="btn btn-primary flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Manage Business
                  </Link>
                ) : (
                  <Link href={`/shops/${profile.username || '#'}`} className="btn btn-primary flex items-center gap-2">
                    <Store className="w-4 h-4" />
                    Visit Shop
                  </Link>
                )}
              </>
            )}
            
            {/* Become a Seller CTA for non-vendors */}
            {isOwnProfile && profile.role !== 'VENDOR' && profile.role !== 'BUSINESS' && (
               <Link href="/dashboard/business" className="btn btn-outline flex items-center gap-2 border-dashed">
                 <Store className="w-4 h-4" />
                 Become a Seller
               </Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.stats.problems}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Questions</span>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.stats.answers}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Answers</span>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.stats.helpfulVotes}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Helpful</span>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.stats.listings}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Listings</span>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.reputationPoints}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Rep Points</span>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <span className="block text-2xl font-bold text-primary-600">{profile.level}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Level</span>
        </div>
      </div>

      {/* Activity Section */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="text-center py-8 text-muted-foreground">
          <p className="mb-4">No recent activity to show</p>
          {isOwnProfile && (
            <Link href="/problems/new" className="btn btn-primary btn-sm">
              Ask Your First Question
            </Link>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
