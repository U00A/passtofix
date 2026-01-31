'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight, ChevronLeft, Sparkles, Clock, DollarSign, Calendar } from 'lucide-react';

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: any;
}

const STEPS: OnboardingStep[] = [
  {
    id: 1,
    title: 'Professional Info',
    description: 'Tell us about your expertise',
    icon: Sparkles,
  },
  {
    id: 2,
    title: 'Services',
    description: 'Define your offerings',
    icon: DollarSign,
  },
  {
    id: 3,
    title: 'Availability',
    description: 'Set your schedule',
    icon: Calendar,
  },
  {
    id: 4,
    title: 'Payment',
    description: 'Configure payouts',
    icon: Clock,
  },
];

interface ExpertOnboardingWizardProps {
  initialData?: any;
}

export default function ExpertOnboardingWizard({ initialData }: ExpertOnboardingWizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1: Professional Info
    professionalTitle: initialData?.professionalTitle || '',
    yearsOfExperience: initialData?.yearsOfExperience || 0,
    specializations: initialData?.specializations || [],
    bio: initialData?.bio || '',
    certifications: initialData?.certifications || [],
    
    // Step 2: Services
    services: initialData?.services || [],
    
    // Step 3: Availability
    weeklySchedule: initialData?.weeklySchedule || {},
    timezone: initialData?.timezone || 'Africa/Algiers',
    maxBookingsPerDay: initialData?.maxBookingsPerDay || 4,
    bufferTime: initialData?.bufferTime || 15,
    
    // Step 4: Payment
    baseRate: initialData?.baseRate || 0,
    payoutMethod: initialData?.payoutMethod || '',
    payoutDetails: initialData?.payoutDetails || {},
  });

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/expert/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        router.push('/expert/dashboard');
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to create expert profile');
      }
    } catch (error) {
      console.error('Error creating expert profile:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (updates: any) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const isStepComplete = (stepId: number) => {
    switch (stepId) {
      case 1:
        return formData.professionalTitle && formData.yearsOfExperience > 0 && formData.bio;
      case 2:
        return formData.services.length > 0;
      case 3:
        return Object.keys(formData.weeklySchedule).length > 0;
      case 4:
        return formData.baseRate > 0 && formData.payoutMethod;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
              />
            </div>
            
            {STEPS.map((step) => (
              <div key={step.id} className="flex flex-col items-center relative">
                <button
                  onClick={() => setCurrentStep(step.id)}
                  disabled={step.id > currentStep && !isStepComplete(step.id - 1)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    step.id < currentStep || isStepComplete(step.id)
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/50'
                      : step.id === currentStep
                      ? 'bg-primary text-primary-foreground ring-4 ring-primary/20 scale-110'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step.id < currentStep || isStepComplete(step.id) ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </button>
                
                <div className="mt-3 text-center hidden sm:block">
                  <p className={`text-sm font-semibold ${
                    step.id === currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-card border border-border rounded-2xl shadow-xl p-8 mb-8">
          {currentStep === 1 && (
            <Step1ProfessionalInfo 
              formData={formData} 
              updateFormData={updateFormData} 
            />
          )}
          {currentStep === 2 && (
            <Step2Services 
              formData={formData} 
              updateFormData={updateFormData} 
            />
          )}
          {currentStep === 3 && (
            <Step3Availability 
              formData={formData} 
              updateFormData={updateFormData} 
            />
          )}
          {currentStep === 4 && (
            <Step4Payment 
              formData={formData} 
              updateFormData={updateFormData} 
            />
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-background hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {currentStep < STEPS.length ? (
            <button
              onClick={handleNext}
              disabled={!isStepComplete(currentStep)}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/25"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!isStepComplete(currentStep) || isSubmitting}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/25"
            >
              {isSubmitting ? 'Creating Profile...' : 'Complete Setup'}
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Step Components (placeholders - will be implemented next)
function Step1ProfessionalInfo({ formData, updateFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Professional Information</h2>
        <p className="text-muted-foreground">Tell us about your expertise and experience</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Professional Title <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={formData.professionalTitle}
            onChange={(e) => updateFormData({ professionalTitle: e.target.value })}
            placeholder="e.g., Electronics Repair Specialist"
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Years of Experience <span className="text-destructive">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={formData.yearsOfExperience}
            onChange={(e) => updateFormData({ yearsOfExperience: parseInt(e.target.value) || 0 })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Bio <span className="text-destructive">*</span>
          </label>
          <textarea
            value={formData.bio}
            onChange={(e) => updateFormData({ bio: e.target.value })}
            placeholder="Describe your expertise, experience, and what makes you unique..."
            rows={6}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">{formData.bio.length}/500 characters</p>
        </div>
      </div>
    </div>
  );
}

function Step2Services({ formData, updateFormData }: any) {
  const addService = () => {
    const newService = {
      id: Date.now(),
      name: '',
      description: '',
      duration: 60,
      price: 0,
      deliveryMethod: 'video',
    };
    updateFormData({ services: [...formData.services, newService] });
  };

  const removeService = (id: number) => {
    updateFormData({ services: formData.services.filter((s: any) => s.id !== id) });
  };

  const updateService = (id: number, updates: any) => {
    updateFormData({
      services: formData.services.map((s: any) => 
        s.id === id ? { ...s, ...updates } : s
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Your Services</h2>
        <p className="text-muted-foreground">Define the consultation services you offer</p>
      </div>

      <div className="space-y-4">
        {formData.services.map((service: any) => (
          <div key={service.id} className="p-4 bg-muted/50 border border-border rounded-lg space-y-3">
            <input
              type="text"
              value={service.name}
              onChange={(e) => updateService(service.id, { name: e.target.value })}
              placeholder="Service name"
              className="w-full px-3 py-2 bg-background border border-border rounded-lg"
            />
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Duration (min)</label>
                <input
                  type="number"
                  value={service.duration}
                  onChange={(e) => updateService(service.id, { duration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Price (DZD)</label>
                <input
                  type="number"
                  value={service.price}
                  onChange={(e) => updateService(service.id, { price: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                />
              </div>
            </div>
            
            <button
              onClick={() => removeService(service.id)}
              className="text-sm text-destructive hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        
        <button
          onClick={addService}
          className="w-full py-3 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium text-muted-foreground hover:text-primary"
        >
          + Add Service
        </button>
      </div>
    </div>
  );
}

function Step3Availability({ formData, updateFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Availability</h2>
        <p className="text-muted-foreground">Set your working hours and booking limits</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Max Bookings Per Day
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={formData.maxBookingsPerDay}
            onChange={(e) => updateFormData({ maxBookingsPerDay: parseInt(e.target.value) })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Buffer Time Between Bookings (minutes)
          </label>
          <select
            value={formData.bufferTime}
            onChange={(e) => updateFormData({ bufferTime: parseInt(e.target.value) })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg"
          >
            <option value="0">No buffer</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function Step4Payment({ formData, updateFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Payment Settings</h2>
        <p className="text-muted-foreground">Configure how you'll receive payments</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Base Consultation Rate (DZD/hour) <span className="text-destructive">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={formData.baseRate}
            onChange={(e) => updateFormData({ baseRate: parseInt(e.target.value) })}
            placeholder="e.g., 3000"
            className="w-full px-4 py-3 bg-background border border-border rounded-lg"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Platform fee: 15% • You'll receive: {Math.floor(formData.baseRate * 0.85)} DZD/hour
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Payout Method <span className="text-destructive">*</span>
          </label>
          <select
            value={formData.payoutMethod}
            onChange={(e) => updateFormData({ payoutMethod: e.target.value })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg"
          >
            <option value="">Select method</option>
            <option value="bank">Bank Transfer</option>
            <option value="ccp">CCP</option>
            <option value="baridi">Baridi Mob</option>
          </select>
        </div>
      </div>
    </div>
  );
}
