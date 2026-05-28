'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { 
  Loader2, Monitor, PenTool, Car, Gamepad2, Cpu, Smartphone, 
  ChevronRight, ChevronLeft, Calendar, Heart, Headphones, 
  Wifi, CircuitBoard, Code, Sun, Camera, Box, Refrigerator,
  Brain, Printer, Shield, Home, Watch, BatteryCharging,
  Radio, Activity, Cloud, Database, Satellite, Eye, Trophy
} from 'lucide-react';
import { BirthDateSelector } from '@/components/onboarding/BirthDateSelector';
import { completeOnboarding } from '@/lib/actions/onboarding';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const INTERESTS = [
  { id: 'Gaming', label: 'Gaming', icon: Gamepad2, color: '#ef4444' },
  { id: 'Computers', label: 'Computers', icon: Monitor, color: '#3b82f6' },
  { id: 'Mobile Devices', label: 'Phones', icon: Smartphone, color: '#10b981' },
  { id: 'Tools', label: 'Repair Tools', icon: PenTool, color: '#f59e0b' },
  { id: 'Automotive', label: 'Automotive', icon: Car, color: '#8b5cf6' },
  { id: 'Industrial', label: 'Industrial', icon: Cpu, color: '#6366f1' },
  { id: 'Home Appliances', label: 'Appliances', icon: Refrigerator, color: '#ec4899' },
  { id: 'Audio', label: 'Audio & Hi-Fi', icon: Headphones, color: '#06b6d4' },
  { id: 'Networking', label: 'Networking', icon: Wifi, color: '#f97316' },
  { id: 'Components', label: 'Components', icon: CircuitBoard, color: '#84cc16' },
  { id: 'Software', label: 'Software', icon: Code, color: '#6366f1' },
  { id: 'Solar', label: 'Solar/Energy', icon: Sun, color: '#eab308' },
  { id: 'Photography', label: 'Photography', icon: Camera, color: '#d946ef' },
  { id: 'Drones', label: 'Drones/Bot', icon: Box, color: '#14b8a6' },
  { id: 'AI', label: 'AI & Robotics', icon: Brain, color: '#f43f5e' },
  { id: '3D Printing', label: '3D Printing', icon: Printer, color: '#a855f7' },
  { id: 'Cybersecurity', label: 'Security', icon: Shield, color: '#ef4444' },
  { id: 'Smart Home', label: 'Smart Home', icon: Home, color: '#0ea5e9' },
  { id: 'Wearables', label: 'Wearables', icon: Watch, color: '#f97316' },
  { id: 'EV', label: 'Electric Vehicles', icon: BatteryCharging, color: '#22c55e' },
  { id: 'Vintage', label: 'Vintage Tech', icon: Radio, color: '#78350f' },
  { id: 'Medical', label: 'Medical Tech', icon: Activity, color: '#dc2626' },
  { id: 'Cloud', label: 'Cloud Systems', icon: Cloud, color: '#06b6d4' },
  { id: 'Data', label: 'Data Science', icon: Database, color: '#4f46e5' },
  { id: 'Comms', label: 'Satellite/RF', icon: Satellite, color: '#8b5cf6' },
  { id: 'ARVR', label: 'AR / VR', icon: Eye, color: '#d946ef' },
  { id: 'Esports', label: 'Esports', icon: Trophy, color: '#eab308' },
];

