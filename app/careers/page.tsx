"use client";

import Link from "next/link";

export default function CareersPage() {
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
          We're building the future of conversational AI. Join a team of engineers, designers, and storytellers dedicated to pushing boundaries.
        </p>
        <p className="text-white/70 text-base">
          Explore open roles across frontend, backend, machine learning, and community engagement. Let’s build the next generation of AI together.
        </p>
      </main>
    </div>
  );
}
