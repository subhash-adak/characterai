// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Mail } from "lucide-react";

// export default function AuthPage() {
//   const [isLogin, setIsLogin] = useState(true);

//   return (
//     <div className="relative z-8 flex items-center h-[100vh] justify-center bg-cover bg-center bg-no-repeat">
//       <div className="bg-[#1e1e1e]/90 p-10 rounded-lg max-w-md ml-12 backdrop-blur-sm">
//         <h1 className="text-5xl font-bold mb-2">
//           {isLogin ? "Get access to 10M+ Characters" : "Create your account"}
//         </h1>
//         <p className="text-xl mb-8">
//           {isLogin ? "Sign up in just ten seconds" : "Join the world of characters"}
//         </p>

//         <div className="space-y-4">
//           <button className="w-full bg-white text-black py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
//             <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
//               <g transform="matrix(1, 0, 0, 1, 0, 0)">
//                 <path
//                   d="M21.8,10.4h-10V14h5.7c-0.5,2.5-2.7,4.3-5.7,4.3c-3.5,0-6.3-2.8-6.3-6.3s2.8-6.3,6.3-6.3c1.5,0,2.9,0.5,4,1.4l2.8-2.8 C16.4,2.5,13.8,1.5,11,1.5c-6.1,0-11,4.9-11,11s4.9,11,11,11c6.1,0,10.5-4.3,10.5-10.5C21.5,12.2,21.7,11.3,21.8,10.4z"
//                   fill="#4285F4"
//                 ></path>
//                 <path
//                   d="M3.9,7.4l3.3,2.4c0.9-2.7,3.5-4.6,6.5-4.6c1.5,0,2.9,0.5,4,1.4l2.8-2.8C18.4,2,15.8,1,13,1C8.2,1,4.1,3.6,2.4,7.4 L3.9,7.4z"
//                   fill="#EA4335"
//                 ></path>
//                 <path
//                   d="M12.8,21.4c2.8,0,5.4-1,7.4-2.8l-3.6-2.8c-1,0.7-2.3,1.1-3.8,1.1c-2.9,0-5.4-1.8-6.3-4.3L3.9,15.4 C5.6,19.1,9.7,21.4,12.8,21.4z"
//                   fill="#34A853"
//                 ></path>
//                 <path
//                   d="M2.4,12.7c0-0.8,0.1-1.6,0.3-2.3l-3.8-3C-0.5,9.2-0.1,11,0,12.7c0.1,1.7,0.6,3.4,1.4,5l3.6-2.8 C2.6,14.1,2.4,13.4,2.4,12.7z"
//                   fill="#FBBC05"
//                 ></path>
//               </g>
//             </svg>
//             Continue with Google
//           </button>

//           <button className="w-full bg-white text-black py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
//             <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
//               <path
//                 d="M17.05,12.04c-0.03-2.53,2.07-3.75,2.16-3.81c-1.18-1.73-3.02-1.97-3.67-1.99c-1.56-0.16-3.05,0.92-3.84,0.92 c-0.79,0-2.02-0.9-3.32-0.87C6.17,6.33,4.3,7.55,3.31,9.4c-2.01,3.49-0.51,8.65,1.44,11.49c0.96,1.38,2.1,2.93,3.6,2.88 c1.45-0.06,1.99-0.93,3.73-0.93c1.74,0,2.23,0.93,3.75,0.9c1.55-0.03,2.53-1.4,3.47-2.79c1.1-1.6,1.55-3.15,1.57-3.23 C20.85,17.7,17.08,15.94,17.05,12.04z M14.12,5.38c0.8-0.97,1.34-2.31,1.19-3.65c-1.15,0.05-2.54,0.77-3.36,1.73 c-0.74,0.85-1.38,2.22-1.21,3.53C12.03,7.08,13.32,6.35,14.12,5.38z"
//                 fill="#000000"
//               ></path>
//             </svg>
//             Continue with Apple
//           </button>

//           <div className="relative flex items-center py-2">
//             <div className="flex-grow border-t border-gray-600"></div>
//             <span className="flex-shrink mx-4 text-gray-400">OR</span>
//             <div className="flex-grow border-t border-gray-600"></div>
//           </div>

//           <button className="w-full border border-gray-600 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
//             <Mail className="w-5 h-5" />
//             Continue with email
//           </button>
//         </div>

//         <p className="text-xs text-gray-400 mt-6 text-center">
//           By continuing, you agree with the
//           <br />
//           <Link href="/terms" className="hover:underline">
//             Terms
//           </Link>{" "}
//           and{" "}
//           <Link href="/privacy" className="hover:underline">
//             Privacy Policy
//           </Link>
//         </p>

