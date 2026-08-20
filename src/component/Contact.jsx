import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white px-6 md:px-12 py-20">
      <h2 className="text-4xl md:text-6xl font-extrabold text-center">
        Get in Touch
      </h2>
      <p className="text-gray-400 text-center max-w-xl mx-auto mt-6">
        Have a project in mind or want to collaborate? Fill out the form
        and I'll get back to you as soon as possible.
      </p>

      <div className="max-w-xl mx-auto mt-12 space-y-6">
        <div className="flex items-center gap-4">
          <span className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 text-cyan-400">
            <MapPin size={18} />
          </span>
          <p className="text-gray-300">Swat / KPK, Pakistan (Open to Remote)</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 text-cyan-400">
            <Phone size={18} />
          </span>
          <p className="text-gray-300">+92 3245738235 <span className="gap-2 text-2xl
           font-light  text-white" >   (Only__Whatsapp) </span> {/* your number */}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 text-cyan-400">
            <Mail size={18} />
          </span>
          <p className="text-gray-300">khanan3132@gmail.com </p>
        </div>
      </div>

      <form className="max-w-xl mx-auto mt-12 border border-white/10 
      rounded-xl p-6 space-y-4 bg-white/5">
        <input
          type="text"
          placeholder="Your name"
          className="w-full bg-transparent border border-white/10 
          rounded-md px-4 py-3 text-sm outline-none focus:border-cyan-400"
        />
        <input
          type="email"
          placeholder="Your email"
          className="w-full bg-transparent border border-white/10
           rounded-md px-4 py-3 text-sm outline-none focus:border-cyan-400"
        />
        <textarea
          placeholder="Your message"
          rows={5}
          className="w-full bg-transparent border border-white/10
           rounded-md px-4 py-3 text-sm outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-md font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-black"
        >
          <Send  href="#" size={16} /> Message
        
        </button>
      </form>
    </section>
  );
}