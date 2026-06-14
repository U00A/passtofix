'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Consultation {
  id: string;
  expert: { id: string; name: string; image: string | null };
  type: string;
  topic: string;
  status: string;
  totalCost: number;
  createdAt: string;
}

export default function MyConsultationsTab() {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/consultations?role=customer')
      .then(res => res.json())
      .then(data => setConsultations(data.consultations || []))
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <div className="text-center py-12 text-gray-500">Loading your consultations...</div>;

  if (consultations.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
        <p className="text-gray-500 mb-4">You haven't booked any consultations yet.</p>
        <Link href="/experts" className="text-primary hover:underline">Browse Experts</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {consultations.map(c => (
        <div key={c.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 flex flex-col md:flex-row gap-4 justify-between items-start">
          <div className="flex gap-4">
             <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                {c.expert.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.expert.image} alt="" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">
                        {c.expert.name.charAt(0)}
                    </div>
                )}
             </div>
             <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{c.topic}</h3>
                <p className="text-sm text-gray-500">Expert: {c.expert.name}</p>
                <div className="flex gap-3 mt-2 text-xs text-gray-400">
                    <span className="uppercase bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{c.type.replace('_', ' ')}</span>
                    <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    <span className="text-primary font-medium">{c.totalCost} DA</span>
                </div>
             </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium 
                ${c.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : ''}
                ${c.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' : ''}
                ${c.status === 'IN_PROGRESS' || c.status === 'SCHEDULED' ? 'bg-purple-100 text-purple-700' : ''}
                ${c.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : ''}
                ${c.status === 'CANCELED' ? 'bg-red-100 text-red-700' : ''}
            `}>
                {c.status}
            </span>

            {(c.status === 'ACCEPTED' || c.status === 'IN_PROGRESS' || c.status === 'SCHEDULED') && (
                <Link 
                    href={`/chat/${c.expert.id}`}
                    className="inline-flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                >
                    Open Chat
                </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
