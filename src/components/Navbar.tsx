"use client";

import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 z-50 flex w-full justify-center px-4 pt-4 sm:pt-6"
    >
      <nav className="flex items-center gap-4 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-2 shadow-lg backdrop-blur-md sm:gap-8 sm:px-6">
        {/* Main Links */}
        <ul className="flex items-center gap-4 text-sm font-medium text-zinc-300 sm:gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="transition-colors hover:text-cyan-400"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Separator */}
        <div className="h-4 w-[1px] bg-zinc-700" />

        {/* CTA Button for Freelancing/Jobs */}
        <a
          href="#contact"
          className="rounded-full bg-cyan-500 px-4 py-1.5 text-xs font-bold text-zinc-950 transition-transform hover:scale-105 sm:text-sm"
        >
          Hire Me
        </a>
      </nav>
    </motion.header>
  );
}