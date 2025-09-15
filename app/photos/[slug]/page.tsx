import { notFound } from "next/navigation";
import { allAlbums } from "contentlayer/generated";
import Image from "next/image";

export async function generateStaticParams() {
  return allAlbums.map(a => ({ slug: a.slug }));
}

export default function AlbumPage({ params }: { params: { slug: string } }) {
  const album = allAlbums.find(a => a.slug === params.slug);
  if (!album) return notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{album.title}</h1>
      {album.description && <p className="text-neutral-700">{album.description}</p>}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {album.photos?.map((p, i) => (
          <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft">
            <Image alt={p.alt} src={p.src} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}