import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <span className="bg-purple-600/20 text-purple-400 px-4 py-1 rounded-full text-sm font-medium mb-4">
        AI-Powered Portfolio & Resume Builder
      </span>
      <h1 className="text-4xl md:text-6xl font-bold max-w-3xl mb-6">
        Build Your Developer Portfolio in <span className="text-purple-500">60 Seconds</span>
      </h1>
      <p className="text-slate-400 max-w-xl mb-8 text-lg">
        Enter your rough details, let Gemini AI write your professional bio, and get an instant shareable live link for your resume.
      </p>
      <Link
        href="/dashboard"
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition"
      >
        Create My Portfolio →
      </Link>
    </main>
  );
}
