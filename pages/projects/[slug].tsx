import { GetStaticPaths, GetStaticProps } from 'next';
import { getMarkdownSlugs, getMarkdownBySlug, markdownToHtml } from '../../lib/markdown';
import React from 'react';

export default function ProjectPage({ project }: any) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-white">{project.meta.title}</h1>
      <div className="mt-4 text-gray-400">Role: {project.meta.role}</div>
      <div className="prose prose-invert mt-6" dangerouslySetInnerHTML={{ __html: project.content }} />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = require('fs').readdirSync('./projects').filter((f: string) => f.endsWith('.md'));
  return {
    paths: slugs.map((s: string) => ({ params: { slug: s.replace(/\.md$/, '') } })),
    fallback: false
  }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const p = getMarkdownBySlug('projects', `${params?.slug}.md`);
  const content = await markdownToHtml(p.content);
  return { props: { project: { ...p, content } } }
}
