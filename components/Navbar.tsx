import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-transparent">
      <div className="flex items-center gap-3">
        <Link href="/">
          {/* <a className="text-white font-semibold text-lg">Imam Fachrul Razi</a> */}
        </Link>
        <span className="text-sm text-gray-400 hidden md:inline">— Project Manager</span>
      </div>

      <div className="flex items-center gap-4">
        {/* <Link href="/about"><a className="text-gray-300 hover:text-white">About</a></Link>
        <Link href="/projects"><a className="text-gray-300 hover:text-white">Work</a></Link>
        <Link href="/contact"><a className="text-gray-300 hover:text-white">Contact</a></Link> */}
        <ThemeToggle />
      </div>
    </nav>
  );
}
