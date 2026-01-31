'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface SellerControlsProps {
  itemId: string;
  currentStatus: 'ACTIVE' | 'RESERVED' | 'SOLD' | 'EXPIRED';
  onStatusUpdate?: (status: string) => void;
}

export default function SellerControls({ itemId, currentStatus, onStatusUpdate }: SellerControlsProps) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleStatusChange = async (newStatus: string) => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/marketplace/${itemId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error('Failed to update status');

      setStatus(newStatus as 'ACTIVE' | 'RESERVED' | 'SOLD' | 'EXPIRED');
      if (onStatusUpdate) onStatusUpdate(newStatus);
      router.refresh();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'ACTIVE': return '#10b981';
      case 'RESERVED': return '#f59e0b';
      case 'SOLD': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ 
      padding: '1rem', 
      backgroundColor: 'var(--bg-secondary)', 
      borderRadius: 'var(--radius-lg)',
      marginBottom: '1.5rem',
      border: '1px solid var(--border-color)'
    }}>
      <div style={{ 
        fontSize: '0.875rem', 
        fontWeight: 600, 
        marginBottom: '0.75rem',
        color: 'var(--text-secondary)'
      }}>
        Seller Controls (Only visible to you)
      </div>
      
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {['ACTIVE', 'RESERVED', 'SOLD'].map((s) => (
          <button
            key={s}
            onClick={() => handleStatusChange(s)}
            disabled={loading}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${status === s ? getStatusColor(s) : 'var(--border-color)'}`,
              backgroundColor: status === s ? `${getStatusColor(s)}20` : 'transparent',
              color: status === s ? getStatusColor(s) : 'var(--text-secondary)',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 500,
              fontSize: '0.875rem',
              opacity: loading ? 0.7 : 1,
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            {status === s && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            )}
            {s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
