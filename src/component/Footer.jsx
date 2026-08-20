import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-500 px-6 md:px-12 py-8 border-t border-white/10 flex justify-between items-center">
      <p className="text-xs font-mono">© 2026 Muhammad Ali</p>
      <div className="flex gap-4">
        <a href="https://github.com/alicoder101" target="_blank" rel="noreferrer">
          <Github size={18} className="hover:text-cyan-400" />
        </a>
        <a href="#" target="_blank" rel="noreferrer">
          <Linkedin size={18} className="hover:text-cyan-400" />
        </a>
      </div>
    </footer>
  );
}