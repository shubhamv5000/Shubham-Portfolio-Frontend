import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 px-5 py-12 text-center overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-80 h-20 bg-amber-400/10 blur-[70px] pointer-events-none" />
      <h3 className="relative text-2xl font-black text-white">
        SHUBHAM<span className="text-amber-400">.</span>
      </h3>
      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
        Full Stack Web Developer • MERN &amp; APIs
      </p>

      <div className="mt-5 flex justify-center gap-6 text-xs text-neutral-500">
        <a href="#profile" className="hover:text-amber-400 transition">
          Home
        </a>
        <a href="#skills" className="hover:text-amber-400 transition">
          Skills
        </a>
        <a href="#projects" className="hover:text-amber-400 transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-amber-400 transition">
          Contact
        </a>
      </div>

      <div className="mt-5 flex justify-center gap-5">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-neutral-400 hover:border-amber-400/50 hover:text-amber-400 transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-neutral-400 hover:border-amber-400/50 hover:text-amber-400 transition"
        >
          <FaLinkedin />
        </a>
      </div>

      <p className="mt-7 text-[10px] uppercase tracking-widest text-neutral-700">
        © 2026 Shubham Verma — All Rights Reserved
      </p>
    </footer>
  );
}
