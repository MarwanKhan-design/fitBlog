import Link from "next/link";
import { getAllPosts, getAllCategories } from "@/lib/posts";
import PostCard from "./components/PostCard";

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const featured = posts[0];
  const rest = posts.slice(1, 7);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
        {/* Background text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden
        >
          <span
            className="text-[28vw] font-black text-white/[0.02] leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FIT
          </span>
        </div>

        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-[#FF4D00] text-sm font-bold uppercase tracking-widest mb-6">
              Workout Blog
            </span>
            <h1
              className="text-[12vw] md:text-[8rem] leading-none text-white mb-8"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
            >
              TRAIN.<br />
              <span className="text-[#FF4D00]">GROW.</span><br />
              REPEAT.
            </h1>
            <p className="text-white/50 text-xl max-w-xl mb-10 leading-relaxed">
              Workout guides, strength programs, and fitness tips written in plain Markdown — no fluff, just results.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/blog"
                className="bg-[#FF4D00] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-orange-500 transition-colors"
              >
                Read Articles
              </Link>
              <Link
                href="/blog"
                className="border border-white/20 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                Browse by Category
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories strip */}
      <section className="border-y border-white/10 py-5 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6 flex gap-6 min-w-max">
          <span className="text-white/30 text-sm uppercase tracking-widest self-center">Categories:</span>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${cat}`}
              className="text-sm font-semibold uppercase tracking-widest text-white/60 hover:text-[#FF4D00] transition-colors px-4 py-2 border border-white/10 rounded-full hover:border-[#FF4D00]/50"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="max-w-7xl mx-auto px-6 mt-20">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-5xl text-white"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              FEATURED
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <Link href={`/blog/${featured.slug}`} className="group block">
            <div className="grid md:grid-cols-2 gap-0 bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/10 hover:border-[#FF4D00]/40 transition-all">
              {featured.coverImage ? (
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full min-h-[320px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              ) : (
                <div className="min-h-[320px] bg-gradient-to-br from-[#FF4D00]/30 via-[#FF4D00]/10 to-transparent flex items-end p-10">
                  <span
                    className="text-[8rem] text-white/10 leading-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {featured.category}
                  </span>
                </div>
              )}
              <div className="p-10 flex flex-col justify-center">
                <span className="text-[#FF4D00] text-sm font-bold uppercase tracking-widest mb-4">
                  {featured.category} · {featured.readTime}
                </span>
                <h2
                  className="text-5xl text-white group-hover:text-[#FF4D00] transition-colors mb-4 leading-tight"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em" }}
                >
                  {featured.title}
                </h2>
                <p className="text-white/50 leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex gap-2 flex-wrap mb-6">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="text-xs text-white/40 border border-white/10 px-2 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="text-[#FF4D00] font-bold uppercase tracking-widest text-sm">
                  Read Article →
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Latest posts grid */}
      {rest.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 mt-20 mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-5xl text-white"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              LATEST
            </span>
            <div className="flex-1 h-px bg-white/10" />
            <Link href="/blog" className="text-sm text-[#FF4D00] font-semibold uppercase tracking-widest hover:underline">
              All Posts →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
