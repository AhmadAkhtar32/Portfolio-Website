export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-950 py-8 text-center">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Designed & Built by Ahmad Akhtar. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm font-medium text-zinc-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}