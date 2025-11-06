import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import React from 'react';
import { site } from '../lib/siteConfig';

type Props = {
  children: React.ReactNode,
  title?: string,
  description?: string
}

export default function Layout({ children, title, description }: Props) {
  const metaTitle = title ? `${title} — ${site.title}` : site.title;
  const metaDesc = description ?? site.description;
  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="author" content={site.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
