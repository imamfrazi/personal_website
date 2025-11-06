import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-transparent">
      <div className="flex items-center gap-3">
        <Link href="/" className="text-white font-semibold text-lg">
        Imam Fachrul Razi
        </Link>
        <span className="text-sm text-gray-400 hidden md:inline">— Project Manager</span>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
        <Link href="/projects" className="text-gray-300 hover:text-white">Work</Link>
        <Link href="/contact" className="text-gray-300 hover:text-white">Contact</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
