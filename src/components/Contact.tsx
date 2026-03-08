"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Briefcase } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 sm:px-8">
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -z-10 h-[200px] w-[300px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>
        
        <p className="mt-6 text-lg text-zinc-400">
          I'm currently looking for new opportunities in machine learning and full-stack development. Whether you have a question, a freelance project, or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <a
            href="mailto:your.email@example.com"
            className="flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-4 text-sm font-semibold text-zinc-950 transition-transform hover:scale-105"
          >
            <Mail className="h-5 w-5" />
            Say Hello
          </a>
        </div>

        {/* Social Links */}
        <div className="mt-16 flex justify-center gap-6">
          <a href="#" className="text-zinc-500 transition-colors hover:text-cyan-400">
            <span className="sr-only">GitHub</span>
            <Github className="h-6 w-6" />
          </a>
          <a href="#" className="text-zinc-500 transition-colors hover:text-cyan-400">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="#" className="text-zinc-500 transition-colors hover:text-cyan-400" title="Fiverr / Freelance">
            <span className="sr-only">Freelance</span>
            <Briefcase className="h-6 w-6" />
          </a>
        </div>
      </motion.div>

      {/* Simple Footer */}
      <footer className="absolute bottom-4 text-sm text-zinc-600">
        © {new Date().getFullYear()} Designed & Built by You.
      </footer>
    </section>
  );
}