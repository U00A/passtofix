'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { toast } from 'sonner';

// Import our new heavily customized profile views
import { UserView } from '@/components/profile/UserView';
import { ExpertView } from '@/components/profile/ExpertView';
import { BusinessView } from '@/components/profile/BusinessView';
import { AdminView } from '@/components/profile/AdminView';

export default function ProfilePage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const isOwnProfile = session?.user?.id === id;

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch(`/api/user/profile?id=${id}`);
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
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

  // --- Profile Router Logic ---
  let ViewComponent = UserView;

  if (profile.role === 'ADMIN' || profile.role === 'MODERATOR') {
    ViewComponent = AdminView;
  } else if (profile.role === 'BUSINESS' || profile.role === 'VENDOR') {
    ViewComponent = BusinessView;
  } else if (profile.role === 'PRO' || profile.isExpert) {
    ViewComponent = ExpertView;
  }

  return (
    <>
      <MobilePageHeader fallbackHref="/" />
      <ViewComponent profile={profile} isOwnProfile={isOwnProfile} />
    </>
  );
}
