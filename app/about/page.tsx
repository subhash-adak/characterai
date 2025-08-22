"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="h-screen bg-[#121212] text-white overflow-hidden">
      {/* Fixed Header */}
      <nav className="flex justify-between items-center p-2 z-20 bg-[#121212] fixed top-0 left-0 w-full border-b border-gray-800">
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-[#518af5] hover:scale-105 hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.4)] transition-all duration-300 ease-in-out"
        >
          character<span className="text-[#64f5fa] hover:text-white">.ai</span>
        </Link>
      </nav>

      {/* Scrollable About Content */}
      <div className="overflow-y-auto h-full pt-6">
        <div className="max-w-4xl mx-auto px-6 py-12 sm:px-8 lg:px-12">
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            character.ai is a platform that brings characters to life through the power of artificial intelligence. Our mission is to build an engaging, intelligent space where users can interact with AI-driven personas that feel real, responsive, and emotionally intelligent.
          </p>

          <p className="text-gray-300 text-base sm:text-lg mt-6 leading-relaxed">
            Our team is composed of AI researchers, designers, and storytellers working together to create the next generation of interactive experiences. We believe AI can transform the way people learn, communicate, and connect.
          </p>

          <p className="text-gray-300 text-base sm:text-lg mt-6 leading-relaxed">
            Whether you're looking to simulate conversations with historical figures, build your own digital assistant, or just explore fun, fictional personalities — character.ai provides you the tools and platform to do so.
          </p>

          <p className="text-gray-300 text-base sm:text-lg mt-6 leading-relaxed">
            We're committed to maintaining user privacy, promoting safe interactions, and constantly evolving our models to better understand and serve you.
          </p>

          <p className="text-gray-500 text-sm mt-6 text-center">
            © 2025 character.ai — All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
