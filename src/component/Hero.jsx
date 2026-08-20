import { Send } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";

import profilePic from "../assets/profilePic.jpg";

const tags = ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black
     text-white flex flex-col 
    justify-center px-6 md:px-12 overflow-hidden">
      
      <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-500/10 
      rounded-full blur-3xl" />

      
      <div className="w-40 h-40 md:w-48 md:h-48 mt-20 rounded-full border-2
       border-cyan-400/60 shadow-[0_0_40px_rgba(34,211,238,0.25)] 
       overflow-hidden mb-8">
        <img
          src={profilePic}
          alt="Muhammad Ali"
          className="w-full h-full  object-cover"
        />
      </div>

      <div className="flex items-center gap-2 mb-6">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-xs tracking-[0.2em] text-green-400 font-mono">
          AVAILABLE FOR WORK
        </span>
      </div>

      <h1 className="text-5xl md:text-8xl font-extrabold leading-[0.95] tracking-tight">
        MUHAMMAD
      </h1>
      <h1 className="text-5xl md:text-8xl font-extrabold leading-[0.95] 
      tracking-tight text-transparent [-webkit-text-stroke:2px_#22d3ee]">
        ALI
      </h1>

      <div className="w-24 h-[2px] bg-cyan-400 my-6" />

      <p className="text-gray-400 font-mono text-sm md:text-base tracking-wide">
        FRONTEND DEVELOPER · REACT.JS · MERN STACK · FREELANCER
      </p>

      <div className="flex flex-wrap gap-3 mt-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-4 py-2 border border-white/10 rounded-md text-sm
             text-gray-300 bg-white/5 font-mono"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="text-gray-400 max-w-2xl mt-8 leading-relaxed">
        Self-taught Frontend Developer building toward full-stack development.
        I build clean, responsive web apps with React and Tailwind CSS, and I'm
        currently developing MERN stack (Node.js, Express, MongoDB) skills through
        real project work. Currently exploring React Native for mobile development.
      </p>

      <div className="flex gap-4 mt-10">
        <a
          href="https://github.com/alicoder101"
          target="_blank"
          rel="noreferrer"
          className="w-11 h-11 flex items-center 
          justify-center rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          <Github size={18} />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noreferrer"
          className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          <Linkedin size={18} />
        </a>
        <a
          href="#contact"
          className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          <Send size={18} />
        </a>
      </div>
    </section>
  );
}
