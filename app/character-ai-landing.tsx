
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Mail } from "lucide-react";
// import { useEffect, useState } from "react";

// export default function CharacterAILanding() {
//   const backgrounds = [
//     "/butterfly.gif",
//     "/naturo.gif",
//     "/girl.gif",
//     "/nature.gif",
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#121212] text-white">
//       {/* Navigation */}
//       <nav className="flex justify-between items-center p-2">
//         <Link
//           href="/"
//           className="text-2xl font-bold text-white hover:text-[#518af5] hover:scale-105 hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.4)] transition-all duration-300 ease-in-out"
//         >
//           character<span className="text-[#64f5fa] hover:text-white">.ai</span>
//         </Link>
//         <div className="flex items-center gap-6">
//           <Link
//             href="/about"
//             className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
//           >
//             About
//           </Link>
//           <Link
//             href="/blog"
//             className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
//           >
//             Characters
//           </Link>
//           <Link
//             href="/contact"
//             className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
//           >
//             Careers
//           </Link>
//           <Link
//             href="/contact"
//             className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
//           >
//             Blogs
//           </Link>
//           <Link
//             href="/contact"
//             className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
//           >
//             Research
//           </Link>
//         </div>

//         <div className="flex items-center gap-4">
//           <Link
//             href="/signup"
//             className=" text-white  hover:bg-white hover:text-black transition-colors px-4 py-1.5 rounded-full font-medium"
//           >
//             Sign Up
//           </Link>
//           <Link
//             href="/signin"
//             className=" text-white  hover:bg-white hover:text-black transition-colors px-4 py-1.5 rounded-full font-medium"
//           >
//             Sign In
//           </Link>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <div className="relative w-full h-[calc(100vh-9.2vh)] overflow-hidden">
//         {/* Background Image - Rotating GIFs */}
//         <div className="absolute inset-0 z-0">
//   <img
//     src={backgrounds[currentIndex]}
//     alt="Rotating background"
//     className="absolute inset-0 w-full h-100vh object-hidden"
//     key={backgrounds[currentIndex]}
//   />
// </div>


//         {/* Sign Up Panel */}

//       </div>
//     </div>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function CharacterAILanding() {
  const backgrounds = [
    "/butterfly.gif",
    "/naturo.gif",
    "/girl.gif",
    "/nature.gif",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-2 px-4 md:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl sm:text-2xl font-bold text-white hover:text-[#518af5] hover:scale-105 hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.4)] transition-all duration-300 ease-in-out flex-shrink-0"
        >
          character<span className="text-[#64f5fa] hover:text-white">.ai</span>
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex flex-col space-y-1 p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6">
          <Link
            href="/about"
            className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
          >
            About
          </Link>
          <Link
            href="/characters"
            className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
          >
            Characters
          </Link>
          <Link
            href="/careers"
            className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
          >
            Careers
          </Link>
          <Link
            href="/blogs"
            className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
          >
            Blogs
          </Link>
          <Link
            href="/research"
            className="text-white transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-2 py-1 rounded-full"
          >
            Research
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-2 lg:gap-4">
          <Link
            href="/signup"
            className="text-white hover:bg-white hover:text-black transition-colors px-3 lg:px-4 py-1.5 rounded-full font-medium"
          >
            Sign Up
          </Link>
          <Link
            href="/signin"
            className="text-white hover:bg-white hover:text-black transition-colors px-3 lg:px-4 py-1.5 rounded-full font-medium"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Mobile Menu (shown when toggled) */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#121212] py-4 px-6 border-b border-gray-800">
          {/* Mobile Navigation Links - Now in a scrollable row */}
          <div className="flex overflow-x-auto p-1 gap-3 hide-scrollbar">
            <Link
              href="/about"
              className="text-white transition-all duration-300 whitespace-nowrap ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-3 py-1 rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-white transition-all duration-300 whitespace-nowrap ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-3 py-1 rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Characters
            </Link>
            <Link
              href="/contact"
              className="text-white transition-all duration-300 whitespace-nowrap ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-3 py-1 rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className="text-white transition-all duration-300 whitespace-nowrap ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#518af5] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-3 py-1 rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Blogs
            </Link>
            <Link
              href="/contact"
              className="text-white transition-all duration-300 whitespace-nowrap ease-in-out transform hover:scale-105 hover:font-semibold hover:text-[#6f6ffc] hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] hover:bg-white px-3 py-1 rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Research
            </Link>
          </div>
          
          {/* Sign up and Sign in buttons in a row */}
          <div className="flex justify-center items-center gap-6 pt-1 mb-[-12] border-t border-gray-800">
            <Link
              href="/signup"
              className="text-white hover:bg-white hover:text-black transition-colors px-3 py-1.5 rounded-full font-medium text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Link>
            <Link
              href="/signin"
              className="text-white hover:bg-white hover:text-black transition-colors px-3 py-1.5 rounded-full font-medium text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative w-full h-[calc(100vh-2.9rem)] sm:h-[calc(100vh-9.2vh)] overflow-hidden">
        {/* Background Image - Rotating GIFs */}
        <div className="absolute inset-0 z-0">
          <img
            src={backgrounds[currentIndex]}
            alt="Rotating background"
            className="absolute inset-0 w-full h-full object-cover"
            key={backgrounds[currentIndex]}
          />
        </div>

        {/* Optional: Add content overlay in hero section */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-4 sm:px-6 lg:px-8">
          {/* You can add hero content here if needed */}
        </div>
      </div>
      
      {/* Add custom style for hiding scrollbar */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}