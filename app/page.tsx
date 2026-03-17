import Link from "next/link";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 2);

  return (
    <div className="space-y-14">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-brand-100">Portfolio Starter</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Your Name</h1>
        <p className="max-w-2xl text-lg text-slate-300">
          I build performant web products with thoughtful UX and measurable outcomes.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Featured Projects</h2>
          <Link href="/projects" className="text-sm">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <h3 className="text-lg font-medium text-white">{project.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Latest Writing</h2>
          <Link href="/blog" className="text-sm">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <h3 className="text-lg font-medium text-white">{post.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{post.date}</p>
              <p className="mt-2 text-slate-300">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
