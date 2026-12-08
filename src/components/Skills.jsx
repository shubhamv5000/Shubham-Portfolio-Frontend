import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle";

const skillsData = [
  { name: "React.js & Next.js", level: 90, icon: "⚛", category: "Frontend" },
  { name: "JavaScript ", level: 92, icon: "JS", category: "Frontend" },
  { name: "Tailwind CSS & Framer Motion", level: 94, icon: "◆", category: "Frontend" },
  { name: "Node.js & Express.js", level: 88, icon: "⚡", category: "Backend" },
  { name: "RESTful APIs & JWT Auth", level: 89, icon: "⇄", category: "Backend" },
  { name: "MongoDB & MongoDB ATlas", level: 87, icon: "🍃", category: "Database" },
  { name: "GitHub & Postman", level: 86, icon: "⌘", category: "Tools" },
];

const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative bg-[#050505] px-5 sm:px-8 py-28 sm:py-36 overflow-hidden"
    >
      <div className="absolute left-0 top-1/3 w-1 h-72 bg-gradient-to-b from-transparent via-amber-400 to-transparent blur-sm opacity-70" />
      <div className="absolute right-0 bottom-20 w-1 h-72 bg-gradient-to-b from-transparent via-orange-400 to-transparent blur-sm opacity-60" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle number="02" subtitle="Skills" title="Full Stack Toolkit" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <p className="max-w-xl text-neutral-500 text-sm md:text-base leading-7">
            Technologies across the frontend, server-side APIs, databases, and deployment workflows
            that I use to ship full-stack applications.
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-amber-400 text-black shadow-[0_0_25px_rgba(245,158,11,0.35)]"
                    : "bg-white/[0.03] border border-white/10 text-neutral-400 hover:border-amber-400/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden group p-7 rounded-2xl border border-white/10 bg-[#0d0d0d] hover:border-amber-400/40 hover:shadow-[0_0_40px_rgba(245,158,11,0.08)] transition-all duration-500"
              >
                <div className="absolute left-0 top-5 bottom-5 w-[2px] bg-gradient-to-b from-transparent via-amber-400 to-transparent opacity-70 group-hover:opacity-100 group-hover:shadow-[0_0_20px_5px_rgba(245,158,11,0.5)] transition" />
                <div className="absolute right-0 top-1/2 w-20 h-20 bg-amber-400/5 blur-3xl rounded-full" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400 font-black group-hover:border-amber-400/40 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] transition">
                      {skill.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{skill.name}</h3>
                      <span className="text-[10px] uppercase tracking-widest text-neutral-500">
                        {skill.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-amber-400 font-black drop-shadow-[0_0_10px_rgba(245,158,11,0.35)]">
                    {skill.level}%
                  </span>
                </div>

                <div className="mt-6 h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.6)]"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
