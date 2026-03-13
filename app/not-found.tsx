import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p
        className="text-[20rem] text-white/5 leading-none select-none"
        style={{ fontFamily: "var(--font-display)" }}
      >
        404
      </p>
      <h1
        className="text-6xl text-white -mt-20 mb-4"
        style={{ fontFamily: "var(--font-display)" }}
      >
        POST NOT FOUND
      </h1>
      <p className="text-white/40 mb-8">That article doesn't exist — yet.</p>
      <Link
        href="/blog"
        className="bg-[#FF4D00] text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-orange-500 transition-colors"
      >
        Back to Blog
      </Link>
    </div>
  );
}
