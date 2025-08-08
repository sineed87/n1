"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ChevronsRight, LucideArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Barcode from "react-barcode";

import { Roboto } from "next/font/google"
const roboto = Roboto ({weight: ["400", "500", "700" ], subsets: ["latin"] })


import { Poppins } from "next/font/google"; 
const poppins = Poppins({ weight: ["400", "500", "700"], subsets: ["latin"] }); 

export default function ClientNav() {
  const pathname = usePathname();

  const slotsSpanRef = useRef<HTMLSpanElement | null>(null);
  const slotsDivRef = useRef<HTMLDivElement | null>(null);

  // State to delay barcode rendering until after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const span = slotsSpanRef.current;
    const div = slotsDivRef.current;

    if (!span || !div) return;

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power1.inOut" } });

    tl.to(span, {
      color: "#000000",
      scale: 1.2,
      duration: 0.6,
      repeat: -1,
      yoyo: true,
      transformOrigin: "center center",
    });

    const onEnter = () => tl.play();
    const onLeave = () => tl.pause(0);

    div.addEventListener("mouseenter", onEnter);
    div.addEventListener("mouseleave", onLeave);

    return () => {
      div.removeEventListener("mouseenter", onEnter);
      div.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const navLinks = [
    { name: "/Home", href: "/" },
    { name: "/About", href: "/about" },
    
    
    { name: "/Contact", href: "/contact" },
  ];

  return (
    <aside className="bg-white  text-black fixed top-0 left-0 min-h-screen border-r border-gray-200 flex">
      {/* Left vertical bar */}
      <div className="h-screen border-r border-gray-300 flex items-start justify-center pt-3 ">
        <div className={`${roboto.className}`}
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            textOrientation: "mixed",
            color: "#000",
            fontSize: "1.5rem",
            fontWeight: "semibold",
            padding: "15px",
          }}
        >
          trifecta®
        </div>
      </div>

      {/* Main content container with fixed width */}
      <div className={`${roboto.className} w-[450px]`}>
        <div className="border-b border-gray-300 p-5 flex items-center justify-between text-white bg-[#121212] cursor-pointer w-full">
          <h1 className="text-md pl-5 w-full">
            Book a 30-Min Call{" "}
            <span className="text-[#FC3637]"></span>
            <span className="text-gray-500 text-xs">with Jessica</span>
          </h1>
          <LucideArrowUpRight className="flex-shrink-0"/>
        </div>

        {/* Hoverable div */}
        <div ref={slotsDivRef} className="border-b border-gray-300 p-5 cursor-pointer w-full">
          <h1 className="text-xs text-black pl-5 w-full font-semibold flex items-center">
            <span
              ref={slotsSpanRef}
              className="text-[#FC3637] transition-colors duration-300 pr-1"
            >
              {/* You can add animated text here if desired */}
            </span>
            3 open slots for May 2025
            <div>
              <ChevronsRight
                className={`block text-lg pl-1 leading-3.5 w-full
                text-gray-900 font-semibold
                transition-transform duration-300 ease-in-out
                hover:text-[#FC3637] hover:translate-x-1
              `}
              />
            </div>
          </h1>
        </div>

        <div className="p-10 w-full flex flex-col">
          <nav className="space-y-1 w-full">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block text-2xl pl-2  w-full
                  ${pathname === link.href
                    ? "text-[#1E1E1E] font-semibold"
                    : "text-gray-900 font-normal"}
                  transition-transform duration-300 ease-in-out
                  hover:text-[#FC3637] hover:translate-x-1
                `}
              >
                {link.name}
              </Link>
              
            ))}
          </nav>
          

          {/* Barcode container */}
          <div
            style={{
              width: 200,
              height: 50,
              minWidth: 200,
              minHeight: 50,
              overflow: "visible",
              marginTop: "150px",
            }}
          >
            {mounted && (
              <Barcode
                value="123456789012"
                format="CODE128"
                width={1}
                height={40}
                displayValue={false}
                background="#fff"
                lineColor="#000"
              />
            )}
          </div>
          <div className="pl-2 pt-5 w-full flex flex-col">
            <p className="text-sm text-gray-500">+312-555-2468</p>
            <p className="text-2xl pt-5 font-bold text-black">
              noirhaus@trifecta.agency
            </p>

            <div className="text-xs mt-10">
              <p className="text-gray-500">© 2025 trifecta agency.</p>
              <p className="text-gray-500">All rights reserved.</p>

              {/* Social icons container */}
              <div className="flex space-x-4 mt-10 w-full">
                {/* Facebook */}
                <a href="#!" role="button" className="flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    style={{ color: "black" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a href="#!" role="button" className="flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    style={{ color: "black" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* Google */}
                <a href="#!" role="button" className="flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    style={{ color: "black" }}
                    viewBox="0 0 24 24"
                    strokeWidth="1"
                  >
                    <path
                      d="M7 11v2.4h3.97c-.16 1.029-1.2 3.02-3.97 3.02-2.39 0-4.34-1.979-4.34-4.42 0-2.44 1.95-4.42 4.34-4.42 1.36 0 2.27.58 2.79 1.08l1.9-1.83c-1.22-1.14-2.8-1.83-4.69-1.83-3.87 0-7 3.13-7 7s3.13 7 7 7c4.04 0 6.721-2.84 6.721-6.84 0-.46-.051-.81-.111-1.16h-6.61zm0 0 17 2h-3v3h-2v-3h-3v-2h3v-3h2v3h3v2z"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>

                {/* Twitter */}
                <a href="#!" role="button" className="flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    style={{ color: "black" }}
                    viewBox="0 0 24 24"
                    strokeWidth="1"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              </div>

              <div className="font-semibold leading-3 pt-10">
                <h1>20®</h1>
                <h1>25</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
