const services = [
  {
    num: "01",
    title: "Web App Development",
    desc: "Responsive, component-based UIs with React and Vite.",
  },
  {
    num: "02",
    title: "Full-Stack Development (MERN)",
    desc: "Building REST APIs with Node.js, Express, and MongoDB.",
  },
  {
    num: "03",
    title: "State Management & API Integration",
    desc: "Redux Toolkit, Context API, and connecting frontends to real backends.",
  },
  {
    num: "04",
    title: "UI Implementation with Tailwind CSS",
    desc: "Turning designs into clean, pixel-accurate interfaces.",
  },
];

export default function Services() {
  return (
    <section className="bg-black text-white px-6 md:px-12 py-20">
      <p className="text-xs font-mono text-gray-500 tracking-widest">
        02 — SERVICES
      </p>
      <h2 className="text-4xl md:text-6xl font-extrabold mt-3">What I Build</h2>

      <div className="mt-14 border-t border-white/10">
        {services.map((s) => (
          <div
            key={s.num}
            className="flex items-start gap-6 py-8 border-b border-white/10 group"
          >
            <span className="text-3xl font-extrabold text-white/10 group-hover:text-cyan-400/40 transition">
              {s.num}
            </span>
            <div>
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="text-gray-500 mt-2">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}