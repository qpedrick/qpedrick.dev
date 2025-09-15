import Link from "next/link";
import { allProjects } from "contentlayer/generated";

export default function Work() {
  const projects = [...allProjects].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Selected Work</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(p => (
          <Link key={p._id} href={p.url} className="card p-5 hover:shadow-md transition">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-sm text-neutral-600">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech?.map(t => <span key={t} className="badge">{t}</span>)}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}