//         <p className="text-center text-sm mt-6 text-gray-400">
//           {isLogin ? "Don’t have an account?" : "Already have an account?"} {" "}
//           <button
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-blue-400 hover:underline"
//           >
//             {isLogin ? "Register" : "Login"}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function AuthPage() {
  const backgrounds = [
    "/butterfly.gif",
    "/naturo.gif",
    "/girl.gif",
    "/nature.gif",
  ];

  const [isLogin, setIsLogin] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-white relative overflow-hidden">
      {/* Header (Same as Home) */}
      <nav className="flex justify-between items-center p-2 z-10 relative">
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-[#518af5] hover:scale-105 hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.4)] transition-all duration-300 ease-in-out"
        >
          character<span className="text-[#64f5fa] hover:text-white">.ai</span>
        </Link>
        
      </nav>

      {/* Background Image Rotating */}
      <div className="absolute inset-0 top-[9.2vh] z-0 h-[calc(100vh-9.2vh)]">
        <img
          src={backgrounds[currentIndex]}
          alt="Background"
          className="w-full h-full object-cover"
          key={backgrounds[currentIndex]}
        />
      </div>

      {/* Login/Register Form */}
      <div className="relative z-10 flex items-center justify-center h-[calc(100vh-9.2vh)]">
        <div className="bg-[#1e1e1e]/90 p-10 rounded-lg max-w-md backdrop-blur-sm">
          <h1 className="text-2xl font-bold mb-2">
            {isLogin ? "Create your account" : "Get access to 10M+ Characters"}
          </h1>
          <p className="text-xl mb-8 flex items-center justify-center">
            {isLogin ? "Sign up in just ten seconds" : "Sign in the world of characters"}
          </p>

          <div className="space-y-4">
            <button className="w-full bg-white text-black py-2 px-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors hover:text-white">
            <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <g transform="matrix(1, 0, 0, 1, 0, 0)">
                 <path
                  d="M21.8,10.4h-10V14h5.7c-0.5,2.5-2.7,4.3-5.7,4.3c-3.5,0-6.3-2.8-6.3-6.3s2.8-6.3,6.3-6.3c1.5,0,2.9,0.5,4,1.4l2.8-2.8 C16.4,2.5,13.8,1.5,11,1.5c-6.1,0-11,4.9-11,11s4.9,11,11,11c6.1,0,10.5-4.3,10.5-10.5C21.5,12.2,21.7,11.3,21.8,10.4z"
                  fill="#4285F4"
                ></path>
                
                
                
              </g>
            </svg>
              {/* Google icon here */}
              Continue with Google
            </button>

            <button className="w-full bg-white text-black py-2 px-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors hover:text-white">
              {/* Apple icon here */}
              <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
               <path
                d="M17.05,12.04c-0.03-2.53,2.07-3.75,2.16-3.81c-1.18-1.73-3.02-1.97-3.67-1.99c-1.56-0.16-3.05,0.92-3.84,0.92 c-0.79,0-2.02-0.9-3.32-0.87C6.17,6.33,4.3,7.55,3.31,9.4c-2.01,3.49-0.51,8.65,1.44,11.49c0.96,1.38,2.1,2.93,3.6,2.88 c1.45-0.06,1.99-0.93,3.73-0.93c1.74,0,2.23,0.93,3.75,0.9c1.55-0.03,2.53-1.4,3.47-2.79c1.1-1.6,1.55-3.15,1.57-3.23 C20.85,17.7,17.08,15.94,17.05,12.04z M14.12,5.38c0.8-0.97,1.34-2.31,1.19-3.65c-1.15,0.05-2.54,0.77-3.36,1.73 c-0.74,0.85-1.38,2.22-1.21,3.53C12.03,7.08,13.32,6.35,14.12,5.38z"
                fill="#000000"
              ></path>
            </svg>
              Continue with Apple
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-gray-600"></div>
              <span className="flex-shrink mx-4 text-gray-400">OR</span>
              <div className="flex-grow border-t border-gray-600"></div>
            </div>

            <button className="w-full border border-gray-600 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <Mail className="w-5 h-5" />
              Continue with email
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-6 text-center">
            By continuing, you agree with the <br />
            <Link href="/terms" className="hover:underline">Terms</Link> and{" "}
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          </p>

          <p className="text-center text-sm mt-6 text-gray-400">
            {isLogin ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-400 hover:underline"
            >
              {isLogin ? "Login" : "Register"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
