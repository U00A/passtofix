'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

interface Category {
  id: string;
  name: string;
  icon: string | null;
}

interface ExpertApplicationFormProps {
  categories: Category[];
}

export default function ExpertApplicationForm({ categories }: ExpertApplicationFormProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    expertBio: '',
    expertYearsExp: 1,
    categoryIds: [] as string[],
    consultationRate: 50000, // 500 DA in cents
    minConsultation: 30,
  });

  const handleCategoryToggle = (categoryId: string) => {
    setFormData(prev => ({
      ...prev,
      categoryIds: prev.categoryIds.includes(categoryId)
        ? prev.categoryIds.filter(id => id !== categoryId)
        : [...prev.categoryIds, categoryId].slice(0, 5) // Max 5 categories
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/expert/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      // Success - redirect to confirmation page
      router.push('/expert/application-submitted');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Tell us about yourself</h2>
              <p className="text-muted-foreground">Share your expertise and experience</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Expert Bio <span className="text-destructive">*</span>
              </label>
              <textarea
                value={formData.expertBio}
                onChange={(e) => setFormData({ ...formData, expertBio: e.target.value })}
                placeholder="Describe your expertise, specializations, and why customers should choose you..."
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all resize-none"
                rows={5}
                required
                minLength={100}
                maxLength={1000}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.expertBio.length}/1000 characters (minimum 100)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Years of Experience <span className="text-destructive">*</span>
              </label>
              <input
                type="number"
                value={formData.expertYearsExp}
                onChange={(e) => setFormData({ ...formData, expertYearsExp: parseInt(e.target.value) || 1 })}
                min={1}
                max={50}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all"
                required
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Select your expertise areas</h2>
              <p className="text-muted-foreground">Choose 1-5 categories (customers will find you here)</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map((category) => {
                const isSelected = formData.categoryIds.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryToggle(category.id)}
                    disabled={!isSelected && formData.categoryIds.length >= 5}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      isSelected
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-card hover:border-primary/50'
                    } ${!isSelected && formData.categoryIds.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {category.icon && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={category.icon} alt="" className="w-5 h-5" />
                      )}
                      <span className="font-semibold text-sm">{category.name}</span>
                    </div>
                    {isSelected && (
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-muted-foreground">
              Selected: {formData.categoryIds.length}/5 categories
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Set your consultation rates</h2>
              <p className="text-muted-foreground">Define your pricing and minimum duration</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Hourly Rate (DA) <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.consultationRate / 100}
                  onChange={(e) => setFormData({ ...formData, consultationRate: Math.max(500, parseInt(e.target.value) || 500) * 100 })}
                  min={500}
                  step={100}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all"
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">DA/hour</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Minimum: 500 DA/hour</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Minimum Consultation Duration (minutes) <span className="text-destructive">*</span>
              </label>
              <select
                value={formData.minConsultation}
                onChange={(e) => setFormData({ ...formData, minConsultation: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all cursor-pointer"
                required
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
                <option value={90}>90 minutes</option>
                <option value={120}>120 minutes</option>
              </select>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-4">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Pricing Preview</h4>
              <div className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <p>• {formData.minConsultation} min consultation: <strong>{Math.round((formData.consultationRate / 100) * (formData.minConsultation / 60))} DA</strong></p>
                <p>• 60 min consultation: <strong>{formData.consultationRate / 100} DA</strong></p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    if (step === 1) return formData.expertBio.length >= 100 && formData.expertYearsExp >= 1;
    if (step === 2) return formData.categoryIds.length >= 1;
    if (step === 3) return formData.consultationRate >= 50000 && formData.minConsultation >= 15;
    return false;
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Step {step} of 3</span>
          <span className="text-sm font-medium text-primary">{Math.round((step / 3) * 100)}% Complete</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      {renderStep()}

      {/* Error Message */}
      {error && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
          {error}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="btn btn-secondary flex-1"
            disabled={isSubmitting}
          >
            Back
          </button>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            disabled={!canProceed()}
            className="btn btn-primary flex-1"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={!canProceed() || isSubmitting}
            className="btn btn-primary flex-1"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        )}
      </div>
    </form>
  );
}
