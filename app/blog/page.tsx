import { getAllPosts, getAllCategories } from "@/lib/posts";
import PostCard from "../components/PostCard";
import Link from "next/link";

interface Props {
  searchParams: { category?: string; search?: string };
}

export default function BlogPage({ searchParams }: Props) {
  const allPosts = getAllPosts();
  const categories = getAllCategories();
  const activeCategory = searchParams.category ?? "";
  const searchQuery = searchParams.search?.toLowerCase() ?? "";

  const filtered = allPosts.filter((p) => {
    const matchCat = activeCategory
      ? p.category.toLowerCase() === activeCategory.toLowerCase()
      : true;
    const matchSearch = searchQuery
      ? p.title.toLowerCase().includes(searchQuery) ||
        p.excerpt.toLowerCase().includes(searchQuery) ||
        p.tags.some((t) => t.toLowerCase().includes(searchQuery))
      : true;
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-28 min-h-screen max-w-7xl mx-auto px-6 pb-20">
      {/* Header */}
      <div className="mb-12">
        <h1
          className="text-8xl md:text-[9rem] text-white mb-4 leading-none"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em" }}
        >
          THE BLOG
        </h1>
        <p className="text-white/40 text-lg max-w-xl">
          All articles, guides, and training breakdowns — sorted by newest first.
        </p>
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        {/* Search */}
        <form method="GET" action="/blog" className="flex gap-2 flex-1">
          {activeCategory && (
            <input type="hidden" name="category" value={activeCategory} />
          )}
          <input
            type="text"
            name="search"
            defaultValue={searchParams.search ?? ""}
            placeholder="Search articles..."
            className="flex-1 bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]/50 text-sm"
          />
          <button
            type="submit"
            className="bg-[#FF4D00] text-white px-5 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider hover:bg-orange-500 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap">
          <Link
            href="/blog"
            className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider border transition-colors ${
              !activeCategory
                ? "bg-[#FF4D00] border-[#FF4D00] text-white"
                : "border-white/10 text-white/50 hover:border-[#FF4D00]/50 hover:text-[#FF4D00]"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${cat}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider border transition-colors ${
                activeCategory === cat
                  ? "bg-[#FF4D00] border-[#FF4D00] text-white"
                  : "border-white/10 text-white/50 hover:border-[#FF4D00]/50 hover:text-[#FF4D00]"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-white/30 text-sm mb-8">
        {filtered.length} article{filtered.length !== 1 ? "s" : ""}
        {activeCategory ? ` in "${activeCategory}"` : ""}
        {searchQuery ? ` matching "${searchQuery}"` : ""}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <p
            className="text-6xl text-white/10 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            NO POSTS
          </p>
          <p className="text-white/30">
            No articles found. Try a different category or search term.
          </p>
        </div>
      )}
    </div>
  );
}
