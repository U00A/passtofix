'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  Wallet,
  User,
  Calendar,
  ArrowRight,
  MessageSquare,
  Star,
  Activity,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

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
        toast.success('Consultation accepted');
        fetchConsultations();
      } else {
        toast.error('Failed to accept');
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred');
    }
  };

  const handleComplete = async (id: string) => {
    try {
      const res = await fetch(`/api/consultations/${id}/complete`, {
        method: 'PATCH',
      });
      if (res.ok) {
        toast.success('Consultation completed');
        fetchConsultations();
      } else {
        toast.error('Failed to complete');
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred');
    }
  };

  const filteredConsultations = consultations.filter((c) => {
    if (filter === 'all') return true;
    return c.status === filter.toUpperCase();
  });

  const stats = {
    pending: consultations.filter((c) => c.status === 'PENDING').length,
    inProgress: consultations.filter(
      (c) => c.status === 'IN_PROGRESS' || c.status === 'ACCEPTED'
    ).length,
    completed: consultations.filter((c) => c.status === 'COMPLETED').length,
    earnings: consultations
      .filter((c) => c.status === 'COMPLETED')
      .reduce((acc, curr) => acc + curr.totalCost * 0.9, 0),
  };

  const statCards = [
    {
      label: 'Pending Requests',
      value: stats.pending,
      icon: Briefcase,
      color: 'text-amber-500',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
      change: null,
    },
    {
      label: 'Active Sessions',
      value: stats.inProgress,
      icon: Activity,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      change: null,
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
      change: null,
    },
    {
      label: 'Total Earnings',
      value: `${stats.earnings.toLocaleString()} DA`,
      icon: Wallet,
      color: 'text-violet-500',
      bgColor: 'bg-violet-100 dark:bg-violet-900/30',
      change: null,
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'PENDING':
        return {
          color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
          dot: 'bg-amber-500',
        };
      case 'ACCEPTED':
      case 'IN_PROGRESS':
        return {
          color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
          dot: 'bg-blue-500',
        };
      case 'COMPLETED':
        return {
          color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
          dot: 'bg-emerald-500',
        };
      default:
        return {
          color: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
          dot: 'bg-zinc-500',
        };
    }
  };

  return (
    <>
      <MobilePageHeader title="Expert Dashboard" fallbackHref="/" />
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-12 max-w-7xl min-h-screen text-zinc-900 dark:text-zinc-50">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-white/10">
                  <Zap className="w-5 h-5 text-zinc-700 dark:text-zinc-200" />
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  Expert Dashboard
                </h1>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground">
                Monitor your performance, manage requests and grow your reputation.
              </p>
            </div>
            <Button asChild className="gap-2 rounded-xl h-10 sm:h-11 px-5 sm:px-6">
              <Link href="/profile">
                <Star className="w-4 h-4" /> Edit Profile <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-4 sm:p-5 transition-all hover:shadow-lg hover:border-zinc-300 dark:hover:border-white/20 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                {stat.change && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-xl sm:text-2xl font-bold tracking-tight">
                {typeof stat.value === 'number' ? stat.value : stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              {/* Subtle gradient accent */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity blur-2xl bg-current" />
            </motion.div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 sm:mb-8">
          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {[
              { key: 'all', label: 'All', count: consultations.length },
              { key: 'pending', label: 'Pending', count: stats.pending },
              { key: 'accepted', label: 'Active', count: stats.inProgress },
              { key: 'completed', label: 'Completed', count: stats.completed },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  filter === f.key
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700/50'
                }`}
              >
                {f.label}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    filter === f.key
                      ? 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                      : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {f.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Consultations List */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-12 h-12 rounded-full border-2 border-zinc-200 dark:border-zinc-700 border-t-zinc-900 dark:border-t-white animate-spin mb-4" />
              <p className="text-sm text-muted-foreground">Loading consultations...</p>
            </motion.div>
          ) : filteredConsultations.length > 0 ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3 sm:space-y-4"
            >
              {filteredConsultations.map((consultation, i) => {
                const statusConfig = getStatusConfig(consultation.status);
                return (
                  <motion.div
                    key={consultation.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl p-4 sm:p-6 hover:border-zinc-300 dark:hover:border-white/20 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      {/* Avatar */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-zinc-100 dark:bg-white/10 flex items-center justify-center text-zinc-700 dark:text-white font-bold text-base sm:text-lg shrink-0">
                        {consultation.customer.name.substring(0, 2).toUpperCase()}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h3 className="text-base sm:text-lg font-bold tracking-tight truncate">
                            {consultation.topic}
                          </h3>
                          <Badge
                            className={`${statusConfig.color} border-0 text-xs font-semibold px-3 py-1 w-fit`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot} mr-1.5`} />
                            {consultation.status.replace('_', ' ')}
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 max-w-2xl">
                          {consultation.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            {consultation.customer.name}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(consultation.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                          <span className="flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-white">
                            <Wallet className="w-3.5 h-3.5" />
                            {consultation.totalCost.toLocaleString()} DA
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex sm:flex-col justify-end gap-2 sm:min-w-[130px] pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-white/5">
                        {consultation.status === 'PENDING' && (
                          <Button
                            onClick={() => handleAccept(consultation.id)}
                            className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl text-xs sm:text-sm font-semibold gap-2 flex-1 sm:flex-initial"
                          >
                            <CheckCircle2 className="w-4 h-4" /> Accept
                          </Button>
                        )}

                        {(consultation.status === 'ACCEPTED' ||
                          consultation.status === 'IN_PROGRESS') && (
                          <>
                            <Button
                              asChild
                              variant="outline"
                              className="h-9 sm:h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold gap-2 flex-1 sm:flex-initial"
                            >
                              <Link href={`/chat/${consultation.customer.id}`}>
                                <MessageSquare className="w-4 h-4" /> Chat
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => handleComplete(consultation.id)}
                              className="h-9 sm:h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold gap-2 border-emerald-500/30 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 flex-1 sm:flex-initial"
                            >
                              <CheckCircle2 className="w-4 h-4" /> Complete
                            </Button>
                          </>
                        )}

                        {consultation.status === 'COMPLETED' && (
                          <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-xs">Done</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 sm:py-20 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl"
            >
              <div className="w-16 h-16 bg-zinc-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">No consultations found</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                When clients request your expertise, their consultation requests will
                appear here. Keep your profile updated to attract more clients.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
