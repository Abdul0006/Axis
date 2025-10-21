'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // ✅ Prevent SSR mismatch by waiting until client mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder during SSR to keep HTML consistent
    return (
      <button
        className="p-2 rounded-full bg-background hover:bg-muted transition-colors"
        aria-label="Toggle theme"
        disabled
      >
        <Sun className="h-5 w-5 text-muted-foreground" />
      </button>
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 rounded-full bg-background hover:bg-muted transition-colors"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Moon className="h-5 w-5 text-text-primary" />
      ) : (
        <Sun className="h-5 w-5 text-text-primary" />
      )}
    </button>
  );
}
