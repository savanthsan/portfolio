import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] p-8">
      <Link
        href="/"
        className="px-5 py-3 border border-white bg-white text-black font-mono font-semibold text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
      >
        ← Back to Portfolio
      </Link>
    </main>
  );
}
