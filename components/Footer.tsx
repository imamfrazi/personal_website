import React from 'react';
import Link from 'next/link';
import { site } from '../lib/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-gray-800 mt-12">
      <div className="max-w-4xl mx-auto py-8 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <div>© {new Date().getFullYear()} {site.title}</div>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="https://www.linkedin.com/in/imamfrazi" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#" target="_blank" rel="noreferrer">GitHub</a>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
