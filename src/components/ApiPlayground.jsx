import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaGithub, FaServer, FaCheckCircle } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/developer/profile",
    latency: "18ms",
    response: {
      status: 200,
      developer: "Shubham Verma",
      role: "Full Stack Web Developer",
      location: "India",
      openToWork: true,
      coreStack: ["React", "Node.js", "Express", "MongoDB"],
    },
  },
  {
    method: "GET",
    path: "/api/v1/architecture/capabilities",
    latency: "24ms",
    response: {
      status: 200,
      authentication: ["JWT", "OAuth 2.0", "Role-Based Access (RBAC)"],
      backend: ["RESTful APIs", "WebSockets", "Rate Limiting", "Caching"],
      deployment: ["CI/CD Pipelines", "Cloud Hosting"],
    },
  },
  {
    method: "POST",
    path: "/api/v1/opportunities/hire",
    latency: "31ms",
    response: {
      status: 201,
      message: "Ready to collaborate on full-stack engineering roles!",
      contact: "shubhamv5250@gmail.com",
      github: "https://github.com",
    },
  },
];

export default function ApiPlayground() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [ghStats, setGhStats] = useState({ repos: 12, followers: 0, following: 0 });

  useEffect(() => {
    fetch("https://github.com")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setGhStats({
            repos: data.public_repos ?? 12,
            followers: data.followers ?? 0,
            following: data.following ?? 0,
          });
        }
      })
      .catch(() => {});
  }, []);

  const triggerRequest = (idx) => {
    setIsLoading(true);
    setActiveIdx(idx);
    setTimeout(() => setIsLoading(false), 260);
  };

  const current = endpoints[activeIdx];
  return (
    <section className="relative bg-[#050505] px-5 sm:px-8 py-24 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          number="02.5"
          subtitle="Live Sandbox"
          title="API Playground & GitHub Activity"
        />

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {/* Interactive REST API Tester */}
          <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-[#0c0c0c] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <FaServer className="text-amber-400" />
                  <span className="text-xs font-black uppercase tracking-widest text-white">
                    Interactive REST Endpoint Tester
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <FaCheckCircle /> Server Online ({current.latency})
                </span>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                {endpoints.map((ep, idx) => (
                  <button
                    key={ep.path}
                    onClick={() => triggerRequest(idx)}
                    className={`flex-1 text-left px-4 py-3 rounded-xl border font-mono text-xs transition cursor-pointer ${
                      activeIdx === idx
                        ? "border-amber-400 bg-amber-400/10 text-white"
                        : "border-white/10 bg-black/60 text-neutral-400 hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`font-black mr-2 ${
                        ep.method === "POST" ? "text-emerald-400" : "text-amber-400"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="truncate block sm:inline">{ep.path}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:text-sm overflow-x-auto">
              <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-3">
                <span>RESPONSE BODY (application/json)</span>
                <button
                  onClick={() => triggerRequest(activeIdx)}
                  className="inline-flex items-center gap-1.5 text-amber-400 hover:underline cursor-pointer"
                >
                  <FaPlay className="text-[9px]" /> Re-run
                </button>
              </div>
              {isLoading ? (
                <p className="text-amber-400 animate-pulse py-8">Fetching JSON payload...</p>
              ) : (
                <motion.pre
                  key={activeIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-300 leading-6"
                >
                  {JSON.stringify(current.response, null, 2)}
                </motion.pre>
              )}
            </div>
          </div>

          {/* Live GitHub Stats Card */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#111] to-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaGithub className="text-2xl text-amber-400" />
                  <div>
                    <h3 className="font-black text-white text-base">GitHub Telemetry</h3>
                    <p className="text-xs text-neutral-500">@Shubhamv52500</p>
                  </div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 text-center">
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-2xl font-black text-amber-400">{ghStats.repos}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-neutral-500">Repos</p>
                </div>
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-2xl font-black text-white">{ghStats.followers}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-neutral-500">
                    Followers
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <p className="text-2xl font-black text-white">{ghStats.following}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-neutral-500">
                    Following
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-black/50">
                <p className="text-[10px] uppercase tracking-widest text-neutral-500 mb-3">
                  Commit &amp; Build Streak
                </p>
                <div className="grid grid-cols-12 gap-1.5">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-3 rounded-sm ${
                        i % 5 === 0
                          ? "bg-amber-400"
                          : i % 3 === 0
                          ? "bg-amber-400/50"
                          : i % 2 === 0
                          ? "bg-amber-400/20"
                          : "bg-white/5"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full py-3.5 rounded-xl bg-amber-400 text-black text-center text-xs font-black uppercase tracking-wider hover:bg-amber-300 transition"
            >
              Follow on GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
