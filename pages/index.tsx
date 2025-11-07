import Link from 'next/link';
import { GetStaticProps } from 'next';
import { site } from '../lib/siteConfig';
import { getAllMarkdownMeta } from '../lib/markdown';

type Props = {
  projects: any[];
};

export default function Home({ projects }: Props) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Turning Ideas Into Digital Impact
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl">
            I’m <strong>Imam Fachrul Razi</strong> — Project Manager & Digital Product Enthusiast.
            Building impactful digital products that works, scales, and matters.
          </p>

          <div className="mt-6 flex gap-3">
            <Link
              href="/projects"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              See My Work
            </Link>
            <Link
              href="/contact"
              className="border border-gray-700 text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Let’s Talk
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-52 h-52 rounded-xl overflow-hidden shadow-lg bg-gradient-to-tr from-[#061123] to-[#0b1724] flex items-center justify-center">
            <img
              src="/images/avatar.jpg"
              alt="Imam Fachrul Razi"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-white">Featured Projects</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p: any) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="block p-5 rounded-lg bg-[#0E1620] hover:scale-[1.02] transition-transform"
            >
              <div className="text-sm text-gray-400">{p.type ?? 'Project'}</div>
              <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{p.description}</p>
              <div className="mt-3 text-xs text-gray-400">
                Role: {p.role ?? 'Project Manager'}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const projects = getAllMarkdownMeta('projects');
  return { props: { projects } };
};
