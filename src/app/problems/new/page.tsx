'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import FileUpload from '@/components/ui/FileUpload';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { 
  AlertCircle, CheckCircle2, HelpCircle,
  Smartphone, Laptop, Home, Gamepad2, Zap, Wrench, Headphones, Package, type LucideIcon
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
}

const tips = [
  'Be specific about your device model and problem',
  'Include what you\'ve already tried',
  'Add photos if possible - they help a lot!',
  'Mention when the problem started',
  'Include any error messages you see',
];

export default function NewProblemPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    content: '',
    imageUrl: '',
    tags: [] as string[],
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [usageLimits, setUsageLimits] = useState<{
    canCreate: boolean;
    current: number;
    max: number;
    remaining: number;
  } | null>(null);
  const [isLoadingLimits, setIsLoadingLimits] = useState(true);

  const iconMap: Record<string, LucideIcon> = {
    'mobile-devices': Smartphone,
    'computers': Laptop,
    'home-appliances': Home,
    'entertainment': Gamepad2,
    'power-charging': Zap,
    'tools': Wrench,
    'audio': Headphones,
    'other': Package
  };

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/categories');
        if (res.ok) {
          const data = await res.json();
          setCategories(data);
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    }
    fetchCategories();
  }, []);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/problems/new');
    }
  }, [status, router]);

  // Fetch usage limits
  useEffect(() => {
    async function fetchLimits() {
      if (!session?.user) return;
      
      try {
        const res = await fetch('/api/usage-limits');
        if (res.ok) {
          const data = await res.json();
          setUsageLimits(data.problems);
        }
      } catch (error) {
        console.error('Failed to fetch usage limits:', error);
      } finally {
        setIsLoadingLimits(false);
      }
    }
    fetchLimits();
  }, [session]);

  // Load draft on mount
  useEffect(() => {
    async function loadDraft() {
        if (!session?.user) return;
        try {
            const res = await fetch('/api/drafts?type=PROBLEM');
            if (res.ok) {
                const draft = await res.json();
                if (draft?.content) {
                    const data = JSON.parse(draft.content);
                    setFormData(prev => ({ ...prev, ...data }));
                    setSuccessMessage('Draft loaded!');
                    setTimeout(() => setSuccessMessage(''), 3000);
                }
            }
        } catch (e) {
            console.error("Failed to load draft", e);
        }
    }
    loadDraft();
  }, [session]);

  // Auto-save draft
  useEffect(() => {
     if (!session?.user) return;
     const timeoutId = setTimeout(async () => {
         if (!formData.title && !formData.content) return;
         try {
             await fetch('/api/drafts', {
                 method: 'POST',
                 body: JSON.stringify({
                     type: 'PROBLEM',
                     content: JSON.stringify(formData)
                 })
             });
         } catch (e) {
             console.error("Failed to save draft", e);
         }
     }, 2000);

     return () => clearTimeout(timeoutId);
  }, [formData, session]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const selectCategory = (categoryId: string) => {
    setFormData(prev => ({ ...prev, categoryId }));
    if (errors.categoryId) {
      setErrors(prev => ({ ...prev, categoryId: '' }));
    }
  };

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim().toLowerCase();
    if (trimmedTag && !formData.tags.includes(trimmedTag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, trimmedTag] }));
    }
    setTagInput('');
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    } else if (e.key === 'Backspace' && !tagInput && formData.tags.length > 0) {
      removeTag(formData.tags[formData.tags.length - 1]);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.categoryId) newErrors.categoryId = 'Please select a category';
    if (!formData.content.trim()) newErrors.content = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setErrors({});
    
    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          content: formData.content,
          categoryId: formData.categoryId,
          imageUrl: formData.imageUrl,
          tags: formData.tags,
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setErrors({ submit: data.error || 'Failed to post problem' });
        return;
      }
      
      setSuccessMessage('Problem posted successfully! Redirecting...');
      setTimeout(() => {
        router.push(`/problems/${data.id}`);
      }, 1500);
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1200px]">
        <div className="text-center py-16 text-muted-foreground animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <>
      <MobilePageHeader title="New Post" fallbackHref="/problems" />
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1200px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="text-muted-foreground">/</span>
        <Link href="/problems" className="hover:text-primary transition-colors">Problems</Link>
        <span className="text-muted-foreground">/</span>
        <span className="text-foreground font-medium">Create Post</span>
      </nav>

      {/* Check if user has reached problem posting limit */}
      {!isLoadingLimits && usageLimits && !usageLimits.canCreate ? (
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-2xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
              <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Monthly Problem Limit Reached
            </h2>
            
            <p className="text-muted-foreground mb-6 text-base">
              You&apos;ve posted <strong>{usageLimits.current} out of {usageLimits.max} problems</strong> this month on the Free plan. 
              Upgrade to Pro for unlimited problem posts and expert features!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                href="/pricing" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Upgrade to Pro
              </Link>
              
              <Link 
                href="/problems" 
                className="inline-flex items-center justify-center px-6 py-3 bg-background border border-border text-foreground rounded-lg font-semibold hover:bg-accent transition-colors"
              >
                Browse Problems
              </Link>
            </div>
          </div>
        </div>
      ) : (
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Main Form */}
        <div className="bg-background/20 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-white/10 bg-gradient-to-r from-primary/10 to-transparent">
            <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Create a New Post</h1>
            <p className="text-sm text-muted-foreground">
              Describe your electronics problem and get help from the expert community
            </p>
          </div>

          {successMessage && (
            <div className="flex items-center gap-3 p-4 m-8 mb-0 text-sm font-medium text-green-400 bg-green-500/10 border border-green-500/20 rounded-xl animate-in zoom-in-95">
              <CheckCircle2 size={20} />
              {successMessage}
            </div>
          )}

          {errors.submit && (
            <div className="flex items-center gap-3 p-4 m-8 mb-0 text-sm font-medium text-destructive bg-destructive/10 border border-destructive/20 rounded-xl animate-in zoom-in-95">
              <AlertCircle size={20} />
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Title */}
            <div className="space-y-4">
              <label htmlFor="title" className="block text-sm font-semibold text-foreground">
                Title <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                className={`w-full px-0 py-3 text-lg bg-transparent border-b border-white/10 focus:border-primary transition-colors outline-none placeholder:text-muted-foreground/50 ${errors.title ? 'border-destructive' : ''}`}
                placeholder="e.g., Samsung Galaxy S21 screen flickering after drop"
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && <p className="text-xs text-destructive font-medium">{errors.title}</p>}
            </div>

            {/* Category */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-foreground">
                Category <span className="text-destructive">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {categories.map((cat) => {
                   const IconComponent = iconMap[cat.slug] || Package;
                   return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-200 group ${
                      formData.categoryId === cat.id 
                        ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(var(--primary),0.2)]' 
                        : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10'
                    }`}
                    onClick={() => selectCategory(cat.id)}
                  >
                    <span className={`text-2xl transition-transform group-hover:scale-110 duration-200 ${formData.categoryId === cat.id ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`}>
                         <IconComponent size={32} strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-medium">{cat.name}</span>
                  </button>
                )})}
              </div>
              {errors.categoryId && <p className="text-xs text-destructive font-medium">{errors.categoryId}</p>}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <label htmlFor="content" className="block text-sm font-semibold text-foreground">
                Description <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <textarea
                  id="content"
                  name="content"
                  className={`w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl min-h-[240px] resize-y leading-relaxed focus:bg-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/40 ${errors.content ? 'border-destructive' : ''}`}
                  placeholder={`Describe your problem in detail...`}
                  value={formData.content}
                  onChange={handleChange}
                />
              </div>
              {errors.content && <p className="text-xs text-destructive font-medium">{errors.content}</p>}
            </div>

            {/* Image Upload */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-foreground">
                Add Image <span className="text-muted-foreground font-normal ml-2">(optional)</span>
              </label>
              <FileUpload 
                folder="posts" 
                onFileSelect={(url) => setFormData(prev => ({ ...prev, imageUrl: url }))} 
                defaultImage={formData.imageUrl}
              />
            </div>

            {/* Tags */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-foreground">
                Tags <span className="text-muted-foreground font-normal ml-2">(max 5)</span>
              </label>
              <div className="flex flex-wrap gap-2 p-2 bg-white/5 border-b border-white/10 focus-within:border-primary transition-colors min-h-[50px]">
                {formData.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium text-white bg-primary/20 border border-primary/20 rounded-full animate-in zoom-in-90">
                    {tag}
                    <button
                      type="button"
                      className="hover:text-destructive transition-colors"
                      onClick={() => removeTag(tag)}
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/50 h-8"
                  placeholder={formData.tags.length < 5 ? "Add a tag..." : ""}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  disabled={formData.tags.length >= 5}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
               <span className="text-xs text-muted-foreground">
                 Drafts are auto-saved
               </span>
               <div className="flex gap-4 w-full sm:w-auto">
                 <Link href="/problems" className="px-6 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-white/5 transition-colors text-center w-full sm:w-auto">
                   Cancel
                 </Link>
                 <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
                >
                   {isSubmitting ? 'Posting...' : 'Create Post'}
                 </button>
               </div>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-background/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sticky top-24">
            <h3 className="flex items-center gap-2 text-base font-bold text-foreground mb-6">
              <HelpCircle className="w-5 h-5 text-primary" />
              Posting Guidelines
            </h3>
            <div className="space-y-4">
              {tips.map((tip, index) => (
                <div key={index} className="flex gap-4 group">
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-xs font-bold text-primary bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    {index + 1}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
      )}
    </div>
    </>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
