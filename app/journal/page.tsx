import Link from "next/link";
import { allPosts } from "contentlayer/generated";

export default function Journal() {
  const posts = [...allPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Journal</h1>
      <div className="grid gap-4">
        {posts.map(p => (
          <Link key={p._id} href={p.url} className="card p-5 hover:shadow-md">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-neutral-600">{p.description ?? ""}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}