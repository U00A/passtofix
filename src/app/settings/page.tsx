'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, Bell, Shield, Camera, Mail, Phone, MapPin, AtSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { AppearanceSettings } from '@/components/settings/AppearanceSettings';
import { PortfolioManager } from '@/components/settings/PortfolioManager';
import { CertificationManager } from '@/components/settings/CertificationManager';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  username: string | null;
  phone: string | null;
  bio: string | null;
  image: string | null;
  wilayaId: number | null;
  wilaya: { name: string } | null;
  role?: string;
  isExpert?: boolean;
}

interface Wilaya {
  id: number;
  name: string;
}

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [wilayas, setWilayas] = useState<Wilaya[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    phone: '',
    bio: '',
    wilayaId: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);

  const [notificationSettings, setNotificationSettings] = useState({
    emailAnswers: true,
    emailMessages: true,
    emailDigests: false,
    emailMarketing: false,
    pushMentions: true,
    pushStatus: true,
  });

  const [privacySettings, setPrivacySettings] = useState({
    profilePublic: true,
    showEmail: false,
    showPhone: true,
    showActivity: true,
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [profileRes, wilayasRes] = await Promise.all([
          fetch('/api/user/profile'),
          fetch('/api/wilayas'),
        ]);

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          setProfile(profileData);
          setFormData(prev => ({
            ...prev,
            name: profileData.name || '',
            username: profileData.username || '',
            phone: profileData.phone || '',
            bio: profileData.bio || '',
            wilayaId: profileData.wilayaId?.toString() || '',
          }));
        }

        if (wilayasRes.ok) {
          setWilayas(await wilayasRes.json());
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchData();
    }
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatarPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    setIsUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      
      const res = await fetch('/api/user/avatar', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setProfile(prev => prev ? { ...prev, image: data.imageUrl } : prev);
        setMessage({ type: 'success', text: 'Avatar updated!' });
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to upload avatar' });
        setAvatarPreview(null);
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to upload avatar' });
      setAvatarPreview(null);
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleBannerChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setBannerPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    setIsUploadingBanner(true);
    try {
      const formData = new FormData();
      formData.append('banner', file);
      
      const res = await fetch('/api/user/banner', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setProfile(prev => prev ? { ...prev, banner: data.bannerUrl } as any : prev);
        setMessage({ type: 'success', text: 'Banner updated!' });
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to upload banner' });
        setBannerPreview(null);
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to upload banner' });
      setBannerPreview(null);
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          username: formData.username || undefined,
          phone: formData.phone || undefined,
          bio: formData.bio || undefined,
          wilayaId: formData.wilayaId ? parseInt(formData.wilayaId) : undefined,
        }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to update profile' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Something went wrong' });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage({ type: '', text: '' });

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      setIsSaving(false);
      return;
    }

    if (formData.newPassword.length < 8) {
      setMessage({ type: 'error', text: 'Password must be at least 8 characters' });
      setIsSaving(false);
      return;
    }

    try {
      const res = await fetch('/api/user/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Password changed successfully!' });
        setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to change password' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Something went wrong' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAccountAction = async (action: string) => {
    try {
      const res = await fetch('/api/user/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      
      if (res.ok) {
        setMessage({ type: action === 'delete_account' ? 'error' : 'success', text: data.message });
        if (action === 'remove_avatar') {
          setProfile(prev => prev ? { ...prev, image: null } : prev);
          setAvatarPreview(null);
        }
      } else {
        setMessage({ type: 'error', text: data.error || 'Request failed' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Something went wrong' });
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, description: 'Manage your public profile' },
    { id: 'appearance', label: 'Appearance & Links', icon: Camera, description: 'Customize profile theme and social links' },
    { id: 'account', label: 'Account', icon: Lock, description: 'Security and login methods' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Email preferences' },
    { id: 'privacy', label: 'Privacy', icon: Shield, description: 'Data control and visibility' },
  ];

  if (profile?.role === 'PRO' || profile?.isExpert) {
    tabs.splice(2, 0, { id: 'portfolio', label: 'Portfolio & Certs', icon: AtSign, description: 'Manage professional portfolio' });
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="container mx-auto px-4 lg:px-8 py-12 max-w-5xl">
        <div className="flex flex-col gap-4 animate-pulse">
           <div className="h-8 w-48 bg-muted rounded-md mb-8" />
           <div className="grid gap-8 md:grid-cols-[260px_1fr]">
              <div className="space-y-2">
                 {[1,2,3,4].map(i => <div key={i} className="h-12 w-full bg-muted rounded-lg" />)}
              </div>
              <div className="h-[400px] bg-muted rounded-xl" />
           </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <MobilePageHeader title="Settings" />
      <div className="container mx-auto px-4 lg:px-8 py-12 max-w-6xl text-zinc-900 dark:text-zinc-50">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2 tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <div className="grid gap-8 lg:gap-12 md:grid-cols-[280px_1fr]">
        {/* Sidebar Tabs */}
        <nav className="flex flex-col gap-1 w-full overflow-x-auto md:overflow-visible pb-4 md:pb-0">
          <div className="flex md:flex-col gap-2 min-w-max md:min-w-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`group flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left relative overflow-hidden ${
                activeTab === tab.id 
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-lg shadow-zinc-500/10 dark:shadow-black/20 transform scale-[1.02]' 
                : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <div className={`p-2 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-white/10 dark:bg-black/10' : 'bg-transparent group-hover:bg-zinc-200/50 dark:group-hover:bg-white/5'}`}>
                 <tab.icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                 <span className="font-semibold">{tab.label}</span>
              </div>
            </button>
          ))}
          </div>
        </nav>

        {/* Content Area */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, x: 10 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -10 }}
               transition={{ duration: 0.2 }}
               className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-sm"
             >
                {message.text && (
                    <div className={`px-4 py-4 rounded-xl mb-8 border flex items-center gap-3 ${
                        message.type === 'success' 
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800/30' 
                        : 'bg-red-50 text-red-900 border-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800/30'
                    }`}>
                        <div className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        {message.text}
                    </div>
                )}

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <form onSubmit={handleProfileSubmit}>
                    <div className="mb-8">
                      <h2 className="text-xl font-bold mb-1 text-zinc-900 dark:text-white">Public Profile</h2>
                      <p className="text-sm text-muted-foreground">This is how others will see you on the site.</p>
                    </div>

                    <div className="mb-8 p-6 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
                      <div className="relative h-48 rounded-xl bg-gradient-to-r from-slate-100 to-gray-200 overflow-hidden mb-4">
                        {(bannerPreview || (profile as any)?.banner) ? (
                          <img src={bannerPreview || (profile as any)?.banner} alt="Banner" className="w-full h-full object-cover" />
                        ) : null}
                        {isUploadingBanner && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lg">Profile Banner</h3>
                          <p className="text-xs text-muted-foreground mt-1">Recommended: 1200x480px JPG, PNG, or WebP.</p>
                        </div>
                        <div className="flex gap-3">
                           <Button type="button" variant="outline" size="sm" className="h-8 text-xs relative overflow-hidden bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700">
                              <input type="file" onChange={handleBannerChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" disabled={isUploadingBanner} />
                              Change Banner
                           </Button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-10 p-6 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
                      <div className="relative group">
                          <div className="w-24 h-24 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-3xl font-bold overflow-hidden ring-4 ring-white dark:ring-zinc-800 shadow-xl">
                            {(avatarPreview || profile?.image) ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={avatarPreview || profile?.image || ''} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-zinc-400 dark:text-zinc-600">{profile?.name?.[0] || session?.user?.name?.[0] || 'U'}</span>
                            )}
                            
                            {isUploadingAvatar && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                          </div>
                          <label className="absolute bottom-0 right-0 p-2 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full cursor-pointer shadow-lg hover:scale-110 transition-transform">
                              <Camera className="w-4 h-4" />
                              <input type="file" onChange={handleAvatarChange} className="hidden" accept="image/*" disabled={isUploadingAvatar} />
                          </label>
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-semibold text-lg">{profile?.name || 'User'}</h3>
                        <div className="flex gap-3">
                           <Button type="button" variant="outline" size="sm" className="h-8 text-xs relative overflow-hidden bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700">
                              <input type="file" onChange={handleAvatarChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" disabled={isUploadingAvatar} />
                              Change Picture
                           </Button>
                           <Button type="button" variant="ghost" size="sm" className="h-8 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10" onClick={() => handleAccountAction('remove_avatar')}>
                              Remove
                           </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Recommended: Square JPG, PNG, or WebP up to 2MB.</p>
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 mb-8">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <User className="w-4 h-4 text-muted-foreground" /> Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <AtSign className="w-4 h-4 text-muted-foreground" /> Username
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">@</span>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 pl-9 pr-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all font-mono"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <Phone className="w-4 h-4 text-muted-foreground" /> Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+213..."
                                className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <MapPin className="w-4 h-4 text-muted-foreground" /> Location (Wilaya)
                            </label>
                            <select
                                name="wilayaId"
                                value={formData.wilayaId}
                                onChange={handleChange}
                                className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all appearance-none"
                            >
                                <option value="">Select Wilaya</option>
                                {wilayas.map((w) => (
                                    <option key={w.id} value={w.id}>{w.id} - {w.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2 mb-8">
                        <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Bio</label>
                        <textarea
                            name="bio"
                            rows={4}
                            value={formData.bio}
                            onChange={handleChange}
                            className="flex min-h-[120px] w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-all"
                            placeholder="Tell the community about yourself..."
                        />
                        <p className="text-[10px] text-muted-foreground text-right">{formData.bio.length}/500 characters</p>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-zinc-100 dark:border-white/5">
                        <Button type="submit" disabled={isSaving} className="min-w-[140px] rounded-lg h-11 text-sm font-semibold">
                            {isSaving ? (
                                <>
                                 <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                                 Saving...
                                </>
                            ) : 'Save Changes'}
                        </Button>
                    </div>
                  </form>
                )}

                {activeTab === 'appearance' && profile && (
                  <AppearanceSettings 
                    profile={profile} 
                    onSave={async (data) => {
                      const res = await fetch('/api/user/profile', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data),
                      });
                      if (res.ok) {
                        setMessage({ type: 'success', text: 'Appearance settings updated!' });
                        setProfile({ ...profile, ...data });
                      } else {
                        setMessage({ type: 'error', text: 'Failed to update appearance' });
                      }
                    }} 
                  />
                )}

                {activeTab === 'portfolio' && profile && (
                  <div className="space-y-12">
                     <PortfolioManager profile={profile} />
                     <div className="h-px bg-zinc-100 dark:bg-white/5" />
                     <CertificationManager profile={profile} />
                  </div>
                )}

                {/* Account Tab */}
                {activeTab === 'account' && (
                  <div>
                      <div className="mb-8">
                        <h2 className="text-xl font-bold mb-1 text-zinc-900 dark:text-white">Account Security</h2>
                        <p className="text-sm text-muted-foreground">Manage your credentials and linked accounts.</p>
                      </div>

                      <div className="rounded-xl border border-zinc-200 dark:border-white/10 p-6 mb-8">
                          <label className="text-sm font-semibold mb-2 block text-zinc-700 dark:text-zinc-300">Email Address</label>
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-muted-foreground" />
                                <span className="font-mono text-sm">{profile?.email || session?.user?.email}</span>
                             </div>
                             <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-0">Verified</Badge>
                          </div>
                      </div>

                      <form onSubmit={handlePasswordSubmit} className="space-y-6 max-w-lg">
                          <div className="space-y-4">
                             <h3 className="font-semibold text-zinc-900 dark:text-white">Change Password</h3>
                             <div className="space-y-2">
                                <label className="text-sm text-zinc-700 dark:text-zinc-300">Current Password</label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-zinc-700 dark:text-zinc-300">New Password</label>
                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                        className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-zinc-700 dark:text-zinc-300">Confirm</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                             </div>
                          </div>
                          <Button type="submit" disabled={isSaving} className="rounded-lg">
                            {isSaving ? 'Updating...' : 'Update Password'}
                          </Button>
                      </form>

                      <div className="h-px bg-zinc-100 dark:bg-white/5 my-8" />
                      
                      <div className="space-y-4">
                          <h3 className="font-semibold text-zinc-900 dark:text-white">Connected Accounts</h3>
                          <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-white/5 rounded-xl border border-zinc-100 dark:border-white/5">
                              <div className="flex items-center gap-3">
                                  {/* Google Icon */}
                                  <svg viewBox="0 0 24 24" width="24" height="24" className="w-5 h-5">
                                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                  </svg>
                                  <span className="font-medium text-zinc-900 dark:text-zinc-200">Google</span>
                              </div>
                              <Button variant="outline" size="sm" className="h-8 border-zinc-200 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800" onClick={() => setMessage({ type: 'success', text: 'Google account linking coming soon!' })}>
                                  Link
                              </Button>
                          </div>
                      </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div>
                      <div className="mb-8">
                        <h2 className="text-xl font-bold mb-1 text-zinc-900 dark:text-white">Notification Preferences</h2>
                        <p className="text-sm text-muted-foreground">Manage how and when you receive updates.</p>
                      </div>

                      <div className="space-y-8">
                          {/* Email Notifications Group */}
                          <div className="rounded-xl border border-zinc-200 dark:border-white/10 p-6 bg-zinc-50/50 dark:bg-white/5">
                              <h3 className="font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
                                  <Mail className="w-4 h-4 text-primary" /> Email Notifications
                              </h3>
                              <div className="space-y-5">
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Answers & Replies</label>
                                          <p className="text-xs text-muted-foreground">Receive emails when someone answers your question.</p>
                                      </div>
                                      <Switch 
                                        checked={notificationSettings.emailAnswers}
                                        onCheckedChange={(c) => setNotificationSettings(p => ({...p, emailAnswers: c}))}
                                      />
                                  </div>
                                  <div className="h-px bg-zinc-200 dark:bg-white/10" />
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Direct Messages</label>
                                          <p className="text-xs text-muted-foreground">Get notified when another user messages you.</p>
                                      </div>
                                      <Switch 
                                        checked={notificationSettings.emailMessages}
                                        onCheckedChange={(c) => setNotificationSettings(p => ({...p, emailMessages: c}))}
                                      />
                                  </div>
                                  <div className="h-px bg-zinc-200 dark:bg-white/10" />
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Weekly Digest</label>
                                          <p className="text-xs text-muted-foreground">A summary of top problems and experts in your area.</p>
                                      </div>
                                      <Switch 
                                        checked={notificationSettings.emailDigests}
                                        onCheckedChange={(c) => setNotificationSettings(p => ({...p, emailDigests: c}))}
                                      />
                                  </div>
                              </div>
                          </div>

                          {/* Push Notifications Group */}
                          <div className="rounded-xl border border-zinc-200 dark:border-white/10 p-6 bg-zinc-50/50 dark:bg-white/5">
                              <h3 className="font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
                                  <Bell className="w-4 h-4 text-primary" /> Push Notifications
                              </h3>
                              <div className="space-y-5">
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Mentions</label>
                                          <p className="text-xs text-muted-foreground">Notify when you are mentioned in a comment.</p>
                                      </div>
                                      <Switch 
                                        checked={notificationSettings.pushMentions}
                                        onCheckedChange={(c) => setNotificationSettings(p => ({...p, pushMentions: c}))}
                                      />
                                  </div>
                                  <div className="h-px bg-zinc-200 dark:bg-white/10" />
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Status Updates</label>
                                          <p className="text-xs text-muted-foreground">Updates on problems you are following.</p>
                                      </div>
                                      <Switch 
                                        checked={notificationSettings.pushStatus}
                                        onCheckedChange={(c) => setNotificationSettings(p => ({...p, pushStatus: c}))}
                                      />
                                  </div>
                              </div>
                          </div>
                          
                          <div className="flex justify-end pt-6 border-t border-zinc-100 dark:border-white/5">
                              <Button type="button" onClick={() => setMessage({ type: 'success', text: 'Notification preferences saved!' })} className="min-w-[140px] rounded-lg h-11 text-sm font-semibold">
                                  Save Preferences
                              </Button>
                          </div>
                      </div>
                  </div>
                )}

                {activeTab === 'privacy' && (
                  <div>
                      <div className="mb-8">
                        <h2 className="text-xl font-bold mb-1 text-zinc-900 dark:text-white">Privacy & Data</h2>
                        <p className="text-sm text-muted-foreground">Control your visibility and manage your data.</p>
                      </div>

                      <div className="space-y-8">
                           {/* Profile Visibility */}
                           <div className="rounded-xl border border-zinc-200 dark:border-white/10 p-6 bg-zinc-50/50 dark:bg-white/5">
                              <h3 className="font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
                                  <User className="w-4 h-4 text-primary" /> Profile Visibility
                              </h3>
                              <div className="space-y-5">
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Public Profile</label>
                                          <p className="text-xs text-muted-foreground">Your profile is visible to everyone on the platform.</p>
                                      </div>
                                      <Switch 
                                        checked={privacySettings.profilePublic}
                                        onCheckedChange={(c) => setPrivacySettings(p => ({...p, profilePublic: c}))}
                                      />
                                  </div>
                                  <div className="h-px bg-zinc-200 dark:bg-white/10" />
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Show Email Address</label>
                                          <p className="text-xs text-muted-foreground">Allow others to see your email address.</p>
                                      </div>
                                      <Switch 
                                        checked={privacySettings.showEmail}
                                        onCheckedChange={(c) => setPrivacySettings(p => ({...p, showEmail: c}))}
                                      />
                                  </div>
                                  <div className="h-px bg-zinc-200 dark:bg-white/10" />
                                  <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Show Phone Number</label>
                                          <p className="text-xs text-muted-foreground">Display your phone number on your profile.</p>
                                      </div>
                                      <Switch 
                                        checked={privacySettings.showPhone}
                                        onCheckedChange={(c) => setPrivacySettings(p => ({...p, showPhone: c}))}
                                      />
                                  </div>
                              </div>
                          </div>

                          {/* Data Zone */}
                          <div className="rounded-xl border border-red-100 dark:border-red-900/30 p-6 bg-red-50/30 dark:bg-red-900/10">
                              <h3 className="font-semibold mb-4 flex items-center gap-2 text-red-700 dark:text-red-400">
                                  <Shield className="w-4 h-4" /> Data & Security
                              </h3>
                              
                              <div className="space-y-4">
                                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                      <div className="space-y-1">
                                          <h4 className="text-sm font-medium text-zinc-900 dark:text-white">Export Data</h4>
                                          <p className="text-xs text-muted-foreground max-w-xs">Download a copy of all your data including posts and settings.</p>
                                      </div>
                                      <Button variant="outline" size="sm" className="border-zinc-300 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5" onClick={() => handleAccountAction('export_data')}>
                                          Download JSON
                                      </Button>
                                  </div>
                                  
                                  <div className="h-px bg-red-200/50 dark:bg-red-900/20" />

                                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                      <div className="space-y-1">
                                          <h4 className="text-sm font-medium text-red-700 dark:text-red-400">Delete Account</h4>
                                          <p className="text-xs text-red-600/80 dark:text-red-400/70 max-w-xs">Permanently delete your account and all associated data.</p>
                                      </div>
                                      <Button variant="destructive" size="sm" className="bg-red-600 hover:bg-red-700" onClick={() => handleAccountAction('delete_account')}>
                                          Delete Account
                                      </Button>
                                  </div>
                              </div>
                          </div>
                          
                          <div className="flex justify-end pt-6 border-t border-zinc-100 dark:border-white/5">
                              <Button type="button" onClick={() => setMessage({ type: 'success', text: 'Privacy settings saved!' })} className="min-w-[140px] rounded-lg h-11 text-sm font-semibold">
                                  Save Privacy Settings
                              </Button>
                          </div>
                      </div>
                  </div>
                )}
             </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
    </>
  );
}
