import zkFood from "../assets/zkFood.jpg";
import moneyManager from "../assets/moneyManger.jpg";
import aiCommerce from "../assets/ai-commerce.jpg";

const projects = [
  {
    title: "ZK Food & Pizza",
    desc: "Restaurant website with WhatsApp-based ordering. My first real client project — deployed and used by an actual business.",
    tags: ["React", "Tailwind CSS", "Netlify"],
    image: zkFood,
    link: "#", 
  },
 
 
  {
    title: "Money Manager",
    desc: "Personal finance tracker with transactions, budgets, and charts, backed by Appwrite and Recharts.",
    tags: ["React", "Appwrite", "Recharts", "Context API"],
    image: moneyManager,
    link: "#",
  },
  {
    title: "ai-commerce (In Progress)",
    desc: "Full-stack MERN e-commerce app — React/Vite frontend with a Node.js, Express, and MongoDB backend, in a monorepo structure.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    image: aiCommerce,
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="bg-black text-white px-6 md:px-12 py-20">
      <p className="text-xs font-mono text-gray-500 tracking-widest">
        04 — PORTFOLIO
      </p>
      <h2 className="text-4xl md:text-6xl font-extrabold mt-3">
        Featured Projects
      </h2>
      <p className="text-gray-400 mt-4 max-w-xl">
        Real projects I've built and shipped, from client work to
        in-progress full-stack apps.
      </p>

      <div className="mt-14 space-y-16">
        {projects.map((p) => (
          <div
            key={p.title}
            className="border border-white/10 rounded-xl overflow-hidden bg-white/5"
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-48 md:h-64 object-cover object-top"
            />
            <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-mono border border-cyan-400/30 text-cyan-400 rounded"
                >
                  {t}
                </span>
              ))}
            </div>
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="text-gray-500 mt-2">{p.desc}</p>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 px-5 py-2 bg-cyan-400 text-black font-bold rounded-md text-sm"
            >
              Live Demo
            </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}