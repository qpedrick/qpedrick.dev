import Image from "next/image";
import Link from "next/link";
import { allProjects, allPosts } from "contentlayer/generated";

export default function Home() {
  const featured = allProjects.filter(p => p.featured).slice(0, 1);
  const latestPosts = [...allPosts]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Quinton Ulysses Pedrick
          </h1>
          <p className="text-neutral-700">
            Engineer • Builder • Photographer. IoT→cloud pipelines, AI-for-education,
            and mid-century modern aesthetics.
          </p>
          <div className="flex gap-3">
            <Link href="/work" className="btn btn-primary">View Work</Link>
            <Link href="/photos" className="btn">Browse Photos</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft">
          <Image alt="Hero" src="/images/hero.jpeg" fill className="object-cover" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Featured Project</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map(p => (
            <Link key={p._id} href={p.url} className="card p-5 hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-1">{p.title}</h3>
              <p className="text-sm text-neutral-600 mb-3">{p.summary}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech?.map(t => <span key={t} className="badge">{t}</span>)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Latest Writing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {latestPosts.map(post => (
            <Link key={post._id} href={post.url} className="card p-5 hover:shadow-md transition">
              <h3 className="font-semibold mb-1">{post.title}</h3>
              <p className="text-sm text-neutral-600">{post.description ?? ""}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}