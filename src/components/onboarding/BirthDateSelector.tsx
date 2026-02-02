'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface BirthDateSelectorProps {
  value: string; // ISO format YYYY-MM-DD
  onChange: (value: string) => void;
  className?: string;
}

export function BirthDateSelector({ value, onChange, className }: BirthDateSelectorProps) {
  // Parse existing value
  const dateParts = value ? value.split('-') : ['', '', ''];
  const [year, month, day] = dateParts;

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 2);
    updateDate(year, month, val);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 2);
    updateDate(year, val, day);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    updateDate(val, month, day);
  };

  const updateDate = (y: string, m: string, d: string) => {
    // If we have partial data, we still want to keep the internal state
    // But we only emit the full ISO date when valid/complete enough for the parent
    const formattedY = y.padStart(4, '0');
    const formattedM = m.padStart(2, '0');
    const formattedD = d.padStart(2, '0');
    onChange(`${y}-${m}-${d}`); // We pass raw values to handle empty states in parent logic
  };

  const inputClass = "bg-white/5 border-white/10 text-white h-14 rounded-2xl focus:bg-white/10 focus:border-violet-500/50 transition-all text-center text-lg font-bold placeholder:text-white/20";

  return (
    <div className={cn("grid grid-cols-3 gap-4", className)}>
      {/* Day Input */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest text-center">Day</p>
        <Input 
          type="text"
          inputMode="numeric"
          placeholder="DD"
          value={day || ''}
          onChange={handleDayChange}
          className={inputClass}
        />
      </div>

      {/* Month Input */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest text-center">Month</p>
        <Input 
          type="text"
          inputMode="numeric"
          placeholder="MM"
          value={month || ''}
          onChange={handleMonthChange}
          className={inputClass}
        />
      </div>

      {/* Year Input */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest text-center">Year</p>
        <Input 
          type="text"
          inputMode="numeric"
          placeholder="YYYY"
          value={year || ''}
          onChange={handleYearChange}
          className={inputClass}
        />
      </div>
    </div>
  );
}

