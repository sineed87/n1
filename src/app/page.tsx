"use client";

import localFont from 'next/font/local';

const montreg = localFont({
  src: [
    {
      path: '/fonts/AGaramondPro-Italic.otf',
    },
  ],
});



import { Roboto } from "next/font/google"
const roboto = Roboto({ weight: ["400", "500", "700"], subsets: ["latin"] })

import { Poppins } from "next/font/google"; 
const poppins = Poppins({ weight: ["400", "500", "700"], subsets: ["latin"] }); 

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col p-20 bg-[#E5E2DE] "

    >
      {/* Top row */}
      <div className="flex justify-between items-start  ">

        <div className={`${poppins.className}`}>
          <div className="text-black max-w-xs">
            <h1 className="text-4xl font-bold mb-2">(t)®</h1>
            <p>
              We build websites, apps & campaigns that actually move the needle
              for growing brands.
            </p>
          </div>
        </div>
        {/* Left side */}


        {/* Right side - live local time */}
        <div className="text-black text-right text-lg font-mono">
          {time.toLocaleTimeString()}
          <br />
          {time.toLocaleDateString()}
        </div>
      </div>

      {/* Centered big text */}
      <div className={`${poppins.className}`}>
        <div className=" flex items-center justify-center pt-20 pb-20">
          <h1 className="text-black text-[7rem] font-bold leading-26  tracking-tighter  ">
           We build bold ideas Into unforgettable digital <span className={`${montreg.className} text-[11rem]  font-thin`}>experiences.</span> 
          </h1>


        </div>
      </div>

      <div className={`${roboto.className}  flex`}>
        <button className="group relative inline-flex h-18 items-cente rounded-full text-sm r justify-center overflow-hidden font-medium">
          <div className="inline-flex h-18 font-medium translate-y-0 items-center justify-center bg-[#FC3637] px-9 text-lg text-black dark:text-white transition group-hover:-translate-y-[150%]">
            Contact me
          </div>
          <div className="absolute inline-flex h-18 w-full translate-y-[100%] items-center justify-center bg-[#121212] dark:bg-[#656fe2] px-9 text-xl text-neutral-50 transition duration-300 group-hover:translate-y-0">
            Contact me
          </div>
        </button>

        <div className="pl-8">
          <button className="group relative inline-flex h-18 items-center rounded-full justify-center overflow-hidden font-medium">
            <div className="inline-flex h-18 translate-y-0 items-center justify-center bg-[#ffffff] px-9 text-xl text-black transition group-hover:-translate-y-[150%]">
              See our work
            </div>
            <div className="absolute inline-flex h-18 w-full translate-y-[100%] items-center justify-center bg-[#394481] dark:bg-[#656fe2] px-9 text-xl text-neutral-50 transition duration-300 group-hover:translate-y-0">
              Contact me
            </div>
          </button>
        </div>

      </div>



    </div>
  );
}
