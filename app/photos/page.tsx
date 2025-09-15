import Link from "next/link";
import { allAlbums } from "contentlayer/generated";

export default function Photos() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Photo Albums</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {allAlbums.map(a => (
          <Link key={a._id} href={a.url} className="card p-5 hover:shadow-md">
            <h3 className="font-semibold">{a.title}</h3>
            <p className="text-sm text-neutral-600">{a.description ?? ""}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}