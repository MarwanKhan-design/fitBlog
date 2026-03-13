import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="bg-[#1A1A1A] border border-white/10 rounded-xl overflow-hidden hover:border-[#FF4D00]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#FF4D00]/10">
        {/* Cover image or gradient placeholder */}
        {post.coverImage ? (
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="aspect-[16/9] bg-gradient-to-br from-[#FF4D00]/20 to-transparent flex items-end p-6">
            <span
              className="text-6xl text-white/10 group-hover:text-white/20 transition-colors"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {post.category}
            </span>
          </div>
        )}

        <div className="p-6">
          {/* Category + Read time */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00]">
              {post.category}
            </span>
            <span className="text-xs text-white/40">{post.readTime}</span>
          </div>

          {/* Title */}
          <h2
            className="text-2xl text-white group-hover:text-[#FF4D00] transition-colors leading-tight mb-3"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em" }}
          >
            {post.title}
          </h2>

          {/* Excerpt */}
          <p className="text-white/50 text-sm leading-relaxed line-clamp-2 mb-4">
            {post.excerpt}
          </p>

          {/* Tags + Date */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/40 border border-white/10"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <time className="text-xs text-white/30 shrink-0 ml-2">{post.date}</time>
          </div>
        </div>
      </article>
    </Link>
  );
}
