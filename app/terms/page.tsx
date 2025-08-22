"use client";

import Link from "next/link";

export default function TermsPage() {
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

      {/* Scrollable Terms Content */}
      <div className="overflow-y-auto h-full pt-20">
        <div className="max-w-3xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-6 mt-[-6vh] text-blue-400 text-center">
            Terms & Conditions
          </h1>
          <p className="text-gray-300 mb-4">
            Welcome to character.ai! These terms and conditions outline the rules and regulations for the use of our platform.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">1. Acceptance of Terms</h2>
          <p className="text-gray-400 mb-4">
            By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use character.ai if you do not accept all of the terms and conditions stated on this page.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">2. License</h2>
          <p className="text-gray-400 mb-4">
            Unless otherwise stated, character.ai and/or its licensors own the intellectual property rights for all material on the platform. All intellectual property rights are reserved. You may view and/or print pages from character.ai for your own personal use subject to restrictions set in these terms and conditions.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">3. User Accounts</h2>
          <p className="text-gray-400 mb-4">
            When you create an account with us, you must provide accurate and complete information. You are responsible for safeguarding your account and any activities under your login.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">4. Restrictions</h2>
          <ul className="list-disc pl-6 text-gray-400 mb-4">
            <li>You may not republish material from character.ai</li>
            <li>You may not sell, rent or sub-license material from character.ai</li>
            <li>You may not reproduce, duplicate or copy material for commercial purposes</li>
            <li>You may not use this platform to conduct any unlawful activity</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-2">5. Content Liability</h2>
          <p className="text-gray-400 mb-4">
            We shall have no responsibility or liability for any content appearing on your account. You agree to indemnify and defend us against all claims arising out of or based upon your content.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">6. Termination</h2>
          <p className="text-gray-400 mb-4">
            We may terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">7. Changes to Terms</h2>
          <p className="text-gray-400 mb-4">
            character.ai reserves the right to revise these terms at any time. By using this site, you agree to be bound by the current version of these terms and conditions.
          </p>

          <p className="text-sm text-gray-500 mt-8">
            {/* Last updated: April 22, 2025 */}
          </p>
        </div>
      </div>
    </div>
  );
}
