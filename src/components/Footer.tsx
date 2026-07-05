"use client";

import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#060609]">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-xs font-bold text-white">
              MF
            </div>
            <span className="text-sm text-muted">
              &copy; {new Date().getFullYear()} Muhammed Fayiz
            </span>
          </div>

          {/* Built with */}
          <div className="flex items-center gap-1.5 text-xs text-muted/60">
            Built with
            <FaHeart className="text-red-400" size={10} />
            using
            <SiNextdotjs size={14} />
            <span>&amp;</span>
            <SiTailwindcss size={14} />
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/muhammedfayiz122"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammed-fayiz-7553ba22a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
