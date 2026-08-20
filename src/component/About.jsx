export default function About() {
  return (
    <section className="bg-black text-white px-6 md:px-12 py-20">
      <p className="text-xs font-mono text-gray-500 tracking-widest">
        01 — ABOUT
      </p>

      <blockquote className="text-3xl md:text-5xl font-extrabold leading-tight mt-6">
        "Building clean, functional apps —{" "}
        <span className="text-cyan-400">one project at a time.</span>"
      </blockquote>

      <p className="text-gray-400 max-w-2xl mt-8 leading-relaxed">
        I'm a self-taught frontend developer, currently pursuing a BS in
        Information Technology while building toward full-stack development.
        I've shipped real projects — an e-commerce site, a luxury watch store,
        a blog platform, and a personal finance tracker with a live backend —
        using React, Tailwind CSS, Redux, and Appwrite.
      </p>

      <p className="text-gray-400 max-w-2xl mt-4 leading-relaxed">
        I'm now building out a full MERN stack backend (Node.js, Express,
        MongoDB) and learning React Native to move into mobile development.
        I learn by building — every project on this page was built end-to-end
        by me, bugs and all.
      </p>

      <div className="flex flex-wrap gap-3 mt-8">
        {["React", "Tailwind CSS", "Redux", "Appwrite", "Node.js", "Express", "MongoDB"].map(
          (t) => (
            <span
              key={t}
              className="px-4 py-2 border border-white/10 rounded-md text-sm text-gray-300 font-mono"
            >
              {t}
            </span>
          )
        )}
      </div>
    </section>
  );
}