"use client";

import Link from "next/link";

export default function PrivacyPolicyPage() {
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

      {/* Scrollable Privacy Content */}
      <div className="overflow-y-auto h-full pt-20">
        <div className="max-w-3xl mx-auto p-8">
          <h1 className="text-4xl font-bold mb-6 mt-[-6vh] text-blue-400 text-center ">
            Privacy Policy
          </h1>

          <p className="text-gray-300 mb-4">
            This Privacy Policy explains how character.ai collects, uses, and protects your personal information when you use our services.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
          <p className="text-gray-400 mb-4">
            We may collect personal information such as your name, email address, usage data, and other details when you sign up or interact with the platform.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
          <p className="text-gray-400 mb-4">
            The information we collect is used to provide and improve our services, personalize user experience, send notifications, and ensure platform security.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">3. Data Sharing and Disclosure</h2>
          <p className="text-gray-400 mb-4">
            We do not sell or rent your personal data. We may share your data with trusted third parties only for service delivery, legal compliance, or business operations.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">4. Cookies and Tracking</h2>
          <p className="text-gray-400 mb-4">
            We use cookies and similar tracking technologies to enhance user experience and analyze website usage. You can manage your cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">5. Data Security</h2>
          <p className="text-gray-400 mb-4">
            We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">6. Your Rights</h2>
          <p className="text-gray-400 mb-4">
            You have the right to access, update, or delete your personal information at any time. Please contact us for any data-related requests.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">7. Children's Privacy</h2>
          <p className="text-gray-400 mb-4">
            Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">8. Updates to This Policy</h2>
          <p className="text-gray-400 mb-4">
            We may update this Privacy Policy from time to time. Continued use of our services after updates constitutes acceptance of the revised policy.
          </p>

          <p className="text-sm text-gray-500 mt-8">
            {/* Last updated: April 22, 2025 */}
          </p>
        </div>
      </div>
    </div>
  );
}