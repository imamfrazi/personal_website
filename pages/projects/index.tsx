import Link from 'next/link';
import { GetStaticProps } from 'next';
import { getAllMarkdownMeta } from '../../lib/markdown';

export default function Projects({ projects }: any) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-white">Selected Projects</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {projects.map((p:any) => (
          <Link
          key={p.slug}
          href={`/projects/${p.slug}`}
          // className dan semua properti div/a sebelumnya dipindah ke Link
          className="block p-5 rounded-lg bg-[#0E1620] hover:scale-[1.02] transition-transform"
        >
          {/* Konten diletakkan langsung di dalam Link */}
          <div className="text-sm text-gray-400">{p.type ?? 'Project'}</div>
          <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
          <p className="mt-2 text-sm text-gray-300">{p.description}</p>
          <div className="mt-3 text-xs text-gray-400">Role: {p.role ?? 'Project Manager'}</div>
        </Link>
        ))}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const projects = getAllMarkdownMeta('projects');
  return { props: { projects } }
}
