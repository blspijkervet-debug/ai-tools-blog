import { getAllPosts, getPost, categoryLabels } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6 flex gap-2">
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/categorie/${post.category}`}
          className="hover:text-indigo-600"
        >
          {categoryLabels[post.category] ?? post.category}
        </Link>
        <span>/</span>
        <span className="text-gray-600 truncate">{post.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-10">
        <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
          {categoryLabels[post.category] ?? post.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 leading-tight">
          {post.title}
        </h1>
        <p className="text-lg text-gray-500 mb-4">{post.description}</p>
        <time className="text-sm text-gray-400">
          {new Date(post.date).toLocaleDateString("nl-NL", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      </header>

      {/* Affiliate disclaimer box */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800">
        <strong>Transparantie:</strong> Dit artikel bevat affiliate links. Als
        je via onze link koopt, ontvangen wij een kleine commissie — zonder
        extra kosten voor jou. Dit helpt ons onafhankelijk te blijven.
      </div>

      {/* Content */}
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="mt-10 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Back link */}
      <div className="mt-10">
        <Link
          href={`/categorie/${post.category}`}
          className="text-indigo-600 hover:underline text-sm"
        >
          Meer artikelen over {categoryLabels[post.category] ?? post.category}
        </Link>
      </div>
    </article>
  );
}
