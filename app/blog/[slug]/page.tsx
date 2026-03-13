import { getPost, getAllPostSlugs, getAllPosts } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "../../components/PostCard";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  try {
    const post = await getPost(params.slug);
    return {
      title: `${post.title} — FitBlog`,
      description: post.excerpt,
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function PostPage({ params }: Props) {
  let post;
  try {
    post = await getPost(params.slug);
  } catch {
    notFound();
  }

  // Related: same category, different slug
  const related = getAllPosts()
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20">
      {/* Back link */}
      <div className="max-w-4xl mx-auto px-6 mb-10">
        <Link
          href="/blog"
          className="text-white/40 hover:text-[#FF4D00] text-sm uppercase tracking-widest font-semibold transition-colors"
        >
          ← Back to Blog
        </Link>
      </div>

      {/* Cover image */}
      {post.coverImage && (
        <div className="max-w-6xl mx-auto px-6 mb-12">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full rounded-2xl max-h-[500px] object-cover"
          />
        </div>
      )}

      {/* Article header */}
      <header className="max-w-4xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-4 mb-6">
          <Link
            href={`/blog?category=${post.category}`}
            className="text-[#FF4D00] text-sm font-bold uppercase tracking-widest hover:underline"
          >
            {post.category}
          </Link>
          <span className="text-white/20">·</span>
          <span className="text-white/40 text-sm">{post.readTime}</span>
          <span className="text-white/20">·</span>
          <time className="text-white/40 text-sm">{post.date}</time>
        </div>

        <h1
          className="text-6xl md:text-8xl text-white leading-none mb-6"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em" }}
        >
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-white/50 text-xl leading-relaxed">{post.excerpt}</p>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/40 border border-white/10"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6 mb-12">
        <div className="h-px bg-gradient-to-r from-[#FF4D00] via-white/10 to-transparent" />
      </div>

      {/* Article body */}
      <article className="max-w-4xl mx-auto px-6">
        <div
          className="prose-blog"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 mt-24">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-5xl text-white"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              MORE IN {post.category.toUpperCase()}
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
