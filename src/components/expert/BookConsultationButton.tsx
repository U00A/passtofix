'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface BookConsultationButtonProps {
  expertId: string;
}

export default function BookConsultationButton({ expertId }: BookConsultationButtonProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    type: 'INSTANT' as 'INSTANT' | 'SCHEDULED',
    scheduledAt: '',
    duration: 30,
    topic: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    if (!session?.user) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          expertId,
          ...formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to book consultation');
      }

      // Success - Create Checkout Session
      const consultation = data.consultation;
      // alert(`Consultation booked! Proceeding to payment...`); // Optional: remove alert for smoother flow

      const checkoutRes = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId: consultation.id,
          amount: consultation.totalCost, // Amount in DA
          metadata: {
             type: 'CONSULTATION_BOOKING',
             consultationId: consultation.id
          }
        }),
      });

      const checkoutData = await checkoutRes.json();

      if (!checkoutRes.ok) {
        throw new Error(checkoutData.error || 'Failed to initialize payment');
      }

      // Redirect to Chargily
      if (checkoutData.checkoutUrl) {
        window.location.href = checkoutData.checkoutUrl;
      } else {
         throw new Error('No checkout URL returned');
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message);
      setIsSubmitting(false); // Only stop loading if error, otherwise we are redirecting
    }
  };

  return (
    <>
      <button
        onClick={() => {
          if (!session?.user) {
            router.push('/login');
          } else {
            setShowModal(true);
          }
        }}
        className="btn btn-primary w-full md:w-auto"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Book Consultation
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Book Consultation</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Consultation Type <span className="text-destructive">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'INSTANT' })}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.type === 'INSTANT'
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold text-foreground mb-1">Instant</div>
                    <div className="text-xs text-muted-foreground">Start right away</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'SCHEDULED' })}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.type === 'SCHEDULED'
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold text-foreground mb-1">Scheduled</div>
                    <div className="text-xs text-muted-foreground">Pick a time</div>
                  </button>
                </div>
              </div>

              {/* Scheduled Time */}
              {formData.type === 'SCHEDULED' && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Scheduled Time <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.scheduledAt}
                    onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })}
                    min={new Date().toISOString().slice(0, 16)}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all"
                    required={formData.type === 'SCHEDULED'}
                  />
                </div>
              )}

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Duration <span className="text-destructive">*</span>
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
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

              {/* Topic */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Topic <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="e.g., Laptop screen repair"
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all"
                  required
                  minLength={10}
                  maxLength={200}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description <span className="text-destructive">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your problem in detail..."
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:border-primary focus:bg-background outline-none transition-all resize-none"
                  rows={4}
                  required
                  minLength={20}
                  maxLength={1000}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.description.length}/1000 characters (minimum 20)
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  {error}
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary flex-1"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary flex-1"
                >
                  {isSubmitting ? 'Booking...' : 'Book Now'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
