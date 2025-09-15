import { allPosts } from "contentlayer/generated";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return allPosts.map(p => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = allPosts.find(p => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <article className="prose">
      <h1>{post.title}</h1>
      {/* TODO: render MDX body with a client component next pass */}
      <p className="text-neutral-600">{post.description}</p>
    </article>
  );
}