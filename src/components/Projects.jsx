import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCodeBranch, FaStar } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const GITHUB_USERNAME = "Shubhamv52500";

const featuredProjects = [
  {
    number: "01",
    title: "Apnabazaar Marketplace",
    image: "/apnabazaar.png",
    category: "MERN E-Commerce",
    description:
      "Full-stack e-commerce storefront featuring category filtering, live product search, stock inventory tracking, and persistent shopping cart.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind"],
    architecture: {
      frontend: "React + Tailwind CSS dark marketplace UI with real-time search & category filters",
      backend: "Node.js & Express REST API handling user authentication, cart sync & order management",
      database: "MongoDB product catalog schemas with live stock volume tracking & indexed queries",
    },
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
  },
  {
    number: "02",
    title: "NexusChat Real-Time Hub",
    image: "/nexuschat.png",
    category: "WebRTC & Sockets",
    description:
      "Real-time communication platform supporting room-based group chat, private messaging, live presence status, and 1-on-1 audio/video calling.",
    tech: ["React", "Node.js", "Socket.io", "WebRTC", "Tailwind"],
    architecture: {
      frontend: "React chat interface with room switcher, online/offline presence indicators & call logs",
      backend: "Socket.io signaling server managing room joins, instant messaging & call state events",
      database: "Persistent direct chat history, call records, and user session management",
    },
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
  },
  {
    number: "03",
    title: "Brevo SMTP Mail Studio",
    image: "/brevo-mailer.png",
    category: "Full Stack Utility",
    description:
      "Transactional email dispatcher powered by Brevo SMTP relay with drag-and-drop file attachments and a split-screen live inbox preview.",
    tech: ["React", "Node.js", "Express", "Brevo API", "Multer"],
    architecture: {
      frontend: "Split-view email composer with real-time live inbox preview & drag-and-drop uploader",
      backend: "Express server integrated with Brevo SMTP relay & Multer for multipart file attachments",
      database: "Stateless relay architecture with payload validation and delivery status responses",
    },
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [githubRepos, setGithubRepos] = useState([]);

  useEffect(() => {
    fetch(`https://github.com{GITHUB_USERNAME}/repos?sort=updated&per_page=6`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          const nonForks = data.filter((repo) => !repo.fork).slice(0, 3);
          setGithubRepos(nonForks);
        }
      })
      .catch(() => setGithubRepos([]));
  }, []);
  return (
    <section
      id="projects"
      className="relative bg-[#080808] px-5 sm:px-8 py-28 sm:py-36 overflow-hidden"
    >
      <div className="absolute left-0 top-20 w-1 h-80 bg-gradient-to-b from-transparent via-amber-400 to-transparent blur-sm opacity-60" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-full overflow-hidden">
            <SectionTitle number="03" subtitle="Selected Work" title="Full Stack Projects" />
          </div>
          <a
            href={`https://github.com{GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="mb-14 inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-amber-400/30 bg-amber-400/5 text-amber-400 text-xs font-bold uppercase tracking-wider hover:bg-amber-400 hover:text-black transition self-start md:self-auto"
          >
            <FaGithub className="text-base" /> View All on GitHub ↗
          </a>
        </div>

        {/* Featured Full Stack Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative group rounded-3xl border border-white/10 bg-[#101010] overflow-hidden hover:border-amber-400/40 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(245,158,11,0.08)] transition-all duration-500 flex flex-col justify-between min-w-0"
            >
              <div className="absolute left-0 top-8 bottom-8 w-[2px] bg-gradient-to-b from-transparent via-amber-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:shadow-[0_0_25px_6px_rgba(245,158,11,0.5)] transition z-20" />

              <div>
                {/* Full Uncropped Image Container */}
                <div className="relative aspect-video overflow-hidden bg-[#0a0a0a] border-b border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain p-2 transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-4 text-3xl font-black text-white/25">
                    {project.number}
                  </span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    title="View System Architecture"
                    className="absolute top-3 right-4 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-amber-400 group-hover:text-black transition cursor-pointer"
                  >
                    ↗
                  </button>
                  <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-amber-400/25 text-[9px] uppercase tracking-widest text-amber-400 font-bold">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-400 transition break-words leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-400 break-words">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-medium text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="pt-5 border-t border-white/5 flex items-center justify-between gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-white hover:text-amber-400 transition"
                  >
                    Live Demo →
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-[11px] font-bold uppercase tracking-wider text-amber-400 hover:underline cursor-pointer"
                  >
                    System Specs
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-white transition"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {/* Live GitHub Repositories Section */}
        {githubRepos.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xs uppercase tracking-[0.25em] text-amber-400 font-black mb-6">
              Latest GitHub Repositories (@{GITHUB_USERNAME})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {githubRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl border border-white/10 bg-[#0d0d0d] hover:border-amber-400/40 transition flex flex-col justify-between group min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <FaGithub className="text-amber-400 text-lg" />
                      <FaExternalLinkAlt className="text-xs text-neutral-500 group-hover:text-amber-400 transition" />
                    </div>
                    <h4 className="mt-4 text-lg font-bold text-white group-hover:text-amber-400 transition truncate">
                      {repo.name}
                    </h4>
                    <p className="mt-2 text-xs text-neutral-400 leading-6 line-clamp-2">
                      {repo.description || "Full stack / web development repository on GitHub."}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>{repo.language || "JavaScript"}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <FaStar className="text-amber-400" /> {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FaCodeBranch /> {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* System Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl border border-amber-400/30 bg-[#0e0e0e] p-7 sm:p-8 shadow-[0_0_80px_rgba(245,158,11,0.15)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold">
                    Architecture Breakdown
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-black text-white break-words">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 shrink-0 rounded-xl border border-white/10 text-neutral-400 hover:text-white hover:border-amber-400 transition"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                    Frontend Architecture
                  </p>
                  <p className="mt-1.5 text-sm text-neutral-300">
                    {selectedProject.architecture.frontend}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                    Backend &amp; API Layer
                  </p>
                  <p className="mt-1.5 text-sm text-neutral-300">
                    {selectedProject.architecture.backend}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                    Database Design
                  </p>
                  <p className="mt-1.5 text-sm text-neutral-300">
                    {selectedProject.architecture.database}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-xs font-bold uppercase tracking-wider text-white hover:border-amber-400/40 transition"
                >
                  Source Code ↗
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-amber-400 text-black text-xs font-black uppercase tracking-wider hover:bg-amber-300 transition"
                >
                  Live Deployment →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