export default function OnboardingPage() {
  const { update } = useSession();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [birthDate, setBirthDate] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('birthDate', birthDate);
    formData.append('interests', JSON.stringify(selectedInterests));

    try {
      const result = await completeOnboarding(formData);
      
      if (result.success) {
        toast.success('Profile setup complete!');
        
        // Update the session to refresh the JWT token with new onboardingCompleted value
        await update({ onboardingCompleted: true });
        
        // Hard redirect to feed
        router.replace('/feed');
      } else {
        toast.error(result.error || 'Something went wrong');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Onboarding error:', error);
      toast.error('Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-violet-950/20 to-black text-white">
      {/* Animated gradient background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-fuchsia-600/10 to-transparent animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
      </div>

      <div className="w-full max-w-lg relative z-10 px-4">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative backdrop-blur-3xl bg-black/40 border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
        >
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 mx-auto mb-6 flex items-center justify-center shadow-lg shadow-violet-500/20"
              >
                  {step === 1 ? <Calendar className="w-8 h-8 text-white" /> : <Heart className="w-8 h-8 text-white" />}
              </motion.div>
              
              <h1 className="text-3xl font-bold mb-2 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                {step === 1 ? "When did your journey begin?" : "What fuels your passion?"}
              </h1>
              <p className="text-white/50 text-sm">
                {step === 1 ? "Help us tailor the experience to your generation." : "Select topics to personalize your smart feed."}
              </p>
            </div>

            {/* Form Steps */}
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                   <div className="space-y-4">
                    <label className="text-sm font-medium text-white/70 ml-1">When were you born?</label>
                    <BirthDateSelector 
                      value={birthDate}
                      onChange={setBirthDate}
                    />
                  </div>

                  <Button 
                    className="w-full h-12 rounded-xl bg-white text-black hover:bg-white/90 font-medium text-base transition-transform active:scale-95 flex items-center justify-center gap-2 group"
                    onClick={() => setStep(2)}
                    disabled={!birthDate}
                  >
                    Next Step 
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    <div className="grid grid-cols-2 gap-3">
                        {INTERESTS.map(({ id, label, icon: Icon, color }) => {
                        const isSelected = selectedInterests.includes(id);
                        return (
                            <button
                            key={id}
                            onClick={() => toggleInterest(id)}
                            className={`
                                relative h-24 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-3 group overflow-hidden
                                ${isSelected 
                                ? 'bg-white/10 border-white/30' 
                                : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'}
                            `}
                            >
                            <div 
                                className={`
                                p-2 rounded-full transition-all duration-300
                                ${isSelected ? 'bg-white text-black scale-110' : 'bg-white/5 text-white/50 group-hover:text-white group-hover:bg-white/10'}
                                `}
                                style={{ color: isSelected ? undefined : color }} // Colored icon when not selected? Or just subtle
                            >
                                <Icon className={`w-5 h-5 ${isSelected ? 'text-black' : ''}`} style={{ color: isSelected ? 'black' : color }} />
                            </div>
                            <span className={`text-[11px] font-bold transition-colors ${isSelected ? 'text-white' : 'text-white/50 group-hover:text-white'}`}>
                                {label}
                            </span>
                            
                            {/* Glow effect on selection */}
                            {isSelected && (
                                <div className="absolute inset-0 bg-white/5 animate-pulse rounded-2xl pointer-events-none" />
                            )}
                            </button>
                        );
                        })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <Button 
                      className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90 font-medium text-base transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25 border-0"
                      onClick={handleSubmit}
                      disabled={selectedInterests.length === 0 || isSubmitting}
                    >
                      {isSubmitting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Preparing...</>
                      ) : (
                        <>Start Exploring <ChevronRight className="w-4 h-4" /></>
                      )}
                    </Button>
                    
                    <button 
                      onClick={() => setStep(1)} 
                      className="w-full py-2 text-sm text-white/40 hover:text-white transition-colors flex items-center justify-center gap-1"
                      disabled={isSubmitting}
                    >
                      <ChevronLeft className="w-3 h-3" /> Back
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

             {/* Progress Dots */}
            <div className="flex justify-center gap-2 mt-8">
               <motion.div 
                 animate={{ 
                   width: step === 1 ? 24 : 8,
                   backgroundColor: step === 1 ? "#ffffff" : "#ffffff33"
                 }}
                 className="h-1.5 rounded-full"
               />
               <motion.div 
                 animate={{ 
                   width: step === 2 ? 24 : 8,
                    backgroundColor: step === 2 ? "#ffffff" : "#ffffff33"
                 }}
                 className="h-1.5 rounded-full"
               />
            </div>
          </div>
        </motion.div>
        
        {/* Footer info */}
        <p className="text-center text-white/20 text-xs mt-6">
          SGMHA © 2026
        </p>
      </div>
    </div>
  );
}
