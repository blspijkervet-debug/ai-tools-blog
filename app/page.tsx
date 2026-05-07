import Link from "next/link";
import { getAllPosts, categoryLabels } from "@/lib/posts";

const categories = [
  { slug: "ai-schrijftools", emoji: "✍️", desc: "Jasper, Writesonic, Copy.ai" },
  { slug: "ai-beeldgenerators", emoji: "🎨", desc: "Midjourney, DALL-E, Stable Diffusion" },
  { slug: "ai-chatbots", emoji: "💬", desc: "ChatGPT, Claude, Gemini" },
  { slug: "seo-tools", emoji: "📈", desc: "Semrush, Ahrefs, Ubersuggest" },
  { slug: "productiviteit", emoji: "⚡", desc: "Notion AI, Otter.ai, Fireflies" },
];

export default function Home() {
  const allPosts = getAllPosts();
  const featured = allPosts.filter((p) => p.featured).slice(0, 3);
  const recent = allPosts.slice(0, 6);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Hero */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Vind de beste AI tool voor jouw situatie
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Onafhankelijke reviews, eerlijke vergelijkingen en praktische gidsen
          voor Nederlandstaligen. Gratis. Geen reclame.
        </p>
      </section>

      {/* Categories */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Categorieën</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorie/${cat.slug}`}
              className="border border-gray-200 rounded-xl p-4 hover:border-indigo-400 hover:shadow-sm transition-all text-center"
            >
              <span className="text-3xl block mb-2">{cat.emoji}</span>
              <span className="font-semibold text-sm text-gray-800 block mb-1">
                {categoryLabels[cat.slug]}
              </span>
              <span className="text-xs text-gray-400">{cat.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured articles */}
      {featured.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Uitgelichte artikelen
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((post) => (
              <PostCard key={post.slug} post={post} featured />
            ))}
          </div>
        </section>
      )}

      {/* Recent articles */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Recente artikelen
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {recent.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

function PostCard({
  post,
  featured = false,
}: {
  post: ReturnType<typeof getAllPosts>[0];
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`block border border-gray-200 rounded-xl p-5 hover:border-indigo-400 hover:shadow-sm transition-all ${featured ? "bg-indigo-50/30" : ""}`}
    >
      <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
        {categoryLabels[post.category] ?? post.category}
      </span>
      <h3 className="font-semibold text-gray-900 mt-1 mb-2 leading-snug">
        {post.title}
      </h3>
      <p className="text-sm text-gray-500 line-clamp-2">{post.description}</p>
      <span className="text-xs text-gray-400 mt-3 block">
        {new Date(post.date).toLocaleDateString("nl-NL", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </span>
    </Link>
  );
}
