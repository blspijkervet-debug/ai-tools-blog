import { getAllCategories, getPostsByCategory, categoryLabels } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const cats = getAllCategories();
  return cats.map((c) => ({ slug: c }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const label = categoryLabels[slug];
  if (!label) return {};
  return {
    title: `${label} — Reviews en Vergelijkingen`,
    description: `Alle artikelen over ${label}. Onafhankelijke reviews en vergelijkingen voor Nederlandstaligen.`,
  };
}

export default async function CategoriePageRoute({ params }: Props) {
  const { slug } = await params;
  const label = categoryLabels[slug];
  if (!label) notFound();

  const posts = getPostsByCategory(slug);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <nav className="text-sm text-gray-400 mb-6 flex gap-2">
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-600">{label}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">{label}</h1>
      <p className="text-gray-500 mb-10">
        {posts.length} artikel{posts.length !== 1 ? "en" : ""} gevonden
      </p>

      {posts.length === 0 ? (
        <p className="text-gray-400">Nog geen artikelen in deze categorie.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block border border-gray-200 rounded-xl p-5 hover:border-indigo-400 hover:shadow-sm transition-all"
            >
              <h2 className="font-semibold text-gray-900 mb-2 leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                {post.description}
              </p>
              <time className="text-xs text-gray-400">
                {new Date(post.date).toLocaleDateString("nl-NL", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
