
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#service" },
  { label: "State", href: "#state" },
  { label: "Projects", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleClick = (href) => {
    setOpen(false); 
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-white/10 px-6 md:px-12 py-4 flex items-center justify-between">
      <span className="text-white font-extrabold text-lg tracking-wide">
        MK
      </span>

    
      <button
        onClick={() => setOpen(!open)}
        className="text-white z-50"
        aria-label="Toggle menu"
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* full-screen mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-black flex 
        flex-col items-center justify-center gap-8">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="text-3xl font-bold text-white hover:text-cyan-400 transition"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}