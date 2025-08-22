"use client";

import Link from "next/link";

export default function CharactersPage() {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Fixed Header */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#121212] border-b border-gray-800 px-4 py-2 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-[#518af5] transition duration-300"
        >
          character<span className="text-[#64f5fa]">.ai</span>
        </Link>
      </nav>

      {/* Content */}
      <main className="pt-[72px] px-4 sm:px-8 max-w-4xl mx-auto space-y-6">
        <p className="text-white/90 text-base leading-relaxed">
          Discover and interact with 10M+ characters built by people around the world.
          Characters range from helpful assistants and role-play companions to
          educational guides and fan-made personalities.
        </p>
        <p className="text-white/70 text-base">
          Whether you're looking to chat, create, or explore, our platform is designed to connect users with intelligent, responsive AI characters.
        </p>
      </main>
    </div>
  );
}
