import React from 'react';

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-white">Let’s Build Something That Matters</h1>
      <p className="mt-4 text-gray-300">Drop a message — I’ll get back to you soon.</p>

      <form action="https://formspree.io/f/your-form-id" method="POST" className="mt-6 grid gap-4">
        <input name="name" placeholder="Your name" className="p-3 rounded bg-[#0B1116] border border-gray-700" />
        <input name="_replyto" placeholder="Email" className="p-3 rounded bg-[#0B1116] border border-gray-700" />
        <textarea name="message" placeholder="Message" rows={6} className="p-3 rounded bg-[#0B1116] border border-gray-700" />
        <button type="submit" className="btn btn-accent">Send Message</button>
      </form>

      <p className="mt-6 text-sm text-gray-500">Or email: <a href="mailto:imamfachrulrazi@gmail.com">imamfachrulrazi@gmail.com</a></p>
    </div>
  );
}
