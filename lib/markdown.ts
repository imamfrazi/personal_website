import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const projectsDir = path.join(process.cwd(), 'projects');

export function getMarkdownSlugs(folder: 'projects') {
  const dir = projectsDir;
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
}

export function getMarkdownBySlug(folder: 'projects', slug: string) {
  const dir = projectsDir;
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(dir, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  return { slug: realSlug, meta: data, content };
}

export async function markdownToHtml(md: string) {
  const result = await remark().use(html).process(md);
  return result.toString();
}

export function getAllMarkdownMeta(folder: 'projects') {
  const slugs = getMarkdownSlugs(folder);
  return slugs.map((s) => {
    const { meta, slug } = getMarkdownBySlug(folder, s);
    return { ...meta, slug };
  }).sort((a: any, b: any) => (a.date > b.date ? -1 : 1));
}
