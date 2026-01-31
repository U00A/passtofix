'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import MagicBento, { BentoCardProps } from '@/components/ui/MagicBento';
import { Briefcase, Clock, CheckCircle2, Wallet, User, Calendar } from 'lucide-react';

interface Consultation {
  id: string;
  customer: { id: string; name: string; image: string | null };
  expert: { id: string; name: string; image: string | null };
  type: string;
  scheduledAt: string | null;
  startedAt: string | null;
  endedAt: string | null;
  duration: number;
  topic: string;
  description: string;
  totalCost: number;
  status: string;
  hasReview: boolean;
  createdAt: string;
}

export default function ExpertDashboard() {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/consultations?role=expert');
      const data = await res.json();
      setConsultations(data.consultations || []);
    } catch (error) {
      console.error('Error fetching consultations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccept = async (id: string) => {
    try {
      const res = await fetch(`/api/consultations/${id}/accept`, {
        method: 'PATCH',
      });

      if (res.ok) {
        fetchConsultations();
      } else {
        alert('Failed to accept');
      }
    } catch (error) {
       console.error(error);
    }
  };

  const handleComplete = async (id: string) => {
    try {
      const res = await fetch(`/api/consultations/${id}/complete`, {
        method: 'PATCH',
      });
      if (res.ok) {
        fetchConsultations();
      } else {
        alert('Failed to complete');
      }
    } catch (error) {
       console.error(error);
    }
  };

  const filteredConsultations = consultations.filter(c => {
    if (filter === 'all') return true;
    return c.status === filter.toUpperCase();
  });

  const stats = {
    pending: consultations.filter(c => c.status === 'PENDING').length,
    inProgress: consultations.filter(c => c.status === 'IN_PROGRESS' || c.status === 'ACCEPTED').length,
    completed: consultations.filter(c => c.status === 'COMPLETED').length,
    earnings: consultations
      .filter(c => c.status === 'COMPLETED')
      .reduce((acc, curr) => acc + (curr.totalCost * 0.9), 0)
  };

  const dashboardCards: BentoCardProps[] = [
    {
      title: 'Pending',
      description: 'Awaiting review',
      label: 'Requests',
      value: stats.pending,
      icon: <Briefcase className="w-5 h-5 text-white" />,
    },
    {
      title: 'Active',
      description: 'In progress sessions',
      label: 'Sessions',
      value: stats.inProgress,
      icon: <Clock className="w-5 h-5 text-white" />,
    },
    {
      title: 'Completed',
      description: 'Jobs done',
      label: 'History',
      value: stats.completed,
      icon: <CheckCircle2 className="w-5 h-5 text-white" />,
    },
    {
      title: 'Earnings',
      description: 'Total revenue',
      label: 'Wallet',
      value: `${stats.earnings.toLocaleString()} DA`,
      icon: <Wallet className="w-5 h-5 text-white" />,
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-mono text-white mb-2 uppercase tracking-tighter">
          Expert_Dashboard
        </h1>
        <p className="text-neutral-500 font-light">Monitor your performance and manage requests.</p>
      </div>

      {/* Magic Bento Stats */}
      <div className="mb-16">
        <MagicBento 
          cards={dashboardCards}
          enableStars={true}
          enableSpotlight={true}
          spotlightRadius={400} 
          glowColor="255, 255, 255"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none border-b border-neutral-800">
        {['all', 'pending', 'accepted', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-3 text-sm font-mono uppercase tracking-widest transition-all relative ${
              filter === f
                ? 'text-white'
                : 'text-neutral-600 hover:text-neutral-400'
            }`}
          >
            {f}
            {filter === f && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white" />
            )}
          </button>
        ))}
      </div>

      {/* Consultations List (Monochrome Bento Style) */}
      {isLoading ? (
        <div className="text-center py-20 text-neutral-600 font-mono animate-pulse">Scanning database...</div>
      ) : filteredConsultations.length > 0 ? (
        <div className="grid gap-4">
          {filteredConsultations.map(consultation => (
            <div key={consultation.id} className="group relative bg-neutral-950 border border-neutral-900 rounded-2xl p-6 hover:border-neutral-700 transition-all duration-300">
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
               
               <div className="flex flex-col md:flex-row gap-6 relative z-10">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-xl bg-neutral-900 flex items-center justify-center border border-neutral-800 text-white font-mono text-lg">
                      {consultation.customer.name.substring(0, 2).toUpperCase()}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-white tracking-tight">{consultation.topic}</h3>
                          <span className="text-xs font-mono px-3 py-1 rounded-full border border-neutral-800 text-neutral-400 uppercase tracking-widest">
                              {consultation.status}
                          </span>
                      </div>
                      
                      <p className="text-neutral-500 text-sm mb-4 line-clamp-2 max-w-2xl font-light">
                          {consultation.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400 font-mono">
                          <span className="flex items-center gap-2">
                             <User className="w-4 h-4" />
                             {consultation.customer.name}
                          </span>
                          <span className="flex items-center gap-2">
                             <Calendar className="w-4 h-4" />
                             {new Date(consultation.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-2 text-white font-bold">
                             <Wallet className="w-4 h-4" />
                             {consultation.totalCost} DA
                          </span>
                      </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col justify-center gap-2 min-w-[140px]">
                      {consultation.status === 'PENDING' && (
                        <button 
                            onClick={() => handleAccept(consultation.id)}
                            className="w-full py-2 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-neutral-200 transition-colors"
                        >
                            Accept
                        </button>
                      )}
                      
                      {(consultation.status === 'ACCEPTED' || consultation.status === 'IN_PROGRESS') && (
                          <>
                            <Link 
                                href={`/chat/${consultation.id}`}
                                className="w-full py-2 bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-neutral-800 hover:bg-neutral-800 text-center transition-colors"
                            >
                                Open Chat
                            </Link>
                            <button 
                                onClick={() => handleComplete(consultation.id)}
                                className="w-full py-2 bg-transparent text-neutral-400 font-bold text-xs uppercase tracking-wider rounded-lg border border-neutral-800 hover:text-white hover:border-neutral-600 transition-colors"
                            >
                                Complete
                            </button>
                          </>
                      )}
                  </div>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-neutral-900 rounded-3xl">
           <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-500">
              <Briefcase className="w-6 h-6" />
           </div>
           <p className="text-neutral-500 font-mono text-sm uppercase tracking-widest">No consultations found</p>
        </div>
      )}
    </div>
  );
}
