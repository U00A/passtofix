'use client';

import * as React from 'react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface BirthDateSelectorProps {
  value: string; // ISO format YYYY-MM-DD
  onChange: (value: string) => void;
  className?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export function BirthDateSelector({ value, onChange, className }: BirthDateSelectorProps) {
  // Parse existing value
  const date = value ? new Date(value) : null;
  const initialYear = date ? date.getFullYear().toString() : "";
  const initialMonth = date ? (date.getMonth() + 1).toString() : "";
  const initialDay = date ? date.getDate().toString() : "";

  const [day, setDay] = React.useState(initialDay);
  const [month, setMonth] = React.useState(initialMonth);
  const [year, setYear] = React.useState(initialYear);

  // Generate years (from current year down to 1920)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1920 + 1 }, (_, i) => (currentYear - i).toString());

  // Generate days based on month/year
  const getDaysInMonth = (m: string, y: string) => {
    if (!m) return 31;
    const monthIndex = parseInt(m) - 1;
    const yearNum = y ? parseInt(y) : 2000;
    return new Date(yearNum, monthIndex + 1, 0).getDate();
  };

  const daysCount = getDaysInMonth(month, year);
  const days = Array.from({ length: daysCount }, (_, i) => (i + 1).toString());

  // Update parent when any part changes
  React.useEffect(() => {
    if (day && month && year) {
      const formattedMonth = month.padStart(2, '0');
      const formattedDay = day.padStart(2, '0');
      onChange(`${year}-${formattedMonth}-${formattedDay}`);
    }
  }, [day, month, year, onChange]);

  // Adjust day if month change leads to fewer days than current selection
  React.useEffect(() => {
    if (day && parseInt(day) > daysCount) {
      setDay(daysCount.toString());
    }
  }, [month, year, daysCount, day]);

  const selectTriggerClass = "bg-white/5 border-white/10 text-white h-12 rounded-xl focus:bg-white/10 focus:border-violet-500/50 transition-all";
  const selectContentClass = "bg-zinc-900 border-white/10 text-white rounded-xl shadow-2xl backdrop-blur-xl";

  return (
    <div className={cn("grid grid-cols-3 gap-3", className)}>
      {/* Day Select */}
      <div className="space-y-2">
        <Select value={day} onValueChange={setDay}>
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Day" />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            {days.map(d => (
              <SelectItem key={d} value={d} className="hover:bg-white/10 focus:bg-white/10">{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Month Select */}
      <div className="space-y-2">
        <Select value={month} onValueChange={setMonth}>
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Month" />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            {MONTHS.map((m, i) => (
              <SelectItem key={m} value={(i + 1).toString()} className="hover:bg-white/10 focus:bg-white/10">{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Year Select */}
      <div className="space-y-2">
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            {years.map(y => (
              <SelectItem key={y} value={y} className="hover:bg-white/10 focus:bg-white/10">{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
