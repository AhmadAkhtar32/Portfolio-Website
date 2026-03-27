"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, Download } from "lucide-react";
import Image from "next/image"; // Next.js optimized image component

const experience = [
  {
    id: 1,
    role: "Freelance AI Automation Specialist",
    company: "Fiverr",
    date: "2026 — Present",
    description: "Designing and deploying automated workflows using n8n to streamline business processes and integrate various APIs.",
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Academic Project",
    date: "2025 — 2026",
    description: "Architected and developed 'Itinera', an AI-powered trip planning web application. Integrated Next.js, Convex backend, and OpenAI for dynamic hotel and destination recommendations.",
  },
];

const education = [
  {
    id: 1,
    degree: "BS Computer Science (Final Semester)",
    institution: "Comsats",
    date: "Present",
    description: "Focusing on software engineering, parallel computing, and transitioning into machine learning as a core career path.",
  },
  {
    id: 2,
    degree: "M.Phil Research",
    institution: "Thesis",
    date: "In Progress",
    description: "Research topic: The impact of formative assessment on young English learners Achievement At primary level.",
  },
  {
    id: 3,
    degree: "AI Automations Certificate",
    institution: "Uniweb Solutions",
    date: "Completed",
    description: "Certified in building and deploying intelligent automation systems and workflows.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative w-full pt-32 pb-16 px-4 sm:px-8 md:px-12 lg:px-24">
      {/* Top Section: Bio & Image */}
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm text-zinc-300">
            <span className="mr-2 flex h-2 w-2 animate-pulse rounded-full bg-cyan-500"></span>
            Available for freelance work
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Hi, I'm a <span className="text-cyan-400">Developer</span> & <br/>
            ML Enthusiast.
          </h1>
          <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
            I craft digital experiences that matter. As a computer science student stepping into the tech industry, I am passionate about building scalable full-stack applications, exploring machine learning, and automating workflows.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105">
              View Work
            </a>
            <a href="/resume.pdf" target="_blank" className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800">
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>
        </motion.div>

        {/* Profile Image Container */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative h-[400px] w-[350px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            {/* Replace the 'src' below with your actual image path. 
              Place your image in the 'public' folder (e.g., public/profile.jpg) and use src="/profile.jpg"
            */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent z-10 mix-blend-overlay"></div>
<img 
  src="/id.jpeg" 
  alt="Ahmad Akhtar"
  className="object-cover w-full h-full transition-all duration-500" 
/>
          </div>
          {/* Decorative Glow */}
          <div className="absolute -z-10 h-full w-full max-w-[350px] rounded-full bg-cyan-500/20 blur-[80px]" />
        </motion.div>
      </div>

      {/* Bottom Section: Experience & Education Timeline */}
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Experience Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8 text-2xl font-bold text-white">
            <Briefcase className="h-6 w-6 text-cyan-400" />
            <h2>Experience</h2>
          </div>
          <div className="space-y-8 border-l border-zinc-800 ml-3 pl-8 relative">
            {experience.map((item) => (
              <div key={item.id} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-4 w-4 rounded-full bg-zinc-950 border-2 border-cyan-400"></span>
                <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                <div className="flex items-center gap-2 mt-1 mb-3 text-sm text-zinc-500">
                  <span className="font-medium text-cyan-400/80">{item.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3"/> {item.date}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-8 text-2xl font-bold text-white">
            <GraduationCap className="h-6 w-6 text-cyan-400" />
            <h2>Education</h2>
          </div>
          <div className="space-y-8 border-l border-zinc-800 ml-3 pl-8 relative">
            {education.map((item) => (
              <div key={item.id} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-4 w-4 rounded-full bg-zinc-950 border-2 border-cyan-400"></span>
                <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                <div className="flex items-center gap-2 mt-1 mb-3 text-sm text-zinc-500">
                  <span className="font-medium text-cyan-400/80">{item.institution}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3"/> {item.date}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}