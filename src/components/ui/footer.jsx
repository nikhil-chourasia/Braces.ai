"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/app/Logo.png";

export default function Footer({ className = "" }) {
  const year = new Date().getFullYear();
  return (
    <footer className={`w-full border-t border-white/10 bg-gradient-to-b from-transparent to-black/20 backdrop-blur-sm ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src={Logo} alt="Braces.ai" className="h-6 w-6" width={24} height={24} />
            <span className="text-sm font-semibold text-white">Braces.ai</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-xs text-neutral-300">
          </nav>
          <div className="hidden sm:flex items-center gap-3 text-xs text-neutral-400">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href="https://github.com/nikhil-chourasia/Braces.ai" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <img src="/github-mark-white.svg" alt="GitHub" className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-neutral-400">© {year} Braces.ai. All rights reserved.</p>
          <p className="text-xs text-neutral-400">Made with <span aria-label="love" role="img">❤️</span> and <span aria-label="coffee" role="img">☕</span> in India</p>
        </div>
      </div>
    </footer>
  );
}


