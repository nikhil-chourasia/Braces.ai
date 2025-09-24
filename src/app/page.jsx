"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";

export default function Home() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query) return;
    router.push("/search?q=" + encodeURIComponent(query));
  };

  return (
    <BackgroundBeamsWithCollision className="flex min-h-screen w-full flex-col items-center justify-center px-4">
      <h2 className="text-2xl relative z-20 md:text-4xl lg:text-7xl font-bold text-center text-black dark:text-white font-sans tracking-tight">
        Summarise Documentations <br /> with{" "}
        <br />
        <div className="relative mx-auto inline-block w-max [filter:drop-shadow(0px_1px_3px_rgba(27,_37,_80,_0.14))]">
          <div className="absolute left-0 top-[0px] bg-clip-text bg-no-repeat text-transparent bg-gradient-to-r py-4 from-purple-500 via-violet-500 to-pink-500 [text-shadow:0_0_rgba(0,0,0,0.1)]">
            <span className="">Braces.ai</span>
          </div>
          <div className="relative bg-clip-text text-transparent bg-no-repeat bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 py-4">
            <span className="">Braces.ai</span>
          </div>
        </div>
      </h2>
  <form onSubmit={handleSubmit} className="relative z-20 mt-16 flex items-center justify-center w-full max-w-xl">
        <div className="flex items-center w-[640px] bg-[#010B13] rounded-xl border border-transparent focus-within:border-[#E6F0FF] focus-within:border-[2px] transition-all duration-300 h-14">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you wanna learn?"
            className="w-[calc(100%-48px)] px-6 py-2 bg-transparent text-white placeholder-gray-400 focus:outline-none rounded-l-md"
          />
          <button
            type="submit"
            className="h-10 w-10 bg-blue-600 flex justify-center items-center rounded-xl cursor-pointer hover:bg-blue-700 transition-colors duration-300 ml-2 mr-2"
          >
            <img src="/search.svg" alt="Search" className="w-4 h-4"/>
          </button>
        </div>
      </form>
    </BackgroundBeamsWithCollision>
  );
}