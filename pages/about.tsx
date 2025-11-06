import React from 'react';
import { site } from '../lib/siteConfig';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-white">Meet Imam</h1>
      <p className="mt-4 text-gray-300">
        I started my career writing code, then discovered that aligning teams and stakeholders creates the greatest impact.
        Now I work as a Project Manager leading digital product development across B2B, EdTech, AI, and Government projects.
      </p>

      <div className="mt-8 bg-[#0E1620] p-6 rounded-lg">
        <h3 className="text-white font-semibold">Fast facts</h3>
        <ul className="mt-4 text-gray-300 list-disc list-inside">
          <li>5+ years managing cross-functional digital projects</li>
          <li>M.Sc. Computer Science — Universitas Gadjah Mada</li>
          <li>B.Sc. Informatics — UIN Alauddin Makassar</li>
          <li>Experience: E-Commerce, LMS, HRIS, QHSE, AI Quality Control, Government Systems</li>
        </ul>
      </div>
    </div>
  );
}
