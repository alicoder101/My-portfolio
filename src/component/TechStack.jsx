const groups = [
  {
    label: "FRONTEND",
    color: "text-purple-400 border-purple-400/30",
    items: [
      { name: "React", desc: "Component-based UIs" },
      { name: "JavaScript (ES6+)", desc: "Core language" },
      { name: "Tailwind CSS", desc: "Utility-first styling" },
      { name: "Vite", desc: "Build tool" },
      { name: "Redux Toolkit", desc: "Global state" },
      { name: "Context API", desc: "Lightweight state" },
    ],
  },
  {
    label: "BACKEND",
    color: "text-green-400 border-green-400/30",
    items: [
      { name: "Node.js", desc: "JavaScript runtime" },
      { name: "Express.js", desc: "REST APIs" },
      { name: "MongoDB", desc: "NoSQL database" },
      { name: "Appwrite", desc: "Backend-as-a-service" },
    ],
  },
  {
    label: "TOOLS",
    color: "text-orange-400 border-orange-400/30",
    items: [
      { name: "Git & GitHub", desc: "Version control" },
      { name: "Recharts", desc: "Data visualization" },
      { name: "n8n", desc: "Workflow automation" },
    ],
  },
  {
    label: "CURRENTLY LEARNING",
    color: "text-cyan-400 border-cyan-400/30",
    items: [
      { name: "React Native + Expo", desc: "Mobile apps" },
      { name: "NativeWind", desc: "Tailwind for RN" },
    ],
  },
];

export default function TechStack() {
  return (
    <section className="bg-black text-white px-6 md:px-12 py-20">
      <p className="text-xs font-mono text-gray-500 tracking-widest">
        03 — STACK
      </p>
      <h2 className="text-4xl md:text-6xl font-extrabold mt-3">
        Tools & Technologies
      </h2>

      <div className="mt-14 space-y-12">
        {groups.map((g) => (
          <div key={g.label}>
            <span
              className={`inline-block px-3 py-1 border rounded-md text-xs font-mono tracking-widest ${g.color}`}
            >
              {g.label}
            </span>
            <div className="grid grid-cols-2 gap-4 mt-5">
              {g.items.map((item) => (
                <div
                  key={item.name}
                  className="bg-white/5 border border-white/10 rounded-lg p-5"
                >
                  <p className="font-bold">{item.name}</p>
                  <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}