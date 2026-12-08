import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaServer, FaDatabase, FaReact, FaEye } from "react-icons/fa";

export default function Profile() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);

  return (
    <section
      id="profile"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#050505] px-5 sm:px-8 pt-32 pb-20"
    >
      {/* Ambient Background & Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-amber-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/10 blur-[140px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-yellow-500/5 blur-[130px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* Left Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] shadow-[0_0_30px_rgba(245,158,11,0.08)]">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            Available for Full Stack Roles
          </div>

          <p className="mt-7 text-neutral-500 text-sm uppercase tracking-[0.3em] font-semibold">
            Hello, I'm
          </p>
          <h1 className="mt-3 text-6xl sm:text-7xl md:text-8xl lg:text-[105px] font-black tracking-[-0.07em] leading-[0.88] text-white">
            Shubham
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(245,158,11,0.25)]">
              Verma.
            </span>
          </h1>

          <h2 className="mt-8 text-xl sm:text-2xl md:text-3xl font-bold text-neutral-200">
            MERN &amp;{" "}
            <span className="text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              Full Stack Developer
            </span>
          </h2>

          <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base md:text-lg leading-8 text-neutral-400">
            I architect end-to-end web applications—combining fast, interactive{" "}
            <span className="text-neutral-200 font-medium">React</span> frontends with scalable{" "}
            <span className="text-neutral-200 font-medium">Node.js APIs</span> and{" "}
            <span className="text-neutral-200 font-medium">MongoDB / SQL</span> databases.
          </p>

          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="group px-7 py-4 rounded-xl bg-amber-400 text-black font-black text-xs uppercase tracking-wider hover:bg-amber-300 hover:-translate-y-1 transition shadow-[0_15px_50px_rgba(245,158,11,0.25)]"
            >
              Explore Projects
              <span className="ml-2 group-hover:translate-x-1 inline-block transition">→</span>
            </a>
            <button
              onClick={() => setShowResumeModal(true)}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-white/10 bg-white/[0.03] text-white font-bold text-xs uppercase tracking-wider hover:border-amber-400/40 hover:bg-white/[0.06] hover:-translate-y-1 transition cursor-pointer"
            >
              <FaEye className="text-amber-400" /> Preview Resume
            </button>
          </div>

          <div className="mt-9 flex justify-center lg:justify-start gap-6 text-sm font-medium">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-amber-400 transition"
            >
              <FaGithub className="text-base" /> GitHub ↗
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-amber-400 transition"
            >
              <FaLinkedin className="text-base" /> LinkedIn ↗
            </a>
          </div>
        </motion.div>
        {/* Right Interactive 3D Flip Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex justify-center items-center min-h-[500px]"
          style={{ perspective: "1400px" }}
        >
          <div className="absolute w-[350px] sm:w-[470px] h-[400px] sm:h-[520px] rounded-[60px] bg-amber-400/10 blur-[100px] animate-pulse pointer-events-none" />
          <div
            className={`absolute w-[320px] sm:w-[410px] h-[380px] sm:h-[480px] rounded-[55px] border transition-all duration-1000 pointer-events-none ${
              isFlipped
                ? "border-amber-400/50 rotate-90 shadow-[0_0_80px_rgba(245,158,11,0.18)]"
                : "border-amber-400/15 rotate-0"
            }`}
          />
          <div className="absolute w-[370px] sm:w-[470px] h-[430px] sm:h-[520px] rounded-[65px] border border-dashed border-white/10 animate-[spin_28s_linear_infinite] pointer-events-none" />

          {/* 3D Flip Container */}
          <div
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative z-10 cursor-pointer w-[290px] sm:w-[365px] h-[390px] sm:h-[465px]"
          >
            <div
              className="relative w-full h-full transition-transform duration-700"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 rounded-[40px] border border-white/10 bg-gradient-to-br from-[#181818] via-[#101010] to-[#070707] p-3 shadow-[0_40px_100px_rgba(0,0,0,0.85)]"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="relative h-full rounded-[32px] border border-white/5 bg-[#0b0b0b] flex flex-col items-center justify-center overflow-hidden px-5">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-amber-500/15 via-transparent to-transparent" />

                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-4 border-amber-400/40 flex items-center justify-center overflow-hidden bg-[#151515] shadow-[0_0_80px_rgba(245,158,11,0.18)]">
                    <img
                      src="/Profil.jpg"
                      alt="Shubham Verma"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="relative mt-6 text-xl font-black text-white">Shubham Verma</h3>
                  <p className="relative mt-1.5 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold">
                    Full Stack Developer
                  </p>

                  <div className="relative mt-6 flex flex-wrap justify-center gap-2">
                    {["React", "Node.js", "MongoDB", "Express"].map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-lg border border-white/10 bg-white/5 text-[10px] font-semibold text-neutral-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-500">
                      Hover / Tap for Stack ↻
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.7)]" />
                  </div>
                </div>
              </div>
              {/* BACK FACE */}
              <div
                className="absolute inset-0 rounded-[40px] border border-amber-400/40 bg-gradient-to-br from-[#191610] via-[#0e0e0e] to-[#070707] p-3 shadow-[0_40px_120px_rgba(245,158,11,0.2)]"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="relative h-full rounded-[32px] border border-amber-400/20 bg-[#0b0b0b] flex flex-col justify-between p-6 overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">
                        System Architecture
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 text-[9px] font-bold">
                        API READY
                      </span>
                    </div>
                    <h4 className="mt-2 text-lg font-black text-white">End-to-End Stack</h4>
                  </div>

                  <div className="space-y-3 my-auto">
                    <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] flex items-center gap-3">
                      <FaReact className="text-amber-400 text-lg shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-white">Client Layer</p>
                        <p className="text-[10px] text-neutral-400">Vite React , Tailwind CSS</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] flex items-center gap-3">
                      <FaServer className="text-amber-400 text-lg shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-white">Server &amp; Auth</p>
                        <p className="text-[10px] text-neutral-400">Node.js, Express, REST, JWT</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] flex items-center gap-3">
                      <FaDatabase className="text-amber-400 text-lg shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-white">Data &amp; Cloud</p>
                        <p className="text-[10px] text-neutral-400">MongoDB,MongoDB Atlas,Postman</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-[9px] font-mono text-neutral-400">STATUS: 200 OK</span>
                    <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold">
                      Full Stack v2.0
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge 1 */}
          <div className="hidden sm:block absolute -left-2 top-12 px-4 py-3 rounded-xl border border-amber-400/20 bg-[#111]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(245,158,11,0.1)] animate-bounce">
            <p className="text-[9px] uppercase tracking-widest text-neutral-500">Architecture</p>
            <p className="text-xs font-black text-amber-400 mt-0.5">REST &amp; MERN</p>
          </div>

          {/* Floating Badge 2 */}
          <div className="hidden sm:block absolute -right-2 bottom-12 px-2 py-3 rounded-xl border border-amber-400/20 bg-[#111]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(245,158,11,0.1)]">
            <p className="text-[9px] uppercase tracking-widest text-neutral-500">Deployment</p>
            <p className="text-xs font-black text-white mt-0.5">Github &amp; Render</p>
          </div>
        </motion.div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResumeModal(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl border border-amber-400/30 bg-[#0d0d0d] p-6 sm:p-8 shadow-[0_0_80px_rgba(245,158,11,0.2)] max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-black text-white">Shubham Verma — Resume</h3>
                  <p className="text-xs text-amber-400">Full Stack Web Developer</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="/Resume.pdf"
                    download
                    className="px-4 py-2 rounded-xl bg-amber-400 text-black text-xs font-black uppercase tracking-wider hover:bg-amber-300 transition"
                  >
                    Download PDF ↓
                  </a>
                  <button
                    onClick={() => setShowResumeModal(false)}
                    className="w-9 h-9 rounded-xl border border-white/10 text-neutral-400 hover:text-white hover:border-amber-400 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-black">
                <iframe
                  src="/Resume.pdf"
                  title="Shubham Verma Resume"
                  className="w-full h-[450px]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
