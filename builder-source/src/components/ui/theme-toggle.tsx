import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'default' | 'icon';
}

export const ThemeToggle = ({ className, size = 'icon' }: ThemeToggleProps) => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size={size} className={cn('relative', className)}>
        <div className="h-5 w-5" />
      </Button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <Button
      variant="ghost"
      size={size}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'relative overflow-hidden group hover:bg-violet-500/10 transition-all duration-300',
        className
      )}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Sun icon - visible in dark mode */}
      <Sun 
        className={cn(
          'h-5 w-5 absolute transition-all duration-500 ease-spring',
          isDark 
            ? 'rotate-0 scale-100 opacity-100 text-yellow-400' 
            : 'rotate-90 scale-0 opacity-0'
        )} 
      />
      
      {/* Moon icon - visible in light mode */}
      <Moon 
        className={cn(
          'h-5 w-5 absolute transition-all duration-500 ease-spring',
          isDark 
            ? '-rotate-90 scale-0 opacity-0' 
            : 'rotate-0 scale-100 opacity-100 text-violet-600 group-hover:text-violet-700'
        )} 
      />
      
      {/* Glow effect on hover */}
      <span 
        className={cn(
          'absolute inset-0 rounded-md transition-opacity duration-300',
          isDark 
            ? 'bg-yellow-400/0 group-hover:bg-yellow-400/10' 
            : 'bg-violet-500/0 group-hover:bg-violet-500/10'
        )} 
      />
    </Button>
  );
};
