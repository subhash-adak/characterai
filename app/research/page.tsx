"use client";

import Link from "next/link";

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#121212] border-b border-gray-800 px-4 py-2 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-[#518af5] transition duration-300"
        >
          character<span className="text-[#64f5fa]">.ai</span>
        </Link>
      </nav>

      <main className="pt-[72px] px-4 sm:px-8 max-w-4xl mx-auto space-y-6">
        <p className="text-white/90 text-base leading-relaxed">
          Our research focuses on conversational agents, alignment, safety, and human-AI interaction.
          We publish papers, contribute to open datasets, and engage with the research community.
        </p>
        <p className="text-white/70 text-base">
          Follow our research publications and collaborations with academic institutions.
          We’re committed to transparency and advancing responsible AI.
        </p>
      </main>
    </div>
  );
}
