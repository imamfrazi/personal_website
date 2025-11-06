import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'dark'|'light'>('dark');

  useEffect(() => {
    setMounted(true);
    const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    }
  }, []);

  const toggle = () => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme','light');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme','dark');
      setTheme('dark');
    }
  }

  if (!mounted) return null;
  return (
    <button onClick={toggle} className="p-2 rounded-md bg-gray-800/30 hover:bg-gray-700/40">
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}
