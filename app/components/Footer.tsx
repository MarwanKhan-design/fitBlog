import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <span
          className="text-4xl tracking-widest text-white/20"
          style={{ fontFamily: "var(--font-display)" }}
        >
          FITBLOG
        </span>
        <p className="text-white/30 text-sm">
          © {new Date().getFullYear()} FitBlog. Built with Next.js & Markdown.
        </p>
        <div className="flex gap-6 text-sm text-white/40">
          <Link href="/blog" className="hover:text-[#FF4D00] transition-colors">Blog</Link>
          <Link href="/" className="hover:text-[#FF4D00] transition-colors">Home</Link>
        </div>
      </div>
    </footer>
  );
}
