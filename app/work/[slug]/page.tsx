import { allProjects } from "contentlayer/generated";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return allProjects.map(p => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = allProjects.find(p => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <article className="prose">
      <h1>{project.title}</h1>
      <p className="text-neutral-600">{project.summary}</p>
      {/* TODO: render MDX body with a client component next pass */}
    </article>
  );
}