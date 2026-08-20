const stats = [
  { value: "5+", label: "PROJECTS BUILT", color: "text-cyan-400" },
  { value: "1", label: "CLIENT PROJECT DELIVERED", color: "text-orange-400" },
  { value: "10+", label: "TECHNOLOGIES USED", color: "text-purple-400" },
  { value: "100%", label: "SELF-TAUGHT", color: "text-green-400" },
];

export default function Stats() {
  return (
    <section id="stats" className="bg-black text-white
      px-6 md:px-12 py-20">
      <div className="grid grid-cols-2 gap-x-8 gap-y-16 border-t border-white/10 pt-16">
        {stats.map((s) => (
          <div key={s.label}>
            <p className={`text-5xl md:text-7xl font-extrabold ${s.color}`}>
              {s.value}
            </p>
            <p className="text-gray-500 font-mono text-sm mt-3 tracking-wide">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}